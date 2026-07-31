import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { Ticket, TicketFilterState, TicketStatus, TicketPriority, Comment, TicketCategory, AiDraftResponse } from '../types';
import { generateAiTicketDraft } from '../services/api';
import { useToast } from './ToastContext';

interface TicketContextType {
  tickets: Ticket[];
  filteredTickets: Ticket[];
  filter: TicketFilterState;
  setFilter: React.Dispatch<React.SetStateAction<TicketFilterState>>;
  resetFilters: () => void;
  getTicketById: (id: string) => Ticket | undefined;
  createTicket: (ticketData: Omit<Ticket, 'id' | 'ticketNumber' | 'createdAt' | 'updatedAt' | 'comments' | 'attachments' | 'slaHoursRemaining'>) => Promise<Ticket>;
  updateTicketStatus: (id: string, status: TicketStatus) => void;
  updateTicketPriority: (id: string, priority: TicketPriority) => void;
  addComment: (id: string, commentData: Omit<Comment, 'id' | 'timestamp'>) => void;
  generateDraftForTicket: (id: string, tone?: string) => Promise<AiDraftResponse | null>;
  deleteTicket: (id: string) => void;
  stats: {
    total: number;
    open: number;
    inProgress: number;
    pendingAi: number;
    resolved: number;
    closed: number;
    slaBreached: number;
    avgResolutionTime: string;
    csatScore: string;
    aiDraftCount: number;
  };
}

const DEFAULT_FILTER: TicketFilterState = {
  search: '',
  status: 'All',
  priority: 'All',
  category: 'All',
  sortBy: 'createdAt',
  sortOrder: 'desc',
};

const TicketContext = createContext<TicketContextType | undefined>(undefined);

