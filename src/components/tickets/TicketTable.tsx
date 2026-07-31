import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Ticket, TicketStatus } from '../../types';
import { Badge } from '../common/Badge';
import { Avatar } from '../common/Avatar';
import { formatRelativeTime, formatSlaTime } from '../../utils/formatters';
import { Sparkles, Clock, ArrowUpRight, MessageSquare, AlertCircle, Mail, Globe, MessageCircle, Code } from 'lucide-react';
import { EmptyState } from '../common/EmptyState';
import { useTickets } from '../../context/TicketContext';

export interface TicketTableProps {
  tickets: Ticket[];
  onResetFilter?: () => void;
}

export const TicketTable: React.FC<TicketTableProps> = ({ tickets, onResetFilter }) => {
  const navigate = useNavigate();
  const { updateTicketStatus } = useTickets();

  if (tickets.length === 0) {
    return (
      <EmptyState
        title="No support tickets match your filters"
        description="Try adjusting your search keywords, priority levels, or category selections to view relevant support tickets."
        actionLabel="Reset Filters"
        onAction={onResetFilter}
      />
    );
  }

  const getChannelIcon = (channel: string) => {
    switch (channel) {
      case 'Email':
        return <Mail className="w-3.5 h-3.5 text-slate-400" />;
      case 'Web Portal':
        return <Globe className="w-3.5 h-3.5 text-slate-400" />;
      case 'In-App Chat':
        return <MessageCircle className="w-3.5 h-3.5 text-slate-400" />;
      default:
        return <Code className="w-3.5 h-3.5 text-slate-400" />;
    }
  };

  return (
    <div className="bg-white border border-[#E5E7EB] rounded-xl shadow-2xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/80 border-b border-[#E5E7EB] text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
              <th className="py-3 px-4">Ticket</th>
              <th className="py-3 px-4">Subject & Customer</th>
              <th className="py-3 px-4">Category</th>
              <th className="py-3 px-4">Priority</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">SLA Deadline</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs">
            {tickets.map((ticket) => {
              const slaInfo = formatSlaTime(ticket.slaHoursRemaining);
              const hasAiDraft = ticket.comments.some((c) => c.isAiGenerated || c.type === 'ai_draft');

              return (
                <tr
                  key={ticket.id}
                  onClick={() => navigate(`/app/tickets/${ticket.id}`)}
                  className="hover:bg-slate-50/80 transition-colors cursor-pointer group"
                >
                  {/* Ticket Number & Channel */}
                  <td className="py-3.5 px-4 font-mono font-semibold text-[#2563EB]">
                    <div className="flex items-center gap-1.5">
                      <span className="group-hover:underline">{ticket.ticketNumber}</span>
                      {hasAiDraft && (
                        <span title="AI Response Drafted" aria-label="AI response drafted">
                          <Sparkles className="w-3.5 h-3.5 text-purple-600 animate-pulse shrink-0" />
                        </span>
                      )}
                    </div>
                  </td>

                  {/* Subject & Customer */}
                  <td className="py-3.5 px-4 max-w-xs">
                    <div className="space-y-1">
                      <p className="font-semibold text-slate-900 line-clamp-1 group-hover:text-[#2563EB] transition-colors">
                        {ticket.title}
                      </p>
                      <div className="flex items-center gap-2 text-slate-500 text-[11px]">
                        <Avatar name={ticket.customerName} src={ticket.customerAvatar} size="sm" />
                        <span className="font-medium text-slate-700">{ticket.customerName}</span>
                        <span className="text-slate-300">•</span>
                        <span className="flex items-center gap-1" title={ticket.channel}>
                          {getChannelIcon(ticket.channel)}
                          <span>{ticket.channel}</span>
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* Category */}
                  <td className="py-3.5 px-4 text-slate-600">
                    <Badge variant="neutral">{ticket.category}</Badge>
                  </td>

                  {/* Priority */}
                  <td className="py-3.5 px-4">
                    <Badge variant="priority" priority={ticket.priority} />
                  </td>

                  {/* Status Dropdown/Badge */}
                  <td className="py-3.5 px-4">
                    <Badge variant="status" status={ticket.status} />
                  </td>

                  {/* SLA Countdown */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-1.5">
                      <Clock
                        className={`w-3.5 h-3.5 ${
                          slaInfo.isBreached
                            ? 'text-red-600'
                            : slaInfo.isUrgent
                            ? 'text-amber-500'
                            : 'text-slate-400'
                        }`}
                      />
                      <span
                        className={`font-medium ${
                          slaInfo.isBreached
                            ? 'text-red-600 font-semibold'
                            : slaInfo.isUrgent
                            ? 'text-amber-600'
                            : 'text-slate-600'
                        }`}
                      >
                        {slaInfo.text}
                      </span>
                    </div>
                  </td>

                  {/* Actions */}
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-2" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => navigate(`/app/tickets/${ticket.id}`)}
                        className="px-2.5 py-1 text-[11px] font-medium text-[#2563EB] bg-blue-50 hover:bg-blue-100 rounded-md transition-colors flex items-center gap-1"
                      >
                        <span>Review</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
