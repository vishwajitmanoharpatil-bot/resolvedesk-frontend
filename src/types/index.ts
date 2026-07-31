export type TicketStatus = 'Open' | 'In Progress' | 'Pending AI' | 'Resolved' | 'Closed';
export type TicketPriority = 'Low' | 'Medium' | 'High' | 'Urgent';
export type TicketCategory = 'Technical' | 'Billing' | 'Account' | 'Feature Request' | 'Bug' | 'General';
export type Channel = 'Email' | 'Web Portal' | 'In-App Chat' | 'API';

export type CommentType = 'customer' | 'agent' | 'ai_draft' | 'internal_note';

export interface Comment {
  id: string;
  author: string;
  avatar?: string;
  role: 'Customer' | 'Support Agent' | 'AI Assistant' | 'System';
  content: string;
  timestamp: string;
  type: CommentType;
  isAiGenerated?: boolean;
  confidenceScore?: number;
  tone?: string;
}

export interface Attachment {
  id: string;
  name: string;
  size: string;
  type: string;
  url?: string;
}

export interface Ticket {
  id: string;
  ticketNumber: string;
  title: string;
  description: string;
  category: TicketCategory;
  priority: TicketPriority;
  status: TicketStatus;
  channel: Channel;
  customerName: string;
  customerEmail: string;
  customerAvatar?: string;
  assignedToName?: string;
  assignedToAvatar?: string;
  createdAt: string;
  updatedAt: string;
  slaHoursRemaining: number;
  isSlaBreached?: boolean;
  tags: string[];
  comments: Comment[];
  attachments: Attachment[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'Support Manager' | 'Senior Agent' | 'Support Agent' | 'Admin' | 'Customer';
  jobTitle: string;
  timezone: string;
  organization: string;
  aiSettings: {
    autoDraftEnabled: boolean;
    defaultTone: 'Professional' | 'Empathetic' | 'Concise' | 'Technical' | 'Apologetic';
    autoEscalateUrgent: boolean;
    sentimentAnalysis: boolean;
  };
  notificationPreferences: {
    emailOnHighPriority: boolean;
    desktopNotifications: boolean;
    slaBreachAlerts: boolean;
    weeklyReports: boolean;
  };
}

export interface TicketFilterState {
  search: string;
  status: TicketStatus | 'All';
  priority: TicketPriority | 'All';
  category: TicketCategory | 'All';
  sortBy: 'createdAt' | 'priority' | 'slaHoursRemaining' | 'updatedAt';
  sortOrder: 'asc' | 'desc';
}

export interface AiDraftResponse {
  draft: string;
  tone: string;
  confidenceScore: number;
  detectedSentiment: string;
  knowledgeBaseArticles: string[];
  generatedAt: string;
  isRealAi: boolean;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message?: string;
}
