import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Ticket,
  PlusCircle,
  User,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Zap,
  BarChart3,
  HelpCircle
} from 'lucide-react';
import { useTickets } from '../../context/TicketContext';

export interface SidebarProps {
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isMobileOpen = false, onCloseMobile }) => {
  const { stats } = useTickets();
  const [collapsed, setCollapsed] = useState(false);

  const navItems = [
    {
      name: 'Dashboard',
      path: '/app/dashboard',
      icon: <LayoutDashboard className="w-5 h-5 shrink-0" />,
      badge: null,
    },
    {
      name: 'Tickets Queue',
      path: '/app/tickets',
      icon: <Ticket className="w-5 h-5 shrink-0" />,
      badge: stats.pendingAi > 0 ? `${stats.pendingAi} AI` : stats.open > 0 ? `${stats.open}` : null,
      badgeColor: 'bg-purple-100 text-purple-700',
    },
    {
      name: 'Log Ticket',
      path: '/app/tickets/new',
      icon: <PlusCircle className="w-5 h-5 shrink-0" />,
      badge: null,
    },
    {
      name: 'AI & Profile',
      path: '/app/profile',
      icon: <User className="w-5 h-5 shrink-0" />,
      badge: null,
    },
  ];

  const content = (
    <aside
      className={`h-full bg-slate-900 text-slate-300 flex flex-col justify-between border-r border-slate-800 transition-all duration-300 relative select-none ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Top Header & Brand */}
      <div>
        <div className="h-16 px-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-9 h-9 rounded-xl bg-[#2563EB] flex items-center justify-center text-white shrink-0 shadow-xs">
              <Sparkles className="w-5 h-5" />
            </div>
            {!collapsed && (
              <div className="flex flex-col">
                <span className="font-bold text-base text-white tracking-tight leading-none">
                  ResolveDesk<span className="text-[#2563EB]">.ai</span>
                </span>
                <span className="text-[10px] text-slate-400 font-medium tracking-wide uppercase mt-0.5">
                  Support Engine
                </span>
              </div>
            )}
          </div>

          {/* Desktop Collapse Toggle */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:flex p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="p-3 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => onCloseMobile && onCloseMobile()}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm transition-all duration-150 ${
                  isActive
                    ? 'bg-[#2563EB] text-white shadow-xs'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/80'
                }`
              }
            >
              {item.icon}
              {!collapsed && <span className="flex-1 truncate">{item.name}</span>}
              {!collapsed && item.badge && (
                <span
                  className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                    item.badgeColor || 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Bottom Section: AI Stats Summary & Support */}
      <div className="p-3 border-t border-slate-800 space-y-3">
        {!collapsed ? (
          <div className="bg-gradient-to-b from-slate-800/90 to-slate-850 p-3.5 rounded-xl border border-slate-700/60">
            <div className="flex items-center gap-2 text-xs font-semibold text-purple-300 mb-1.5">
              <Zap className="w-4 h-4 text-purple-400" />
              <span>AI Productivity</span>
            </div>
            <div className="space-y-1 text-[11px] text-slate-400">
              <div className="flex justify-between">
                <span>Auto-Draft Rate</span>
                <span className="font-bold text-white">96.4%</span>
              </div>
              <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-purple-500 to-[#2563EB] h-full w-[96.4%]" />
              </div>
              <div className="flex justify-between pt-1">
                <span>Avg SLA Saved</span>
                <span className="font-semibold text-emerald-400">42 hrs / wk</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex justify-center p-2 text-purple-400">
            <BarChart3 className="w-5 h-5" />
          </div>
        )}

        {/* Footer info */}
        {!collapsed && (
          <div className="px-2 pt-1 flex items-center justify-between text-[11px] text-slate-500">
            <span>ResolveDesk v2.4</span>
            <a href="#help" className="hover:text-slate-300 flex items-center gap-1">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Docs</span>
            </a>
          </div>
        )}
      </div>
    </aside>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <div className="hidden lg:block h-screen sticky top-0 shrink-0">{content}</div>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            onClick={onCloseMobile}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
          />
          <div className="relative z-10 w-64 h-full">{content}</div>
        </div>
      )}
    </>
  );
};
