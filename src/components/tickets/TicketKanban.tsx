import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Ticket, TicketStatus } from '../../types';
import { Badge } from '../common/Badge';
import { Avatar } from '../common/Avatar';
import { Sparkles, Clock, ArrowRight } from 'lucide-react';
import { formatSlaTime } from '../../utils/formatters';
import { useTickets } from '../../context/TicketContext';

export interface TicketKanbanProps {
  tickets: Ticket[];
}

export const TicketKanban: React.FC<TicketKanbanProps> = ({ tickets }) => {
  const navigate = useNavigate();
  const { updateTicketStatus } = useTickets();

  const columns: { status: TicketStatus; label: string; headerBg: string }[] = [
    { status: 'Open', label: 'Open Queue', headerBg: 'border-blue-500' },
    { status: 'Pending AI', label: 'Pending AI Review', headerBg: 'border-purple-500' },
    { status: 'In Progress', label: 'In Progress', headerBg: 'border-indigo-500' },
    { status: 'Resolved', label: 'Resolved', headerBg: 'border-emerald-500' },
    { status: 'Closed', label: 'Closed', headerBg: 'border-slate-400' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 gap-4 items-start">
      {columns.map((col) => {
        const columnTickets = tickets.filter((t) => t.status === col.status);

        return (
          <div key={col.status} className="bg-slate-100/70 border border-[#E5E7EB] rounded-xl p-3 space-y-3 min-h-[500px]">
            {/* Column Header */}
            <div className={`flex items-center justify-between pb-2 border-b-2 ${col.headerBg}`}>
              <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">{col.label}</span>
              <span className="text-xs font-semibold text-slate-600 bg-white border border-slate-200 px-2 py-0.5 rounded-full">
                {columnTickets.length}
              </span>
            </div>

            {/* Column Card List */}
            <div className="space-y-2.5">
              {columnTickets.map((ticket) => {
                const slaInfo = formatSlaTime(ticket.slaHoursRemaining);
                const hasAiDraft = ticket.comments.some((c) => c.isAiGenerated || c.type === 'ai_draft');

                return (
                  <div
                    key={ticket.id}
                    onClick={() => navigate(`/app/tickets/${ticket.id}`)}
                    className="bg-white border border-[#E5E7EB] rounded-lg p-3.5 shadow-2xs hover:shadow-md hover:border-slate-300 transition-all cursor-pointer space-y-2.5 group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-[#2563EB] group-hover:underline">
                        {ticket.ticketNumber}
                      </span>
                      <Badge variant="priority" priority={ticket.priority} size="sm" />
                    </div>

                    <h4 className="text-xs font-semibold text-slate-900 line-clamp-2 leading-snug group-hover:text-[#2563EB] transition-colors">
                      {ticket.title}
                    </h4>

                    {hasAiDraft && (
                      <div className="flex items-center gap-1.5 text-[11px] font-medium text-purple-700 bg-purple-50 px-2 py-1 rounded-md border border-purple-200/80">
                        <Sparkles className="w-3.5 h-3.5 text-purple-600 animate-pulse shrink-0" />
                        <span>AI Draft Ready</span>
                      </div>
                    )}

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                      <div className="flex items-center gap-1.5">
                        <Avatar name={ticket.customerName} src={ticket.customerAvatar} size="sm" />
                        <span className="truncate max-w-[90px] font-medium text-slate-700">{ticket.customerName}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-400" />
                        <span className={slaInfo.isBreached ? 'text-red-600 font-semibold' : ''}>{slaInfo.text}</span>
                      </div>
                    </div>
                  </div>
                );
              })}

              {columnTickets.length === 0 && (
                <div className="p-6 text-center text-xs text-slate-400 border border-dashed border-slate-200 rounded-lg">
                  No tickets
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
