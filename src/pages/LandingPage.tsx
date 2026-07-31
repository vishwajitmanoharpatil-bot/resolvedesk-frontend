import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PublicNavbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import {
  Sparkles,
  Zap,
  ShieldCheck,
  Clock,
  CheckCircle2,
  ArrowRight,
  Bot,
  BarChart3,
  Users,
  MessageSquare,
  Lock,
  Headphones
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const [demoPrompt, setDemoPrompt] = useState('My Stripe invoice is missing the VAT exemption ID DE39201948.');
  const [demoTone, setDemoTone] = useState('Professional');
  const [demoResult, setDemoResult] = useState('');
  const [isDemoGenerating, setIsDemoGenerating] = useState(false);

  const handleTestDemo = () => {
    setIsDemoGenerating(true);
    setTimeout(() => {
      setDemoResult(
        `Hi Klaus,\n\nThank you for reaching out! I have reviewed your billing details and updated invoice #INV-2026-88902 with your EU VAT ID DE39201948.\n\nA revised tax-exempt invoice has been dispatched to accounts-payable@fintech-labs.de. Let us know if you need any further assistance!\n\nBest regards,\nResolveDesk AI Team`
      );
      setIsDemoGenerating(false);
    }, 700);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans antialiased">
      <PublicNavbar />

      {/* Hero Section */}
      <section className="relative pt-12 sm:pt-20 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-blue-400/10 via-purple-400/10 to-emerald-400/10 blur-3xl rounded-full pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center space-y-6 relative z-10">
          {/* Badge eyebrow */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-xs font-semibold shadow-2xs">
            <Sparkles className="w-4 h-4 text-purple-600 animate-pulse" />
            <span>Next-Gen Support Engineering Platform</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
            Turn Customer Support Tickets into <span className="text-[#2563EB]">1-Click Verified Answers</span>
          </h1>

          <p className="text-base sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            ResolveDesk AI reads incoming support tickets, analyzes your knowledge base, and writes human-quality response drafts for your agents to review and send in seconds.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/app/dashboard">
              <Button size="lg" className="w-full sm:w-auto text-base px-7 py-3 shadow-md">
                Launch Live App Demo
                <ArrowRight className="w-5 h-5 ml-1" />
              </Button>
            </Link>
            <a href="#how-it-works">
              <Button variant="outline" size="lg" className="w-full sm:w-auto text-base">
                See How It Works
              </Button>
            </a>
          </div>

          {/* Social Proof metrics */}
          <div className="pt-8 border-t border-slate-200/80 max-w-3xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-slate-900">1.4 hrs</p>
              <p className="text-xs text-slate-500 font-medium">Avg SLA Resolution</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">98.4%</p>
              <p className="text-xs text-slate-500 font-medium">Agent CSAT Score</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">42 hrs</p>
              <p className="text-xs text-slate-500 font-medium">Saved per Agent/Wk</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">0.8s</p>
              <p className="text-xs text-slate-500 font-medium">AI Draft Latency</p>
            </div>
          </div>
        </div>

        {/* Interactive Live Demo Widget */}
        <div className="mt-14 max-w-4xl mx-auto bg-white border border-[#E5E7EB] rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-slate-900 px-5 py-3.5 flex items-center justify-between text-slate-300 text-xs font-mono">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500" />
              <span className="w-3 h-3 rounded-full bg-amber-500" />
              <span className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="ml-2 font-sans font-semibold text-white">Live AI Support Draft Playground</span>
            </div>
            <span className="text-purple-400 font-sans flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Gemini 3.6 Engine
            </span>
          </div>

          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50/50">
            {/* Input Column */}
            <div className="space-y-3">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                Simulated Incoming Ticket Message
              </label>
              <textarea
                value={demoPrompt}
                onChange={(e) => setDemoPrompt(e.target.value)}
                rows={4}
                className="w-full text-xs text-slate-800 bg-white border border-[#E5E7EB] rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
              />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <span className="text-[11px] text-slate-500 font-medium">Tone:</span>
                  <select
                    value={demoTone}
                    onChange={(e) => setDemoTone(e.target.value)}
                    className="text-xs bg-white border border-slate-200 rounded-md px-2 py-1 font-medium text-slate-700"
                  >
                    <option value="Professional">Professional</option>
                    <option value="Empathetic">Empathetic</option>
                    <option value="Concise">Concise</option>
                    <option value="Technical">Technical</option>
                  </select>
                </div>
                <Button size="sm" isLoading={isDemoGenerating} onClick={handleTestDemo}>
                  Generate AI Draft
                </Button>
              </div>
            </div>

            {/* Output Column */}
            <div className="space-y-3">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center justify-between">
                <span>AI Drafted Agent Reply</span>
                {demoResult && <span className="text-emerald-600 font-semibold">98% Confidence</span>}
              </label>
              <div className="bg-white border border-slate-200 rounded-xl p-3.5 text-xs text-slate-800 leading-relaxed font-sans whitespace-pre-line min-h-[120px] shadow-2xs">
                {demoResult || (
                  <span className="text-slate-400 italic">
                    Click "Generate AI Draft" above to test instant draft generation...
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 bg-white border-y border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-[#2563EB] uppercase tracking-widest">Platform Features</span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Engineered for Speed, Precision & Agent Ergonomics
            </h2>
            <p className="text-sm text-slate-600">
              Stop typing the same support answers repeatedly. ResolveDesk AI elevates your support operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-[#F8FAFC] border border-[#E5E7EB] rounded-2xl space-y-3 hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#2563EB] flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-slate-900">AI Auto-Drafting Engine</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Generates complete, context-aware email and chat response drafts as soon as a customer logs a ticket.
              </p>
            </div>

            <div className="p-6 bg-[#F8FAFC] border border-[#E5E7EB] rounded-2xl space-y-3 hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-slate-900">Real-Time SLA Enforcement</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Dynamic countdown timers and priority escalations ensure urgent billing and SAML SSO tickets never breach.
              </p>
            </div>

            <div className="p-6 bg-[#F8FAFC] border border-[#E5E7EB] rounded-2xl space-y-3 hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-slate-900">Human-In-The-Loop Control</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Support reps retain full authority to edit, adjust tone, copy, or save responses as internal notes before sending.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold text-[#2563EB] uppercase tracking-widest">Workflow</span>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">How ResolveDesk AI Works</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
          <div className="bg-white border border-[#E5E7EB] p-6 rounded-2xl space-y-3">
            <span className="w-8 h-8 rounded-full bg-slate-900 text-white font-bold text-xs flex items-center justify-center">
              1
            </span>
            <h4 className="text-sm font-semibold text-slate-900">Ticket Created</h4>
            <p className="text-xs text-slate-500">Customer logs ticket via Email, Web Portal, Chat, or API.</p>
          </div>

          <div className="bg-white border border-[#E5E7EB] p-6 rounded-2xl space-y-3">
            <span className="w-8 h-8 rounded-full bg-[#2563EB] text-white font-bold text-xs flex items-center justify-center">
              2
            </span>
            <h4 className="text-sm font-semibold text-slate-900">AI Analyzes & Drafts</h4>
            <p className="text-xs text-slate-500">Gemini model extracts sentiment, checks KB, and synthesizes draft response.</p>
          </div>

          <div className="bg-white border border-[#E5E7EB] p-6 rounded-2xl space-y-3">
            <span className="w-8 h-8 rounded-full bg-purple-600 text-white font-bold text-xs flex items-center justify-center">
              3
            </span>
            <h4 className="text-sm font-semibold text-slate-900">Agent Reviews & Sends</h4>
            <p className="text-xs text-slate-500">Support agent checks draft, tweaks tone if needed, and clicks send with 1-click.</p>
          </div>

          <div className="bg-white border border-[#E5E7EB] p-6 rounded-2xl space-y-3">
            <span className="w-8 h-8 rounded-full bg-emerald-600 text-white font-bold text-xs flex items-center justify-center">
              4
            </span>
            <h4 className="text-sm font-semibold text-slate-900">Continuous Learning</h4>
            <p className="text-xs text-slate-500">System learns from agent edits to increase confidence scores on future tickets.</p>
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section id="pricing" className="py-20 bg-white border-t border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-[#2563EB] uppercase tracking-widest">Transparent Pricing</span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Simple Plans for Growing Support Teams</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Starter */}
            <div className="bg-[#F8FAFC] border border-[#E5E7EB] rounded-2xl p-6 space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <h3 className="text-base font-semibold text-slate-900">Starter</h3>
                <p className="text-3xl font-extrabold text-slate-900">$29 <span className="text-xs font-normal text-slate-500">/ agent / mo</span></p>
                <p className="text-xs text-slate-600">Perfect for small teams and early-stage startups.</p>
                <ul className="space-y-2 text-xs text-slate-700">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Up to 500 AI Drafts/mo</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Email & Web Portal Sync</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Standard SLA Timers</li>
                </ul>
              </div>
              <Link to="/register"><Button variant="outline" className="w-full">Start Free Trial</Button></Link>
            </div>

            {/* Growth - Popular */}
            <div className="bg-white border-2 border-[#2563EB] rounded-2xl p-6 space-y-6 flex flex-col justify-between shadow-lg relative">
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#2563EB] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-0.5 rounded-full">
                Most Popular
              </span>
              <div className="space-y-4">
                <h3 className="text-base font-semibold text-slate-900">Growth</h3>
                <p className="text-3xl font-extrabold text-slate-900">$79 <span className="text-xs font-normal text-slate-500">/ agent / mo</span></p>
                <p className="text-xs text-slate-600">For scaling support teams requiring priority AI throughput.</p>
                <ul className="space-y-2 text-xs text-slate-700">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Unlimited AI Draft Responses</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Custom AI Tone & Rules</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Slack & Zapier Webhooks</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Advanced Analytics & CSAT</li>
                </ul>
              </div>
              <Link to="/register"><Button className="w-full">Get Started</Button></Link>
            </div>

            {/* Enterprise */}
            <div className="bg-[#F8FAFC] border border-[#E5E7EB] rounded-2xl p-6 space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <h3 className="text-base font-semibold text-slate-900">Enterprise</h3>
                <p className="text-3xl font-extrabold text-slate-900">Custom</p>
                <p className="text-xs text-slate-600">For large organizations requiring SAML SSO and dedicated support.</p>
                <ul className="space-y-2 text-xs text-slate-700">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> SAML 2.0 & Okta SSO</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Dedicated Account Manager</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Custom Knowledge Base Sync</li>
                </ul>
              </div>
              <Link to="/register"><Button variant="outline" className="w-full">Contact Sales</Button></Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