export const TicketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { addToast } = useToast();
  const [tickets, setTickets] = useState<Ticket[]>(() => {
    const saved = localStorage.getItem('resolvedesk_tickets');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved tickets:', e);
      }
    }
    return [];
  });

  const [filter, setFilter] = useState<TicketFilterState>(DEFAULT_FILTER);

  useEffect(() => {
    localStorage.setItem('resolvedesk_tickets', JSON.stringify(tickets));
  }, [tickets]);

  const resetFilters = () => {
    setFilter(DEFAULT_FILTER);
  };

  const getTicketById = (id: string): Ticket | undefined => {
    return tickets.find((t) => t.id === id || t.ticketNumber === id);
  };

  const createTicket = async (
    ticketData: Omit<Ticket, 'id' | 'ticketNumber' | 'createdAt' | 'updatedAt' | 'comments' | 'attachments' | 'slaHoursRemaining'>
  ): Promise<Ticket> => {
    const highestTicketNumber = tickets.reduce((max, ticket) => {
      const match = ticket.ticketNumber.match(/(\d+)$/);
      return match ? Math.max(max, Number(match[1])) : max;
    }, 1048);
    const nextNumber = highestTicketNumber + 1;
    const newId = `tk-${nextNumber}`;
    const newTicketNumber = `RD-${nextNumber}`;
    const now = new Date().toISOString();

    const slaHours = ticketData.priority === 'Urgent' ? 1 : ticketData.priority === 'High' ? 4 : ticketData.priority === 'Medium' ? 12 : 24;

    const initialComment: Comment = {
      id: `c-${Date.now()}-1`,
      author: ticketData.customerName,
      avatar: ticketData.customerAvatar,
      role: 'Customer',
      content: ticketData.description,
      timestamp: now,
      type: 'customer',
    };

    const newTicket: Ticket = {
      ...ticketData,
      id: newId,
      ticketNumber: newTicketNumber,
      createdAt: now,
      updatedAt: now,
      slaHoursRemaining: slaHours,
      comments: [initialComment],
      attachments: [],
      status: 'Pending AI', // New tickets default to Pending AI for auto-drafting!
    };

    setTickets((prev) => [newTicket, ...prev]);
    addToast('success', 'Ticket Created', `Ticket ${newTicketNumber} has been logged and queued for AI analysis.`);

    // Automatically trigger AI draft generation in background
    setTimeout(async () => {
      try {
        const draft = await generateAiTicketDraft({
          ticketTitle: newTicket.title,
          ticketDescription: newTicket.description,
          category: newTicket.category,
          priority: newTicket.priority,
          customerName: newTicket.customerName,
        });

        if (draft && draft.draft) {
          const aiComment: Comment = {
            id: `c-ai-${Date.now()}`,
            author: 'ResolveDesk AI',
            role: 'AI Assistant',
            content: draft.draft,
            timestamp: new Date().toISOString(),
            type: 'ai_draft',
            isAiGenerated: true,
            confidenceScore: draft.confidenceScore,
            tone: draft.tone,
          };

          setTickets((prev) =>
            prev.map((t) =>
              t.id === newId
                ? {
                    ...t,
                    comments: [...t.comments, aiComment],
                    status: 'Pending AI',
                    updatedAt: new Date().toISOString(),
                  }
                : t
            )
          );
          addToast('info', 'AI Response Draft Ready', `AI drafted a initial response for ticket ${newTicketNumber}.`);
        }
      } catch (err) {
        console.error('Auto AI draft error:', err);
      }
    }, 1200);

    return newTicket;
  };

  const updateTicketStatus = (id: string, status: TicketStatus) => {
    setTickets((prev) =>
      prev.map((t) => {
        if (t.id === id || t.ticketNumber === id) {
          return {
            ...t,
            status,
            updatedAt: new Date().toISOString(),
          };
        }
        return t;
      })
    );
    addToast('success', 'Status Updated', `Ticket status changed to ${status}`);
  };

  const updateTicketPriority = (id: string, priority: TicketPriority) => {
    setTickets((prev) =>
      prev.map((t) => {
        if (t.id === id || t.ticketNumber === id) {
          return {
            ...t,
            priority,
            updatedAt: new Date().toISOString(),
          };
        }
        return t;
      })
    );
    addToast('success', 'Priority Updated', `Ticket priority set to ${priority}`);
  };

  const addComment = (id: string, commentData: Omit<Comment, 'id' | 'timestamp'>) => {
    const now = new Date().toISOString();
    const newComment: Comment = {
      ...commentData,
      id: `c-${Date.now()}`,
      timestamp: now,
    };

    setTickets((prev) =>
      prev.map((t) => {
        if (t.id === id || t.ticketNumber === id) {
          // If sending an agent reply, update status to In Progress or Resolved
          const updatedStatus: TicketStatus =
            commentData.type === 'agent' && t.status === 'Open' ? 'In Progress' : t.status;

          return {
            ...t,
            comments: [...t.comments, newComment],
            status: updatedStatus,
            updatedAt: now,
          };
        }
        return t;
      })
    );

    const typeLabel = commentData.type === 'internal_note' ? 'Internal Note' : 'Response';
    addToast('success', `${typeLabel} Added`, 'The comment was saved successfully.');
  };

  const generateDraftForTicket = async (id: string, tone = 'Professional'): Promise<AiDraftResponse | null> => {
    const ticket = getTicketById(id);
    if (!ticket) return null;

    try {
      const res = await generateAiTicketDraft({
        ticketTitle: ticket.title,
        ticketDescription: ticket.description,
        category: ticket.category,
        priority: ticket.priority,
        customerName: ticket.customerName,
        tone,
      });

      if (res && res.draft) {
        const aiComment: Comment = {
          id: `c-ai-${Date.now()}`,
          author: 'ResolveDesk AI',
          role: 'AI Assistant',
          content: res.draft,
          timestamp: new Date().toISOString(),
          type: 'ai_draft',
          isAiGenerated: true,
          confidenceScore: res.confidenceScore,
          tone: res.tone,
        };

        setTickets((prev) =>
          prev.map((t) =>
            t.id === id || t.ticketNumber === id
              ? {
                  ...t,
                  comments: [...t.comments.filter((c) => c.type !== 'ai_draft'), aiComment],
                  status: 'Pending AI',
                  updatedAt: new Date().toISOString(),
                }
              : t
          )
        );

        addToast('success', 'AI Draft Re-Generated', `Generated response with ${tone} tone (${res.confidenceScore}% confidence).`);
        return res;
      }
    } catch (err) {
      console.error('Error generating AI draft:', err);
      addToast('error', 'AI Generation Error', 'Could not reach AI engine. Please try again.');
    }
    return null;
  };

  const deleteTicket = (id: string) => {
    setTickets((prev) => prev.filter((t) => t.id !== id && t.ticketNumber !== id));
    addToast('info', 'Ticket Removed', 'The ticket has been deleted.');
  };

  const filteredTickets = useMemo(() => {
    return tickets
      .filter((t) => {
        // Search query check
        if (filter.search.trim()) {
          const q = filter.search.toLowerCase().trim();
          const matchesTitle = t.title.toLowerCase().includes(q);
          const matchesDesc = t.description.toLowerCase().includes(q);
          const matchesNum = t.ticketNumber.toLowerCase().includes(q);
          const matchesCust = t.customerName.toLowerCase().includes(q) || t.customerEmail.toLowerCase().includes(q);
          const matchesTags = t.tags.some((tag) => tag.toLowerCase().includes(q));
          if (!matchesTitle && !matchesDesc && !matchesNum && !matchesCust && !matchesTags) {
            return false;
          }
        }

        // Status check
        if (filter.status !== 'All' && t.status !== filter.status) {
          return false;
        }

        // Priority check
        if (filter.priority !== 'All' && t.priority !== filter.priority) {
          return false;
        }

        // Category check
        if (filter.category !== 'All' && t.category !== filter.category) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        let valA: any = a[filter.sortBy];
        let valB: any = b[filter.sortBy];

        if (filter.sortBy === 'createdAt' || filter.sortBy === 'updatedAt') {
          valA = new Date(valA).getTime();
          valB = new Date(valB).getTime();
        } else if (filter.sortBy === 'priority') {
          const priorityWeights: Record<TicketPriority, number> = {
            Urgent: 4,
            High: 3,
            Medium: 2,
            Low: 1,
          };
          valA = priorityWeights[a.priority];
          valB = priorityWeights[b.priority];
        }

        if (valA < valB) return filter.sortOrder === 'asc' ? -1 : 1;
        if (valA > valB) return filter.sortOrder === 'asc' ? 1 : -1;
        return 0;
      });
  }, [tickets, filter]);

  const stats = useMemo(() => {
    const total = tickets.length;
    const open = tickets.filter((t) => t.status === 'Open').length;
    const inProgress = tickets.filter((t) => t.status === 'In Progress').length;
    const pendingAi = tickets.filter((t) => t.status === 'Pending AI').length;
    const resolved = tickets.filter((t) => t.status === 'Resolved').length;
    const closed = tickets.filter((t) => t.status === 'Closed').length;
    const slaBreached = tickets.filter((t) => t.slaHoursRemaining <= 0).length;
    const aiDraftCount = tickets.reduce(
      (acc, t) => acc + t.comments.filter((c) => c.isAiGenerated || c.type === 'ai_draft').length,
      0
    );

    return {
      total,
      open,
      inProgress,
      pendingAi,
      resolved,
      closed,
      slaBreached,
      avgResolutionTime: '—',
      csatScore: '—',
      aiDraftCount,
    };
  }, [tickets]);

  return (
    <TicketContext.Provider
      value={{
        tickets,
        filteredTickets,
        filter,
        setFilter,
        resetFilters,
        getTicketById,
        createTicket,
        updateTicketStatus,
        updateTicketPriority,
        addComment,
        generateDraftForTicket,
        deleteTicket,
        stats,
      }}
    >
      {children}
    </TicketContext.Provider>
  );
};

export const useTickets = (): TicketContextType => {
  const context = useContext(TicketContext);
  if (!context) {
    throw new Error('useTickets must be used within a TicketProvider');
  }
  return context;
};
