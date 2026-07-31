import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTickets } from '../context/TicketContext';
import { useToast } from '../context/ToastContext';
import { TicketCategory, TicketPriority, Channel, Attachment } from '../types';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';
import { Textarea } from '../components/common/Textarea';
import { Select } from '../components/common/Select';
import { Sparkles, Upload, Paperclip, X, ArrowLeft, CheckCircle2 } from 'lucide-react';

export const CreateTicketPage: React.FC = () => {
  const { createTicket } = useTickets();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [category, setCategory] = useState<TicketCategory>('Technical');
  const [priority, setPriority] = useState<TicketPriority>('Medium');
  const [channel, setChannel] = useState<Channel>('Web Portal');
  const [description, setDescription] = useState('');
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      const newAttachment: Attachment = {
        id: `att-${Date.now()}`,
        name: file.name,
        size: `${(file.size / 1024).toFixed(1)} KB`,
        type: file.type || 'application/octet-stream',
      };
      setAttachments((prev) => [...prev, newAttachment]);
      addToast('info', 'File Attached', `${file.name} uploaded.`);
    }
  };

  const removeAttachment = (id: string) => {
    setAttachments((prev) => prev.filter((a) => a.id !== id));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!title.trim()) newErrors.title = 'Ticket title is required.';
    if (!customerName.trim()) newErrors.customerName = 'Customer name is required.';
    if (!customerEmail.trim()) newErrors.customerEmail = 'Customer email is required.';
    if (!description.trim()) newErrors.description = 'Ticket description is required.';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const newTicket = await createTicket({
        title,
        customerName,
        customerEmail,
        category,
        priority,
        channel,
        description,
        tags: [category.toLowerCase(), channel.toLowerCase().replace(/\s+/g, '-')],
        status: 'Pending AI',
      });

      navigate(`/app/tickets/${newTicket.id}`);
    } catch (err) {
      console.error('Failed to create ticket:', err);
      addToast('error', 'Error Creating Ticket', 'Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Top Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate('/app/tickets')}
          className="p-2 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-600 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Log New Support Ticket</h2>
          <p className="text-xs text-slate-500">
            Submit ticket details. The AI engine will automatically analyze the description and generate a draft response.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span>Ticket Details & Customer Info</span>
              <span className="text-xs font-normal text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-purple-600" /> Auto-AI Enabled
              </span>
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-5">
            {/* Subject Title */}
            <Input
              label="Ticket Title / Subject"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Stripe Webhook Signature Verification Failing in Production"
              error={errors.title}
              required
            />

            {/* Customer Details Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Customer Full Name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Marcus Vance"
                error={errors.customerName}
                required
              />
              <Input
                label="Customer Email Address"
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder="marcus@techcorp.io"
                error={errors.customerEmail}
                required
              />
            </div>

            {/* Category, Priority, Channel Selectors */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Select
                label="Category"
                value={category}
                onChange={(e) => setCategory(e.target.value as TicketCategory)}
                options={[
                  { value: 'Technical', label: 'Technical' },
                  { value: 'Billing', label: 'Billing' },
                  { value: 'Account', label: 'Account' },
                  { value: 'Feature Request', label: 'Feature Request' },
                  { value: 'Bug', label: 'Bug Report' },
                  { value: 'General', label: 'General' },
                ]}
              />

              <Select
                label="Priority Level"
                value={priority}
                onChange={(e) => setPriority(e.target.value as TicketPriority)}
                options={[
                  { value: 'Low', label: 'Low (24h SLA)' },
                  { value: 'Medium', label: 'Medium (12h SLA)' },
                  { value: 'High', label: 'High (4h SLA)' },
                  { value: 'Urgent', label: 'Urgent (1h SLA)' },
                ]}
              />

              <Select
                label="Support Channel"
                value={channel}
                onChange={(e) => setChannel(e.target.value as Channel)}
                options={[
                  { value: 'Email', label: 'Email' },
                  { value: 'Web Portal', label: 'Web Portal' },
                  { value: 'In-App Chat', label: 'In-App Chat' },
                  { value: 'API', label: 'API Ingestion' },
                ]}
              />
            </div>

            {/* Description Textarea */}
            <Textarea
              label="Detailed Ticket Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the issue, steps to reproduce, or specific error message..."
              rows={6}
              error={errors.description}
              required
            />

            {/* Attachments Section */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-700 tracking-wide">
                Attachments (Logs, Screenshots, Receipts)
              </label>

              <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center hover:border-[#2563EB]/40 transition-colors bg-slate-50/50">
                <input
                  type="file"
                  id="file-upload"
                  className="hidden"
                  onChange={handleFileUpload}
                />
                <label htmlFor="file-upload" className="cursor-pointer space-y-2 block">
                  <Upload className="w-8 h-8 text-slate-400 mx-auto" />
                  <p className="text-xs font-medium text-slate-700">
                    <span className="text-[#2563EB] font-semibold">Click to upload</span> or drag and drop files here
                  </p>
                  <p className="text-[11px] text-slate-400">JSON, PDF, PNG, JPG up to 10MB</p>
                </label>
              </div>

              {/* Uploaded File List */}
              {attachments.length > 0 && (
                <div className="space-y-1.5 pt-2">
                  {attachments.map((att) => (
                    <div
                      key={att.id}
                      className="flex items-center justify-between p-2.5 bg-slate-100/80 border border-slate-200 rounded-lg text-xs"
                    >
                      <div className="flex items-center gap-2">
                        <Paperclip className="w-4 h-4 text-slate-400" />
                        <span className="font-semibold text-slate-800">{att.name}</span>
                        <span className="text-[10px] text-slate-400">({att.size})</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeAttachment(att.id)}
                        className="text-slate-400 hover:text-red-600 p-1"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </CardContent>

          <CardFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate('/app/tickets')}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              isLoading={isSubmitting}
              leftIcon={<Sparkles className="w-4 h-4 text-purple-200" />}
            >
              Log Ticket & Generate AI Response
            </Button>
          </CardFooter>
        </Card>
      </form>
    </div>
  );
};
