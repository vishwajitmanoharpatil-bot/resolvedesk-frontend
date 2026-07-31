import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';
import { Select } from '../components/common/Select';
import { Avatar } from '../components/common/Avatar';
import { Sparkles, User as UserIcon, Shield, Bell, Lock, Camera, CheckCircle2 } from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const { user, updateUser, updateAiSettings, updateNotificationPreferences } = useAuth();
  const { addToast } = useToast();

  const [name, setName] = useState(user?.name || '');
  const [jobTitle, setJobTitle] = useState(user?.jobTitle || '');
  const [email, setEmail] = useState(user?.email || '');
  const [timezone, setTimezone] = useState(user?.timezone || 'UTC-05:00 (Eastern Time)');
  const [organization, setOrganization] = useState(user?.organization || 'Acme SaaS Corp');

  // Security password state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // AI settings
  const [autoDraftEnabled, setAutoDraftEnabled] = useState(user?.aiSettings?.autoDraftEnabled ?? true);
  const [defaultTone, setDefaultTone] = useState<any>(user?.aiSettings?.defaultTone ?? 'Professional');
  const [autoEscalateUrgent, setAutoEscalateUrgent] = useState(user?.aiSettings?.autoEscalateUrgent ?? true);

  // Notification settings
  const [emailOnHighPriority, setEmailOnHighPriority] = useState(user?.notificationPreferences?.emailOnHighPriority ?? true);
  const [desktopNotifications, setDesktopNotifications] = useState(user?.notificationPreferences?.desktopNotifications ?? true);
  const [slaBreachAlerts, setSlaBreachAlerts] = useState(user?.notificationPreferences?.slaBreachAlerts ?? true);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({ name, jobTitle, email, timezone, organization });
    addToast('success', 'Profile Updated', 'Your profile details were saved.');
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword) {
      addToast('error', 'Error', 'Please enter your current password.');
      return;
    }
    if (newPassword !== confirmPassword) {
      addToast('error', 'Error', 'New passwords do not match.');
      return;
    }
    addToast('success', 'Password Changed', 'Your account password has been updated.');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  const handleSaveAiSettings = () => {
    updateAiSettings({
      autoDraftEnabled,
      defaultTone,
      autoEscalateUrgent,
    });
    addToast('success', 'AI Preferences Saved', 'Support engine settings updated.');
  };

  const handleSaveNotificationPreferences = () => {
    updateNotificationPreferences({
      emailOnHighPriority,
      desktopNotifications,
      slaBreachAlerts,
    });
    addToast('success', 'Notifications Saved', 'Alert preferences updated.');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Page Title */}
      <div>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">Profile & Account Settings</h2>
        <p className="text-xs text-slate-500 mt-1">
          Manage your support agent profile, AI engine preferences, and security settings.
        </p>
      </div>

      {/* Profile Overview Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UserIcon className="w-4 h-4 text-[#2563EB]" />
            <span>Agent Information</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSaveProfile} className="space-y-6">
            <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
              <div className="relative">
                <Avatar name={name || 'Agent'} src={user?.avatar} size="xl" />
                <button
                  type="button"
                  className="absolute bottom-0 right-0 p-1.5 bg-[#2563EB] text-white rounded-full border-2 border-white shadow-xs hover:bg-[#1D4ED8] transition-colors cursor-pointer"
                  title="Upload avatar"
                >
                  <Camera className="w-3.5 h-3.5" />
                </button>
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">{name}</h3>
                <p className="text-xs text-slate-500">{user?.role} • {organization}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <Input
                label="Job Title"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
              />
              <Input
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Select
                label="Timezone"
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
                options={[
                  { value: 'UTC-05:00 (Eastern Time)', label: 'UTC-05:00 (Eastern Time)' },
                  { value: 'UTC-08:00 (Pacific Time)', label: 'UTC-08:00 (Pacific Time)' },
                  { value: 'UTC+00:00 (London, GMT)', label: 'UTC+00:00 (London, GMT)' },
                  { value: 'UTC+01:00 (Berlin, CET)', label: 'UTC+01:00 (Berlin, CET)' },
                ]}
              />
            </div>

            <div className="flex justify-end">
              <Button type="submit">Save Profile Changes</Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* AI Assistant Configuration Card */}
      <Card className="border-purple-200 bg-purple-50/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-purple-900">
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span>AI Response Engine Rules</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-3.5 bg-white border border-purple-200 rounded-xl">
            <div>
              <p className="text-xs font-semibold text-slate-900">Automatic Response Drafting</p>
              <p className="text-[11px] text-slate-500">Automatically synthesize verified drafts as soon as a ticket arrives.</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={autoDraftEnabled}
                onChange={(e) => setAutoDraftEnabled(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-purple-600" />
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Default Response Tone"
              value={defaultTone}
              onChange={(e) => setDefaultTone(e.target.value)}
              options={[
                { value: 'Professional', label: 'Professional' },
                { value: 'Empathetic', label: 'Empathetic' },
                { value: 'Concise', label: 'Concise' },
                { value: 'Technical', label: 'Technical' },
                { value: 'Apologetic', label: 'Apologetic' },
              ]}
            />

            <div className="flex items-center justify-between p-3.5 bg-white border border-slate-200 rounded-xl">
              <div>
                <p className="text-xs font-semibold text-slate-900">Auto-Escalate Urgent SLA</p>
                <p className="text-[11px] text-slate-500">Flag high severity tickets instantly.</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoEscalateUrgent}
                  onChange={(e) => setAutoEscalateUrgent(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-purple-600" />
              </label>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <Button onClick={handleSaveAiSettings}>Save AI Engine Settings</Button>
          </div>
        </CardContent>
      </Card>

      {/* Security & Password Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-slate-600" />
            <span>Security & Password</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleChangePassword} className="space-y-4">
            <Input
              label="Current Password"
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="••••••••••••"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="New Password"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="New password"
              />
              <Input
                label="Confirm New Password"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
              />
            </div>
            <div className="flex justify-end">
              <Button type="submit" variant="outline">Update Password</Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Notification Preferences */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-slate-600" />
            <span>Notification Preferences</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded-xl">
            <div>
              <p className="text-xs font-semibold text-slate-900">High Priority Email Alerts</p>
              <p className="text-[11px] text-slate-500">Send an instant email when an Urgent or High priority ticket is logged.</p>
            </div>
            <input
              type="checkbox"
              checked={emailOnHighPriority}
              onChange={(e) => setEmailOnHighPriority(e.target.checked)}
              className="rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]"
            />
          </div>

          <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded-xl">
            <div>
              <p className="text-xs font-semibold text-slate-900">Desktop Browser Notifications</p>
              <p className="text-[11px] text-slate-500">Show push popup whenever an AI draft response is ready.</p>
            </div>
            <input
              type="checkbox"
              checked={desktopNotifications}
              onChange={(e) => setDesktopNotifications(e.target.checked)}
              className="rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]"
            />
          </div>

          <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded-xl">
            <div>
              <p className="text-xs font-semibold text-slate-900">SLA Breach Warning Alerts</p>
              <p className="text-[11px] text-slate-500">Alert 30 minutes before a ticket SLA deadline expires.</p>
            </div>
            <input
              type="checkbox"
              checked={slaBreachAlerts}
              onChange={(e) => setSlaBreachAlerts(e.target.checked)}
              className="rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]"
            />
          </div>

          <div className="flex justify-end pt-2">
            <Button onClick={handleSaveNotificationPreferences}>Save Notifications</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
