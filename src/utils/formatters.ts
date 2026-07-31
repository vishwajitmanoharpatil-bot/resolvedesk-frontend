import { TicketPriority, TicketStatus } from '../types';

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;
  
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) return 'Just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`;

  return formatDate(dateString);
}

export function getStatusBadgeStyle(status: TicketStatus): {
  bg: string;
  text: string;
  dot: string;
  border: string;
} {
  switch (status) {
    case 'Open':
      return {
        bg: 'bg-blue-50',
        text: 'text-blue-700',
        dot: 'bg-blue-500',
        border: 'border-blue-200',
      };
    case 'In Progress':
      return {
        bg: 'bg-indigo-50',
        text: 'text-indigo-700',
        dot: 'bg-indigo-500',
        border: 'border-indigo-200',
      };
    case 'Pending AI':
      return {
        bg: 'bg-purple-50',
        text: 'text-purple-700',
        dot: 'bg-purple-500',
        border: 'border-purple-200',
      };
    case 'Resolved':
      return {
        bg: 'bg-emerald-50',
        text: 'text-emerald-700',
        dot: 'bg-emerald-500',
        border: 'border-emerald-200',
      };
    case 'Closed':
      return {
        bg: 'bg-slate-100',
        text: 'text-slate-600',
        dot: 'bg-slate-400',
        border: 'border-slate-200',
      };
  }
}

export function getPriorityBadgeStyle(priority: TicketPriority): {
  bg: string;
  text: string;
  border: string;
} {
  switch (priority) {
    case 'Urgent':
      return {
        bg: 'bg-red-50',
        text: 'text-red-700 font-semibold',
        border: 'border-red-200',
      };
    case 'High':
      return {
        bg: 'bg-amber-50',
        text: 'text-amber-800 font-medium',
        border: 'border-amber-200',
      };
    case 'Medium':
      return {
        bg: 'bg-blue-50',
        text: 'text-blue-700 font-normal',
        border: 'border-blue-200',
      };
    case 'Low':
      return {
        bg: 'bg-slate-50',
        text: 'text-slate-600 font-normal',
        border: 'border-slate-200',
      };
  }
}

export function formatSlaTime(hoursRemaining: number): {
  text: string;
  isUrgent: boolean;
  isBreached: boolean;
} {
  if (hoursRemaining <= 0) {
    return { text: 'SLA Breached', isUrgent: true, isBreached: true };
  }
  if (hoursRemaining < 1) {
    const mins = Math.floor(hoursRemaining * 60);
    return { text: `${mins}m left`, isUrgent: true, isBreached: false };
  }
  if (hoursRemaining < 24) {
    return { text: `${Math.floor(hoursRemaining)}h left`, isUrgent: hoursRemaining < 4, isBreached: false };
  }
  const days = Math.floor(hoursRemaining / 24);
  return { text: `${days}d left`, isUrgent: false, isBreached: false };
}
