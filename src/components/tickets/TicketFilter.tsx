import React from 'react';
import { Search, Filter, X, ArrowUpDown, RefreshCw } from 'lucide-react';
import { useTickets } from '../../context/TicketContext';
import { TicketCategory, TicketPriority, TicketStatus } from '../../types';
import { Button } from '../common/Button';

export const TicketFilterBar: React.FC<{
  viewMode: 'table' | 'kanban';
  onToggleViewMode: (mode: 'table' | 'kanban') => void;
}> = ({ viewMode, onToggleViewMode }) => {
  const { filter, setFilter, resetFilters, filteredTickets, tickets } = useTickets();

  const statusTabs: (TicketStatus | 'All')[] = ['All', 'Open', 'In Progress', 'Pending AI', 'Resolved', 'Closed'];

  return (
    <div className="bg-white border border-[#E5E7EB] rounded-xl p-4 shadow-2xs space-y-4">
      {/* Top row: Status Tabs & View Toggle */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
        {/* Status Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 scrollbar-none">
          {statusTabs.map((status) => {
            const count = status === 'All' ? tickets.length : tickets.filter((t) => t.status === status).length;
            const isActive = filter.status === status;

            return (
              <button
                key={status}
                onClick={() => setFilter((prev) => ({ ...prev, status }))}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center gap-1.5 shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#2563EB] text-white shadow-xs'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200/60'
                }`}
              >
                <span>{status}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isActive ? 'bg-white/20 text-white' : 'bg-slate-200/80 text-slate-600'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* View Mode Switcher */}
        <div className="flex items-center bg-slate-100 p-1 rounded-lg border border-slate-200/80 shrink-0 self-end sm:self-auto">
          <button
            onClick={() => onToggleViewMode('table')}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
              viewMode === 'table' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Table View
          </button>
          <button
            onClick={() => onToggleViewMode('kanban')}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
              viewMode === 'kanban' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Kanban Board
          </button>
        </div>
      </div>

      {/* Bottom row: Search input, Category filter, Priority filter, Sort */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center">
        {/* Search */}
        <div className="lg:col-span-5 relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={filter.search}
            onChange={(e) => setFilter((prev) => ({ ...prev, search: e.target.value }))}
            placeholder="Search by ticket #, title, customer, tags..."
            className="w-full text-xs text-slate-900 bg-slate-50 border border-[#E5E7EB] rounded-lg pl-9 pr-8 py-2 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 transition-all"
          />
          {filter.search && (
            <button
              onClick={() => setFilter((prev) => ({ ...prev, search: '' }))}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Category Dropdown */}
        <div className="lg:col-span-3">
          <select
            value={filter.category}
            onChange={(e) => setFilter((prev) => ({ ...prev, category: e.target.value as TicketCategory | 'All' }))}
            className="w-full text-xs text-slate-700 bg-slate-50 border border-[#E5E7EB] rounded-lg px-3 py-2 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 transition-all cursor-pointer"
          >
            <option value="All">All Categories</option>
            <option value="Technical">Technical</option>
            <option value="Billing">Billing</option>
            <option value="Account">Account</option>
            <option value="Feature Request">Feature Request</option>
            <option value="Bug">Bug</option>
            <option value="General">General</option>
          </select>
        </div>

        {/* Priority Dropdown */}
        <div className="lg:col-span-2">
          <select
            value={filter.priority}
            onChange={(e) => setFilter((prev) => ({ ...prev, priority: e.target.value as TicketPriority | 'All' }))}
            className="w-full text-xs text-slate-700 bg-slate-50 border border-[#E5E7EB] rounded-lg px-3 py-2 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 transition-all cursor-pointer"
          >
            <option value="All">All Priorities</option>
            <option value="Urgent">Urgent</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>

        {/* Reset / Sort controls */}
        <div className="lg:col-span-2 flex items-center justify-end gap-2">
          <select
            value={`${filter.sortBy}-${filter.sortOrder}`}
            onChange={(e) => {
              const [sortBy, sortOrder] = e.target.value.split('-') as [any, any];
              setFilter((prev) => ({ ...prev, sortBy, sortOrder }));
            }}
            className="text-xs text-slate-700 bg-slate-50 border border-[#E5E7EB] rounded-lg px-2.5 py-2 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 transition-all cursor-pointer flex-1"
          >
            <option value="createdAt-desc">Newest First</option>
            <option value="createdAt-asc">Oldest First</option>
            <option value="priority-desc">Priority High-Low</option>
            <option value="slaHoursRemaining-asc">SLA Urgency</option>
          </select>

          {(filter.search || filter.status !== 'All' || filter.category !== 'All' || filter.priority !== 'All') && (
            <button
              onClick={resetFilters}
              className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors"
              title="Reset all filters"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
