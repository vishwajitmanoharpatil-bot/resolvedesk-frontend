import React from 'react';
import { TicketPriority, TicketStatus } from '../../types';
import { getStatusBadgeStyle, getPriorityBadgeStyle } from '../../utils/formatters';

export interface BadgeProps {
  children?: React.ReactNode;
  variant?: 'status' | 'priority' | 'category' | 'neutral' | 'ai';
  status?: TicketStatus;
  priority?: TicketPriority;
  size?: 'sm' | 'md';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'neutral',
  status,
  priority,
  size = 'md',
  className = '',
}) => {
  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs';

  if (variant === 'status' && status) {
    const style = getStatusBadgeStyle(status);
    return (
      <span
        className={`inline-flex items-center gap-1.5 font-medium rounded-full border ${style.bg} ${style.text} ${style.border} ${sizeClasses} ${className}`}
      >
        <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
        <span>{status}</span>
      </span>
    );
  }

  if (variant === 'priority' && priority) {
    const style = getPriorityBadgeStyle(priority);
    return (
      <span
        className={`inline-flex items-center font-medium rounded-md border ${style.bg} ${style.text} ${style.border} ${sizeClasses} ${className}`}
      >
        {priority}
      </span>
    );
  }

  if (variant === 'ai') {
    return (
      <span
        className={`inline-flex items-center gap-1.5 font-medium rounded-full bg-purple-50 text-purple-700 border border-purple-200 ${sizeClasses} ${className}`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse" />
        {children || 'AI Generated'}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center font-medium rounded-md bg-slate-100 text-slate-700 border border-slate-200 ${sizeClasses} ${className}`}
    >
      {children}
    </span>
  );
};
