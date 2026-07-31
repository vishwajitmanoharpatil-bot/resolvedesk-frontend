import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTickets } from '../context/TicketContext';
import { TicketFilterBar } from '../components/tickets/TicketFilter';
import { TicketTable } from '../components/tickets/TicketTable';
import { TicketKanban } from '../components/tickets/TicketKanban';
import { Button } from '../components/common/Button';
import { PlusCircle, Sparkles, SlidersHorizontal, ChevronLeft, ChevronRight } from 'lucide-react';

export const TicketsPage: React.FC = () => {
  const { filteredTickets, resetFilters, stats } = useTickets();
  const [viewMode, setViewMode] = useState<'table' | 'kanban'>('table');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const totalPages = Math.ceil(filteredTickets.length / pageSize) || 1;
  const paginatedTickets = filteredTickets.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div className="space-y-6">
      {/* Top Queue Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Support Tickets Queue</h2>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-[#2563EB] border border-blue-200">
              {filteredTickets.length} Tickets
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Manage, filter, prioritize, and review AI response drafts across all customer channels.
          </p>
        </div>

        <Link to="/app/tickets/new">
          <Button leftIcon={<PlusCircle className="w-4 h-4" />}>
            Create Support Ticket
          </Button>
        </Link>
      </div>

      {/* Filter and View Mode Switcher */}
      <TicketFilterBar viewMode={viewMode} onToggleViewMode={(mode) => setViewMode(mode)} />

      {/* Main View: Table or Kanban */}
      {viewMode === 'table' ? (
        <TicketTable tickets={paginatedTickets} onResetFilter={resetFilters} />
      ) : (
        <TicketKanban tickets={filteredTickets} />
      )}

      {/* Pagination Footer */}
      {viewMode === 'table' && filteredTickets.length > 0 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white border border-[#E5E7EB] rounded-xl px-4 py-3 text-xs text-slate-600 shadow-2xs">
          <span>
            Showing <span className="font-semibold text-slate-900">{(currentPage - 1) * pageSize + 1}</span> to{' '}
            <span className="font-semibold text-slate-900">
              {Math.min(currentPage * pageSize, filteredTickets.length)}
            </span>{' '}
            of <span className="font-semibold text-slate-900">{filteredTickets.length}</span> tickets
          </span>

          <div className="flex items-center gap-1.5">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-3 py-1 font-semibold text-slate-800">
              Page {currentPage} of {totalPages}
            </span>
            <button
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
