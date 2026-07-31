import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ShieldCheck, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 text-xs border-t border-slate-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-8 mb-8">
        {/* Brand Column */}
        <div className="md:col-span-2 space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#2563EB] flex items-center justify-center text-white">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="font-bold text-lg text-white tracking-tight">
              ResolveDesk<span className="text-[#2563EB]">.ai</span>
            </span>
          </div>
          <p className="text-slate-400 text-xs max-w-sm leading-relaxed">
            The next-generation AI support platform for modern engineering teams, startups, and CX leaders. Turn complex customer tickets into 1-click verified resolutions.
          </p>
          <div className="flex items-center gap-2 text-slate-500 pt-1">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>SOC2 Type II Certified & GDPR Compliant</span>
          </div>
        </div>

        {/* Product Links */}
        <div className="space-y-2">
          <h4 className="text-slate-200 font-semibold uppercase tracking-wider text-[11px]">Product</h4>
          <ul className="space-y-1.5">
            <li><a href="#features" className="hover:text-white transition-colors">AI Draft Generator</a></li>
            <li><a href="#features" className="hover:text-white transition-colors">Smart Ticket Routing</a></li>
            <li><a href="#features" className="hover:text-white transition-colors">SLA Insights</a></li>
            <li><a href="#pricing" className="hover:text-white transition-colors">Pricing Plans</a></li>
            <li><Link to="/app/dashboard" className="hover:text-white transition-colors">Live App Preview</Link></li>
          </ul>
        </div>

        {/* Integrations */}
        <div className="space-y-2">
          <h4 className="text-slate-200 font-semibold uppercase tracking-wider text-[11px]">Integrations</h4>
          <ul className="space-y-1.5">
            <li><span className="text-slate-400">Stripe Billing</span></li>
            <li><span className="text-slate-400">Okta & SAML SSO</span></li>
            <li><span className="text-slate-400">Slack & Zapier</span></li>
            <li><span className="text-slate-400">GitHub Issues</span></li>
            <li><span className="text-slate-400">REST API & Webhooks</span></li>
          </ul>
        </div>

        {/* Support */}
        <div className="space-y-2">
          <h4 className="text-slate-200 font-semibold uppercase tracking-wider text-[11px]">Resources</h4>
          <ul className="space-y-1.5">
            <li><a href="#docs" className="hover:text-white transition-colors">API Documentation</a></li>
            <li><a href="#status" className="hover:text-white transition-colors">System Status (99.99%)</a></li>
            <li><a href="#terms" className="hover:text-white transition-colors">Privacy Policy</a></li>
            <li><a href="#contact" className="hover:text-white transition-colors">Contact Support</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500">
        <p>© {new Date().getFullYear()} ResolveDesk AI, Inc. All rights reserved.</p>
        <p className="flex items-center gap-1">
          Designed with precision for high-performing customer teams.
        </p>
      </div>
    </footer>
  );
};
