import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';
import { Sparkles, Mail, Lock, User as UserIcon, CheckCircle2 } from 'lucide-react';

export const RegisterPage: React.FC = () => {
  const { register } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!fullName.trim() || !email.trim() || !password.trim()) {
    setError("Please fill out all required fields.");
    return;
  }

  if (password !== confirmPassword) {
    setError("Passwords do not match.");
    return;
  }

  if (!agreeTerms) {
    setError("Please agree to the terms of service.");
    return;
  }

  setError("");
  setIsLoading(true);

  try {
    const result = await register(fullName, email, password);

    if (result.success) {
      addToast(
        "success",
        "Account Created!",
        "Welcome to ResolveDesk AI."
      );
      navigate("/app/dashboard", { replace: true });
    } else {
      const message = result.message || "Registration failed.";
      setError(message);
      addToast(
        "error",
        "Registration Failed",
        message
      );
    }
  } catch (err) {
    console.error(err);
    setError("Something went wrong.");
    addToast(
      "error",
      "Registration Failed",
      "Something went wrong."
    );
  } finally {
    setIsLoading(false);
  }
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
        <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Create your support team workspace</h2>
        <p className="text-xs text-slate-500">14-day free trial • No credit card required</p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white border border-[#E5E7EB] py-8 px-6 shadow-md rounded-2xl space-y-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg font-medium">
                {error}
              </div>
            )}

            <Input
              label="Full Name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Alex Rivers"
              leftIcon={<UserIcon className="w-4 h-4" />}
              required
            />

            <Input
              label="Work Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex@company.com"
              leftIcon={<Mail className="w-4 h-4" />}
              required
            />

            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
              leftIcon={<Lock className="w-4 h-4" />}
              required
            />

            <Input
              label="Confirm Password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter password"
              leftIcon={<Lock className="w-4 h-4" />}
              required
            />

            <div className="flex items-start gap-2 text-xs text-slate-600">
              <input
                type="checkbox"
                id="terms"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="mt-0.5 rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]"
              />
              <label htmlFor="terms" className="cursor-pointer">
                I agree to the <a href="#terms" className="text-[#2563EB] underline">Terms of Service</a> and <a href="#privacy" className="text-[#2563EB] underline">Privacy Policy</a>.
              </label>
            </div>

            <Button type="submit" isLoading={isLoading} className="w-full text-sm py-2.5">
              Create Account
            </Button>
          </form>

          <div className="pt-4 border-t border-slate-100 text-center text-xs text-slate-500">
            Already have an account?{' '}
            <Link to="/login" className="text-[#2563EB] font-semibold hover:underline">
              Log in instead
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
