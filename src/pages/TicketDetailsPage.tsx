import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTickets } from '../context/TicketContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { TicketStatus, TicketPriority, CommentType } from '../types';
import { Badge } from '../components/common/Badge';
import { Avatar } from '../components/common/Avatar';
import { Button } from '../components/common/Button';
import { Textarea } from '../components/common/Textarea';
import { Card, CardHeader, CardTitle, CardContent } from '../components/common/Card';
import { AiDraftPanel } from '../components/tickets/AiDraftPanel';
import { formatRelativeTime, formatSlaTime } from '../utils/formatters';
import {
  ArrowLeft,
  Clock,
  Send,
  Lock,
  UserCheck,
  Paperclip,
  CheckCircle2,
  Trash2,
  Sparkles,
  MessageSquare,
  FileText,
  Mail,
  Globe
} from 'lucide-react';

export const TicketDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToast } = useToast();
  const { getTicketById, updateTicketStatus, updateTicketPriority, addComment, deleteTicket } = useTickets();

  const ticket = getTicketById(id || '');

  const [newCommentText, setNewCommentText] = useState('');
  const [commentType, setCommentType] = useState<CommentType>('agent');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!ticket) {
    return (
      <div className="max-w-3xl mx-auto py-12 text-center space-y-4">
        <h3 className="text-lg font-bold text-slate-900">Ticket Not Found</h3>
        <p className="text-xs text-slate-500">The ticket ID #{id} does not exist or was deleted.</p>
        <Button onClick={() => navigate('/app/tickets')}>Back to Queue</Button>
      </div>
    );
  }

  const slaInfo = formatSlaTime(ticket.slaHoursRemaining);

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;

    setIsSubmitting(true);
    addComment(ticket.id, {
      author: user?.name || 'Support Agent',
      avatar: user?.avatar,
      role: 'Support Agent',
      content: newCommentText,
      type: commentType,
    });

    setNewCommentText('');
    setIsSubmitting(false);
  };

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete ticket ${ticket.ticketNumber}?`)) {
      deleteTicket(ticket.id);
      navigate('/app/tickets');
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header Navigation */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E7EB]">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/app/tickets')}
            className="p-2 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-600 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-mono text-base font-bold text-[#2563EB]">{ticket.ticketNumber}</span>
              <Badge variant="status" status={ticket.status} />
              <Badge variant="priority" priority={ticket.priority} />
              <Badge variant="neutral">{ticket.category}</Badge>
            </div>
            <h1 className="text-lg font-bold text-slate-900 tracking-tight">{ticket.title}</h1>
          </div>
        </div>

        {/* Top Header Actions */}
        <div className="flex items-center gap-2 self-end sm:self-auto">
          <button
            onClick={handleDelete}
            className="p-2 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors"
            title="Delete Ticket"
          >
            <Trash2 className="w-4 h-4" />
          </button>

          {ticket.status !== 'Resolved' && (
            <Button
              size="sm"
              variant="success"
              onClick={() => updateTicketStatus(ticket.id, 'Resolved')}
              leftIcon={<CheckCircle2 className="w-4 h-4" />}
            >
              Mark Resolved
            </Button>
          )}
        </div>
      </div>

      {/* Main Grid: Details + AI Assistant & Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: Integrated AI Draft Panel & Message Timeline */}
        <div className="lg:col-span-2 space-y-6">
          {/* Integrated AI Response Generator Panel */}
          <AiDraftPanel ticket={ticket} />

          {/* Timeline & Conversation History */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-slate-500" />
                <span>Ticket Timeline & Communication History</span>
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* Comment Items */}
              <div className="space-y-4">
                {ticket.comments.map((comment) => {
                  const isCustomer = comment.type === 'customer';
                  const isInternal = comment.type === 'internal_note';
                  const isAi = comment.isAiGenerated || comment.type === 'ai_draft';

                  return (
                    <div
                      key={comment.id}
                      className={`p-4 rounded-xl border text-xs space-y-2 transition-all ${
                        isInternal
                          ? 'bg-amber-50/70 border-amber-200'
                          : isAi
                          ? 'bg-purple-50/50 border-purple-200'
                          : isCustomer
                          ? 'bg-slate-50 border-slate-200'
                          : 'bg-blue-50/30 border-blue-200'
                      }`}
                    >
                      {/* Author Header */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Avatar name={comment.author} src={comment.avatar} size="sm" />
                          <div>
                            <span className="font-semibold text-slate-900">{comment.author}</span>
                            <span className="text-[10px] text-slate-500 ml-2 font-medium">({comment.role})</span>
                          </div>
                          {isInternal && (
                            <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full flex items-center gap-1">
                              <Lock className="w-3 h-3" /> Internal Note
                            </span>
                          )}
                          {isAi && (
                            <span className="text-[10px] font-bold bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full flex items-center gap-1">
                              <Sparkles className="w-3 h-3" /> AI Draft
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] text-slate-400">{formatRelativeTime(comment.timestamp)}</span>
                      </div>

                      {/* Content */}
                      <p className="text-slate-800 leading-relaxed font-sans whitespace-pre-line pl-9">
                        {comment.content}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Add New Reply / Comment Box */}
              <form onSubmit={handlePostComment} className="pt-4 border-t border-slate-100 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center bg-slate-100 p-1 rounded-lg border border-slate-200">
                    <button
                      type="button"
                      onClick={() => setCommentType('agent')}
                      className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                        commentType === 'agent' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      Public Reply to Customer
                    </button>
                    <button
                      type="button"
                      onClick={() => setCommentType('internal_note')}
                      className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                        commentType === 'internal_note' ? 'bg-amber-100 text-amber-900 shadow-2xs' : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      Internal Team Note
                    </button>
                  </div>
                </div>

                <Textarea
                  value={newCommentText}
                  onChange={(e) => setNewCommentText(e.target.value)}
                  placeholder={
                    commentType === 'internal_note'
                      ? 'Type internal note visible only to support agents...'
                      : 'Type reply email to customer...'
                  }
                  rows={4}
                />

                <div className="flex justify-end">
                  <Button
                    type="submit"
                    isLoading={isSubmitting}
                    leftIcon={commentType === 'internal_note' ? <Lock className="w-4 h-4" /> : <Send className="w-4 h-4" />}
                  >
                    {commentType === 'internal_note' ? 'Save Internal Note' : 'Send Customer Email'}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Right Sidebar Column: Metadata & Assigned Agent */}
        <div className="space-y-6">
          {/* Customer Profile Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Customer Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-xs">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <Avatar name={ticket.customerName} src={ticket.customerAvatar} size="lg" />
                <div>
                  <p className="font-bold text-slate-900 text-sm">{ticket.customerName}</p>
                  <p className="text-slate-500">{ticket.customerEmail}</p>
                </div>
              </div>

              <div className="space-y-2 text-slate-600">
                <div className="flex justify-between">
                  <span className="text-slate-400">Channel:</span>
                  <span className="font-semibold text-slate-800">{ticket.channel}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Created:</span>
                  <span>{formatRelativeTime(ticket.createdAt)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">SLA Target:</span>
                  <span className={slaInfo.isBreached ? 'text-red-600 font-bold' : 'font-semibold text-slate-800'}>
                    {slaInfo.text}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Ticket Control Properties Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Ticket Controls
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-xs">
              {/* Change Status */}
              <div className="space-y-1.5">
                <label className="block font-semibold text-slate-700">Update Status</label>
                <select
                  value={ticket.status}
                  onChange={(e) => updateTicketStatus(ticket.id, e.target.value as TicketStatus)}
                  className="w-full text-xs font-semibold bg-slate-50 border border-[#E5E7EB] rounded-lg p-2 text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 cursor-pointer"
                >
                  <option value="Open">Open</option>
                  <option value="Pending AI">Pending AI</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>

              {/* Change Priority */}
              <div className="space-y-1.5">
                <label className="block font-semibold text-slate-700">Update Priority</label>
                <select
                  value={ticket.priority}
                  onChange={(e) => updateTicketPriority(ticket.id, e.target.value as TicketPriority)}
                  className="w-full text-xs font-semibold bg-slate-50 border border-[#E5E7EB] rounded-lg p-2 text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 cursor-pointer"
                >
                  <option value="Low">Low Priority</option>
                  <option value="Medium">Medium Priority</option>
                  <option value="High">High Priority</option>
                  <option value="Urgent">Urgent Priority</option>
                </select>
              </div>

              {/* Assigned Agent */}
              <div className="pt-2 border-t border-slate-100 space-y-1.5">
                <label className="block font-semibold text-slate-700">Assigned Support Rep</label>
                <div className="flex items-center gap-2 p-2 bg-slate-50 rounded-lg border border-slate-200">
                  <Avatar name={ticket.assignedToName || 'Alex Rivers'} src={ticket.assignedToAvatar} size="sm" />
                  <span className="font-semibold text-slate-900">{ticket.assignedToName || 'Alex Rivers'}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Attachments List */}
          {ticket.attachments && ticket.attachments.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Attachments ({ticket.attachments.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-xs">
                {ticket.attachments.map((att) => (
                  <div key={att.id} className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg flex items-center gap-2">
                    <Paperclip className="w-4 h-4 text-slate-400 shrink-0" />
                    <div className="truncate flex-1">
                      <p className="font-semibold text-slate-800 truncate">{att.name}</p>
                      <p className="text-[10px] text-slate-400">{att.size}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};
