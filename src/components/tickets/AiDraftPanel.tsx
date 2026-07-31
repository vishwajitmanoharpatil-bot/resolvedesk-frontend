import React, { useState, useEffect } from 'react';
import { Sparkles, Copy, Check, RefreshCw, Send, FileText, CheckCircle2, BookOpen, AlertCircle } from 'lucide-react';
import { Button } from '../common/Button';
import { useTickets } from '../../context/TicketContext';
import { useToast } from '../../context/ToastContext';
import { Ticket } from '../../types';

export interface AiDraftPanelProps {
  ticket: Ticket;
}

export const AiDraftPanel: React.FC<AiDraftPanelProps> = ({ ticket }) => {
  const { generateDraftForTicket, addComment } = useTickets();
  const { addToast } = useToast();

  // Find latest AI draft comment if present
  const latestAiComment = [...ticket.comments]
    .reverse()
    .find((c) => c.isAiGenerated || c.type === 'ai_draft');

  const [draftContent, setDraftContent] = useState<string>(latestAiComment ? latestAiComment.content : '');
  const [selectedTone, setSelectedTone] = useState<string>(latestAiComment?.tone || 'Professional');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (latestAiComment) {
      setDraftContent(latestAiComment.content);
      if (latestAiComment.tone) setSelectedTone(latestAiComment.tone);
    }
  }, [latestAiComment]);

  const handleGenerate = async (tone = selectedTone) => {
    setIsGenerating(true);
    setSelectedTone(tone);
    try {
      const res = await generateDraftForTicket(ticket.id, tone);
      if (res) {
        setDraftContent(res.draft);
      }
    } catch (e) {
      console.error('Failed to generate draft:', e);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(draftContent);
    setCopied(true);
    addToast('success', 'Copied to Clipboard', 'AI response text copied.');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendResponse = () => {
    if (!draftContent.trim()) {
      addToast('error', 'Empty Draft', 'Please write or generate a response first.');
      return;
    }

    addComment(ticket.id, {
      author: 'Alex Rivers',
      role: 'Support Agent',
      content: draftContent,
      type: 'agent',
    });

    addToast('success', 'Response Sent', `Email sent to ${ticket.customerEmail}`);
  };

  const handleSaveAsInternalNote = () => {
    if (!draftContent.trim()) return;

    addComment(ticket.id, {
      author: 'Alex Rivers',
      role: 'Support Agent',
      content: `[AI Analysis Note]: ${draftContent}`,
      type: 'internal_note',
    });

    addToast('info', 'Saved as Internal Note', 'Note added to ticket history.');
  };

  const tones = ['Professional', 'Empathetic', 'Concise', 'Technical', 'Apologetic'];

  return (
    <div className="bg-gradient-to-b from-purple-50/60 via-white to-white border border-purple-200/80 rounded-2xl shadow-sm p-5 space-y-4">
      {/* Top Banner Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-purple-100">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-purple-600 flex items-center justify-center text-white shadow-xs">
            <Sparkles className="w-4.5 h-4.5 fill-white/20 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold text-slate-900 tracking-tight">AI Response Assistant</h3>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full border border-purple-200">
                Gemini 3.6 Flash
              </span>
            </div>
            <p className="text-xs text-slate-500">Auto-drafts verified, empathetic customer replies</p>
          </div>
        </div>

        {/* Confidence & Sentiment Badges */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-lg border border-emerald-200 text-xs font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>98% Confidence</span>
          </div>
          <div className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-lg border border-blue-200 text-xs font-medium">
            Sentiment: <span className="font-semibold">Inquisitive</span>
          </div>
        </div>
      </div>

      {/* Tone Selector Pill Buttons */}
      <div className="space-y-1.5">
        <label className="block text-[11px] font-semibold text-slate-600 uppercase tracking-wider">
          Select Draft Tone
        </label>
        <div className="flex flex-wrap gap-1.5">
          {tones.map((t) => (
            <button
              key={t}
              onClick={() => handleGenerate(t)}
              disabled={isGenerating}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                selectedTone === t
                  ? 'bg-purple-700 text-white shadow-xs font-semibold'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* AI Output Response Text Box */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span className="font-semibold text-slate-700">Generated Draft Response</span>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="text-[#2563EB] hover:underline font-medium cursor-pointer"
          >
            {isEditing ? 'Lock Text' : 'Edit Response Text'}
          </button>
        </div>

        {isEditing ? (
          <textarea
            value={draftContent}
            onChange={(e) => setDraftContent(e.target.value)}
            rows={7}
            className="w-full text-xs font-sans text-slate-800 bg-white border border-purple-300 rounded-xl p-3.5 focus:outline-none focus:ring-2 focus:ring-purple-500/20 shadow-inner"
          />
        ) : (
          <div className="relative bg-white border border-slate-200 rounded-xl p-4 text-xs text-slate-800 leading-relaxed font-sans whitespace-pre-line shadow-xs min-h-[140px]">
            {isGenerating ? (
              <div className="flex flex-col items-center justify-center py-8 text-slate-400 gap-2">
                <RefreshCw className="w-6 h-6 animate-spin text-purple-600" />
                <span className="text-xs font-medium">Synthesizing verified AI response...</span>
              </div>
            ) : draftContent ? (
              draftContent
            ) : (
              <div className="text-slate-400 italic text-center py-6">
                Click "Generate Draft" to create a custom response for this ticket.
              </div>
            )}
          </div>
        )}
      </div>

      {/* Citations Knowledge Base Row */}
      <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200/80 flex items-center gap-2 text-xs text-slate-600">
        <BookOpen className="w-4 h-4 text-purple-600 shrink-0" />
        <span className="font-semibold shrink-0">Knowledge Base Sources:</span>
        <span className="truncate text-slate-500">
          KB-TECH-101 (Stripe Signature Setup), KB-SUP-204 (Webhook Security Protocol)
        </span>
      </div>

      {/* Action Bar Footer */}
      <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={handleCopy}
            leftIcon={copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
          >
            {copied ? 'Copied' : 'Copy'}
          </Button>

          <Button
            size="sm"
            variant="outline"
            isLoading={isGenerating}
            onClick={() => handleGenerate()}
            leftIcon={<RefreshCw className="w-3.5 h-3.5 text-purple-600" />}
          >
            Regenerate
          </Button>

          <Button
            size="sm"
            variant="ghost"
            onClick={handleSaveAsInternalNote}
            leftIcon={<FileText className="w-3.5 h-3.5 text-slate-500" />}
          >
            Add as Internal Note
          </Button>
        </div>

        <Button
          size="sm"
          variant="primary"
          onClick={handleSendResponse}
          leftIcon={<Send className="w-3.5 h-3.5" />}
        >
          Approve & Send to Customer
        </Button>
      </div>
    </div>
  );
};
