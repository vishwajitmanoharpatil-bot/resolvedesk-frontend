import axios from 'axios';
import { Ticket, AiDraftResponse, TicketCategory, TicketPriority, TicketStatus, Channel } from '../types';

export const initialTickets: Ticket[] = [];

// Generate AI Response Draft using Server Endpoint
export async function generateAiTicketDraft(params: {
  ticketTitle: string;
  ticketDescription: string;
  category: TicketCategory;
  priority: TicketPriority;
  customerName: string;
  tone?: string;
}): Promise<AiDraftResponse> {
  try {
    const response = await axios.post<AiDraftResponse>('/api/ai/generate-draft', params);
    return response.data;
  } catch (err) {
    console.warn('Axios call failed, returning fallback draft:', err);
    // Fallback response generator
    return {
      draft: `Hello ${params.customerName || 'Customer'},\n\nThank you for bringing this ticket ("${params.ticketTitle}") to our attention. Our support engineering team is investigating this issue under category ${params.category}.\n\nWe will update you shortly with a resolution.\n\nBest regards,\nResolveDesk AI Team`,
      tone: params.tone || 'Professional',
      confidenceScore: 90,
      detectedSentiment: 'Neutral',
      knowledgeBaseArticles: ['KB-101: Common Troubleshooting Guidelines'],
      generatedAt: new Date().toISOString(),
      isRealAi: false
    };
  }
}
