import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';
import { Sparkles, Mail, Lock, Eye, EyeOff, CheckCircle2 } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState('alex.rivers@resolvedesk.ai');
  const [password, setPassword] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!email.trim() || !password.trim()) {
    setError("Please provide email and password.");
    return;
  }

  setError("");
  setIsLoading(true);

  try {
    const result = await login(email, password);

    if (result.success) {
      addToast("success", "Welcome Back!", `Logged in as ${email}`);
      navigate("/app/dashboard", { replace: true });
    } else {
      const message = result.message || "Invalid credentials. Please try again.";
      setError(message);
      addToast("error", "Login Failed", message);
    }
  } catch (err) {
    console.error(err);
    setError("Something went wrong. Please try again.");
    addToast("error", "Login Failed", "Something went wrong.");
  } finally {
    setIsLoading(false);
  }
};

  const fillDemoAgent = () => {
    setEmail('alex.rivers@resolvedesk.ai');
    setPassword('demoagent123');
    setError('');
  };

  const fillDemoAdmin = () => {
    setEmail('sarah.jenkins@resolvedesk.ai');
    setPassword('demoadmin123');
    setError('');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-3">
        <Link to="/" className="inline-flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-[#2563EB] flex items-center justify-center text-white shadow-xs">
            <Sparkles className="w-5 h-5" />
          </div>
          <span className="font-bold text-2xl text-slate-900 tracking-tight">
            ResolveDesk<span className="text-[#2563EB]">.ai</span>
          </span>
        </Link>
        <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Sign in to your account</h2>
        <p className="text-xs text-slate-500">Access your AI support ticket management dashboard</p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white border border-[#E5E7EB] py-8 px-6 shadow-md rounded-2xl space-y-6">
          {/* Quick Fill Credentials Banner */}
          <div className="bg-blue-50/70 border border-blue-200/80 rounded-xl p-3.5 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-900">
              <CheckCircle2 className="w-4 h-4 text-[#2563EB]" />
              <span>Quick Demo Access</span>
            </div>
            <p className="text-[11px] text-blue-700 leading-snug">
              Click below to pre-fill test agent credentials:
            </p>
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={fillDemoAgent}
                className="flex-1 py-1 px-2.5 text-[11px] font-medium bg-white text-blue-800 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors cursor-pointer"
              >
                Senior Agent
              </button>
              <button
                type="button"
                onClick={fillDemoAdmin}
                className="flex-1 py-1 px-2.5 text-[11px] font-medium bg-white text-blue-800 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors cursor-pointer"
              >
                Support Lead
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg font-medium">
                {error}
              </div>
            )}

            <Input
              label="Work Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              leftIcon={<Mail className="w-4 h-4" />}
              required
            />

            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              leftIcon={<Lock className="w-4 h-4" />}
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-slate-400 hover:text-slate-600 focus:outline-none"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              }
              required
            />

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]"
                />
                <span>Remember me for 30 days</span>
              </label>
              <a href="#forgot" className="text-[#2563EB] hover:underline font-medium">
                Forgot password?
              </a>
            </div>

            <Button type="submit" isLoading={isLoading} className="w-full text-sm py-2.5">
              Sign In
            </Button>
          </form>

          <div className="pt-4 border-t border-slate-100 text-center text-xs text-slate-500">
            Don't have an account yet?{' '}
            <Link to="/register" className="text-[#2563EB] font-semibold hover:underline">
              Create a free account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
