import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTickets } from '../context/TicketContext';
import { Card, CardHeader, CardTitle, CardContent } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { Avatar } from '../components/common/Avatar';
import {
  Sparkles,
  Ticket,
  PlusCircle,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Zap,
  TrendingUp,
  ArrowUpRight,
  ShieldAlert,
  BarChart2,
  FileSpreadsheet,
  Settings
} from 'lucide-react';
import { formatSlaTime } from '../utils/formatters';

export const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const { tickets, stats } = useTickets();
  const navigate = useNavigate();

  const recentTickets = tickets.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Welcome Card Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-850 to-indigo-950 rounded-2xl p-6 text-white shadow-md relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-slate-800">
        <div className="space-y-2 relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-semibold border border-purple-400/30">
            <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
            <span>AI Auto-Draft Engine Online</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
            Good day, {user?.name || 'Agent'}! 👋
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            You have <span className="font-bold text-white">{stats.pendingAi} tickets</span> with AI draft responses ready for your review and <span className="font-bold text-amber-300">{stats.open} open tickets</span> pending response.
          </p>
        </div>

        <div className="flex items-center gap-3 relative z-10 shrink-0">
          <Link to="/app/tickets/new">
            <Button leftIcon={<PlusCircle className="w-4 h-4" />}>
              Log New Ticket
            </Button>
          </Link>
          <Link to="/app/tickets">
            <Button variant="secondary" className="bg-white/10 text-white hover:bg-white/20 border-white/20">
              View Queue
            </Button>
          </Link>
        </div>
      </div>

      {/* KPI Statistics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Total Tickets */}
        <Card>
          <CardContent className="p-4 space-y-1">
            <div className="flex items-center justify-between text-slate-500 text-xs">
              <span>Total Volume</span>
              <Ticket className="w-4 h-4 text-slate-400" />
            </div>
            <p className="text-2xl font-bold text-slate-900">{stats.total}</p>
            <p className="text-[11px] text-emerald-600 font-medium flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +12% this week
            </p>
          </CardContent>
        </Card>

        {/* Pending AI Drafts */}
        <Card className="border-purple-200 bg-purple-50/30">
          <CardContent className="p-4 space-y-1">
            <div className="flex items-center justify-between text-purple-700 text-xs font-medium">
              <span>Pending AI Review</span>
              <Sparkles className="w-4 h-4 text-purple-600 animate-pulse" />
            </div>
            <p className="text-2xl font-bold text-purple-900">{stats.pendingAi}</p>
            <p className="text-[11px] text-purple-600 font-medium">Auto-drafts ready</p>
          </CardContent>
        </Card>

        {/* Open Tickets */}
        <Card>
          <CardContent className="p-4 space-y-1">
            <div className="flex items-center justify-between text-slate-500 text-xs">
              <span>Open Queue</span>
              <Clock className="w-4 h-4 text-blue-500" />
            </div>
            <p className="text-2xl font-bold text-slate-900">{stats.open}</p>
            <p className="text-[11px] text-slate-500 font-medium">Awaiting response</p>
          </CardContent>
        </Card>

        {/* Resolved Tickets */}
        <Card>
          <CardContent className="p-4 space-y-1">
            <div className="flex items-center justify-between text-slate-500 text-xs">
              <span>Resolved</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            </div>
            <p className="text-2xl font-bold text-slate-900">{stats.resolved}</p>
            <p className="text-[11px] text-emerald-600 font-medium">98.4% CSAT Rating</p>
          </CardContent>
        </Card>

        {/* SLA Breaches */}
        <Card className={stats.slaBreached > 0 ? 'border-red-200 bg-red-50/20' : ''}>
          <CardContent className="p-4 space-y-1">
            <div className="flex items-center justify-between text-slate-500 text-xs">
              <span>SLA Breaches</span>
              <AlertTriangle className={`w-4 h-4 ${stats.slaBreached > 0 ? 'text-red-500' : 'text-slate-400'}`} />
            </div>
            <p className={`text-2xl font-bold ${stats.slaBreached > 0 ? 'text-red-600' : 'text-slate-900'}`}>
              {stats.slaBreached}
            </p>
            <p className="text-[11px] text-slate-500 font-medium">Avg SLA: {stats.avgResolutionTime}</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Grid: Volume Chart & AI Usage Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Ticket Volume & Resolution Activity Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between w-full">
              <CardTitle className="flex items-center gap-2">
                <BarChart2 className="w-4 h-4 text-[#2563EB]" />
                <span>Ticket Resolution Analytics</span>
              </CardTitle>
              <span className="text-xs font-medium text-slate-500">Past 7 Days</span>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Visual Bar Chart Representation */}
            <div className="h-48 flex items-end justify-between gap-2 sm:gap-4 pt-6 px-2 border-b border-slate-100">
              {[
                { day: 'Mon', total: 18, ai: 16 },
                { day: 'Tue', total: 24, ai: 22 },
                { day: 'Wed', total: 32, ai: 30 },
                { day: 'Thu', total: 28, ai: 26 },
                { day: 'Fri', total: 35, ai: 34 },
                { day: 'Sat', total: 14, ai: 13 },
                { day: 'Sun', total: 19, ai: 18 },
              ].map((item, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                  <div className="w-full max-w-[28px] bg-slate-100 rounded-t-md flex flex-col justify-end overflow-hidden h-full relative">
                    <div
                      style={{ height: `${(item.total / 40) * 100}%` }}
                      className="w-full bg-[#2563EB]/20 rounded-t-md relative transition-all group-hover:bg-[#2563EB]/30"
                    >
                      <div
                        style={{ height: `${(item.ai / item.total) * 100}%` }}
                        className="w-full bg-purple-600 absolute bottom-0 rounded-t-xs transition-all group-hover:bg-purple-700"
                      />
                    </div>
                  </div>
                  <span className="text-[11px] font-medium text-slate-500">{item.day}</span>
                </div>
              ))}
            </div>

            {/* Legend */}
            <div className="flex items-center justify-center gap-6 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-xs bg-[#2563EB]/30 border border-[#2563EB]" />
                <span>Total Ticket Volume</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-xs bg-purple-600" />
                <span>AI Auto-Drafted</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* AI Performance Summary */}
        <Card className="bg-gradient-to-b from-purple-50/40 via-white to-white border-purple-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-purple-900">
              <Zap className="w-4 h-4 text-purple-600" />
              <span>AI Productivity Suite</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-3.5 bg-white border border-purple-100 rounded-xl space-y-2 shadow-2xs">
              <div className="flex justify-between text-xs">
                <span className="text-slate-600">Auto-Draft Precision</span>
                <span className="font-bold text-purple-700">98.4%</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-purple-600 h-full w-[98.4%]" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-white border border-slate-200 rounded-xl space-y-1">
                <span className="text-slate-500 font-medium text-[11px]">Draft Speed</span>
                <p className="text-lg font-bold text-slate-900">0.8 sec</p>
              </div>
              <div className="p-3 bg-white border border-slate-200 rounded-xl space-y-1">
                <span className="text-slate-500 font-medium text-[11px]">Time Saved</span>
                <p className="text-lg font-bold text-emerald-600">42 hrs/wk</p>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span>Default AI Tone:</span>
                <span className="font-semibold text-slate-900">{user?.aiSettings?.defaultTone ?? 'Professional'}</span>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span>Auto-Escalate Urgent:</span>
                <span className="font-semibold text-emerald-600">Enabled</span>
              </div>
            </div>

            <Link to="/app/profile">
              <Button variant="outline" size="sm" className="w-full text-xs mt-2" leftIcon={<Settings className="w-3.5 h-3.5" />}>
                Configure AI Preferences
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions Bar */}
      <div className="bg-white border border-[#E5E7EB] rounded-xl p-4 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
          <Sparkles className="w-4 h-4 text-[#2563EB]" />
          <span>Quick Agent Operations:</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link to="/app/tickets/new">
            <Button size="sm" leftIcon={<PlusCircle className="w-3.5 h-3.5" />}>
              New Ticket
            </Button>
          </Link>
          <Link to="/app/tickets">
            <Button size="sm" variant="outline" leftIcon={<Ticket className="w-3.5 h-3.5" />}>
              Filter Pending AI
            </Button>
          </Link>
          <Button size="sm" variant="outline" leftIcon={<FileSpreadsheet className="w-3.5 h-3.5" />}>
            Export SLA CSV
          </Button>
        </div>
      </div>

      {/* Recent Support Tickets Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between w-full">
            <CardTitle>Recent Support Tickets</CardTitle>
            <Link to="/app/tickets" className="text-xs font-semibold text-[#2563EB] hover:underline flex items-center gap-1">
              <span>View All Tickets ({tickets.length})</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </CardHeader>
        <CardContent className="p-0">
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
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {recentTickets.map((t) => {
                  const sla = formatSlaTime(t.slaHoursRemaining);
                  const hasAi = t.comments.some((c) => c.isAiGenerated || c.type === 'ai_draft');

                  return (
                    <tr
                      key={t.id}
                      onClick={() => navigate(`/app/tickets/${t.id}`)}
                      className="hover:bg-slate-50/80 transition-colors cursor-pointer group"
                    >
                      <td className="py-3.5 px-4 font-mono font-semibold text-[#2563EB]">
                        <div className="flex items-center gap-1.5">
                          <span>{t.ticketNumber}</span>
                          {hasAi && <Sparkles className="w-3.5 h-3.5 text-purple-600 animate-pulse" />}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <p className="font-semibold text-slate-900 group-hover:text-[#2563EB] transition-colors line-clamp-1">
                          {t.title}
                        </p>
                        <p className="text-[11px] text-slate-500">{t.customerName} ({t.customerEmail})</p>
                      </td>
                      <td className="py-3.5 px-4">
                        <Badge variant="neutral">{t.category}</Badge>
                      </td>
                      <td className="py-3.5 px-4">
                        <Badge variant="priority" priority={t.priority} />
                      </td>
                      <td className="py-3.5 px-4">
                        <Badge variant="status" status={t.status} />
                      </td>
                      <td className="py-3.5 px-4 text-slate-600">
                        <span className={sla.isBreached ? 'text-red-600 font-semibold' : ''}>{sla.text}</span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <Button size="sm" variant="ghost" className="text-xs text-[#2563EB]">
                          Review
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
