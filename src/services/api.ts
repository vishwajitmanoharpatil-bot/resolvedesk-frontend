import axios from 'axios';
import { Ticket, AiDraftResponse, TicketCategory, TicketPriority, TicketStatus, Channel } from '../types';

export const initialTickets: Ticket[] = [
  {
    id: 'tk-1048',
    ticketNumber: 'RD-1048',
    title: 'Stripe Webhook Signature Verification Failing in Production',
    description: 'Since our deployment yesterday at 14:00 UTC, all incoming webhook events from Stripe (specifically `payment_intent.succeeded`) are throwing 400 Bad Request with "Signature verification failed". We verified the endpoint secret in environment variables. Can you review if the payload structure updated?',
    category: 'Technical',
    priority: 'High',
    status: 'Pending AI',
    channel: 'Email',
    customerName: 'Marcus Vance',
    customerEmail: 'marcus.vance@techcorp.io',
    customerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    assignedToName: 'Sarah Jenkins',
    assignedToAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    createdAt: new Date(Date.now() - 25 * 60 * 1000).toISOString(), // 25 mins ago
    updatedAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    slaHoursRemaining: 1.5,
    tags: ['stripe', 'webhook', 'production', 'api'],
    attachments: [
      { id: 'att-1', name: 'stripe_error_log.json', size: '14.2 KB', type: 'application/json' }
    ],
    comments: [
      {
        id: 'c-1',
        author: 'Marcus Vance',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
        role: 'Customer',
        content: 'Since our deployment yesterday at 14:00 UTC, all incoming webhook events from Stripe (specifically `payment_intent.succeeded`) are throwing 400 Bad Request with "Signature verification failed". We verified the endpoint secret in environment variables. Can you review if the payload structure updated?',
        timestamp: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
        type: 'customer'
      }
    ]
  },
  {
    id: 'tk-1047',
    ticketNumber: 'RD-1047',
    title: 'SSO SAML Identity Provider Redirect Loop on Okta Login',
    description: 'Our team members attempting to sign in via Okta SAML 2.0 get stuck in an endless authentication redirect loop between okta.mycompany.com and resolvedesk.ai/auth/callback. Affecting 45 active support reps.',
    category: 'Account',
    priority: 'Urgent',
    status: 'Open',
    channel: 'Web Portal',
    customerName: 'Elena Rostova',
    customerEmail: 'e.rostova@cloudscale.net',
    customerAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80',
    assignedToName: 'Alex Rivers',
    assignedToAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    createdAt: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
    slaHoursRemaining: 0.8,
    tags: ['sso', 'okta', 'saml', 'urgent-blocker'],
    attachments: [],
    comments: [
      {
        id: 'c-2',
        author: 'Elena Rostova',
        avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80',
        role: 'Customer',
        content: 'Our team members attempting to sign in via Okta SAML 2.0 get stuck in an endless authentication redirect loop between okta.mycompany.com and resolvedesk.ai/auth/callback. Affecting 45 active support reps.',
        timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
        type: 'customer'
      }
    ]
  },
  {
    id: 'tk-1046',
    ticketNumber: 'RD-1046',
    title: 'Enterprise Plan Annual Billing Invoice Request & VAT Exemption',
    description: 'We need an updated VAT-exempt tax invoice for invoice #INV-2026-88902 with our EU VAT ID DE39201948. Please re-issue the invoice and send it directly to accounts-payable@fintech-labs.de.',
    category: 'Billing',
    priority: 'Medium',
    status: 'In Progress',
    channel: 'Email',
    customerName: 'Klaus Webber',
    customerEmail: 'k.webber@fintech-labs.de',
    customerAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    assignedToName: 'Sarah Jenkins',
    assignedToAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    createdAt: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    slaHoursRemaining: 14,
    tags: ['billing', 'invoice', 'vat', 'enterprise'],
    attachments: [
      { id: 'att-2', name: 'VAT_Certificate_EU.pdf', size: '240 KB', type: 'application/pdf' }
    ],
    comments: [
      {
        id: 'c-3',
        author: 'Klaus Webber',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
        role: 'Customer',
        content: 'We need an updated VAT-exempt tax invoice for invoice #INV-2026-88902 with our EU VAT ID DE39201948. Please re-issue the invoice and send it directly to accounts-payable@fintech-labs.de.',
        timestamp: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
        type: 'customer'
      }
    ]
  },
  {
    id: 'tk-1045',
    ticketNumber: 'RD-1045',
    title: 'Request for Custom Webhook Events on Ticket Status Changes',
    description: 'Would love to subscribe to real-time webhook events whenever a ticket transitions to "Pending AI" or "Resolved" so we can notify our internal Slack channel automatically.',
    category: 'Feature Request',
    priority: 'Low',
    status: 'Open',
    channel: 'In-App Chat',
    customerName: 'Priya Sharma',
    customerEmail: 'p.sharma@innovate.io',
    customerAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
    assignedToName: 'Alex Rivers',
    assignedToAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    createdAt: new Date(Date.now() - 5 * 3600 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
    slaHoursRemaining: 28,
    tags: ['webhooks', 'slack', 'integration', 'feature'],
    attachments: [],
    comments: [
      {
        id: 'c-4',
        author: 'Priya Sharma',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
        role: 'Customer',
        content: 'Would love to subscribe to real-time webhook events whenever a ticket transitions to "Pending AI" or "Resolved" so we can notify our internal Slack channel automatically.',
        timestamp: new Date(Date.now() - 5 * 3600 * 1000).toISOString(),
        type: 'customer'
      }
    ]
  },
  {
    id: 'tk-1044',
    ticketNumber: 'RD-1044',
    title: 'CSV Export Missing Custom Fields in Analytics Dashboard',
    description: 'When exporting tickets for Q2 SLA compliance analysis, custom ticket fields ("Environment" and "Root Cause Category") are missing from the downloaded CSV file.',
    category: 'Bug',
    priority: 'Medium',
    status: 'In Progress',
    channel: 'Web Portal',
    customerName: 'David Kim',
    customerEmail: 'dkim@dataflow.org',
    customerAvatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=150&q=80',
    assignedToName: 'Sarah Jenkins',
    assignedToAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    createdAt: new Date(Date.now() - 12 * 3600 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 3600 * 1000).toISOString(),
    slaHoursRemaining: 18,
    tags: ['csv', 'export', 'analytics', 'bug'],
    attachments: [],
    comments: [
      {
        id: 'c-5',
        author: 'David Kim',
        avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=150&q=80',
        role: 'Customer',
        content: 'When exporting tickets for Q2 SLA compliance analysis, custom ticket fields ("Environment" and "Root Cause Category") are missing from the downloaded CSV file.',
        timestamp: new Date(Date.now() - 12 * 3600 * 1000).toISOString(),
        type: 'customer'
      }
    ]
  },
  {
    id: 'tk-1043',
    ticketNumber: 'RD-1043',
    title: 'Duplicate Charge on Monthly Auto-Renewal Subscription',
    description: 'I was charged twice $79.00 on my credit card ending in 4021 for the Growth Plan on July 28th. Please refund the secondary transaction.',
    category: 'Billing',
    priority: 'Urgent',
    status: 'Resolved',
    channel: 'Email',
    customerName: 'Jessica Taylor',
    customerEmail: 'jtaylor@designstudio.co',
    customerAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
    assignedToName: 'Alex Rivers',
    assignedToAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    createdAt: new Date(Date.now() - 24 * 3600 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
    slaHoursRemaining: 36,
    tags: ['billing', 'refund', 'duplicate'],
    attachments: [],
    comments: [
      {
        id: 'c-6',
        author: 'Jessica Taylor',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
        role: 'Customer',
        content: 'I was charged twice $79.00 on my credit card ending in 4021 for the Growth Plan on July 28th. Please refund the secondary transaction.',
        timestamp: new Date(Date.now() - 24 * 3600 * 1000).toISOString(),
        type: 'customer'
      },
      {
        id: 'c-7',
        author: 'Alex Rivers',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
        role: 'Support Agent',
        content: 'Hi Jessica,\n\nI apologize for the double billing error! I have processed a full refund of $79.00 for transaction #ch_3M00984. You should see the credit back on your card within 2 business days.\n\nThank you for your patience!',
        timestamp: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
        type: 'agent'
      }
    ]
  }
];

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
