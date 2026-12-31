import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import PrepNexLogo from '../components/PrepNexLogo';
import { GoogleLogin } from '@react-oauth/google';
import { Eye, EyeOff, Lock, Mail, Loader2, AlertCircle, ArrowLeft, Check } from 'lucide-react';

const Login = () => {
  const { user, loading, login, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && user) {
      navigate(user.role === 'admin' ? '/admin' : '/dashboard', { replace: true });
    }
  }, [user, loading, navigate]);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [formError, setFormError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!email || !password) {
      setFormError('Please enter both email and password.');
      return;
    }

    setIsLoading(true);
    try {
      const user = await login(email, password);
      navigate(user.role === 'admin' ? '/admin' : '/dashboard');
    } catch (err) {
      setFormError(err.message || 'Invalid credentials. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-transparent text-zinc-100 flex flex-col lg:flex-row">
      {/* Left Minimal Brand Panel */}
      <div className="hidden lg:flex w-[44%] bg-[#0E0F12]/90 border-r border-white/[0.06] flex-col justify-between p-12 relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 80% 55% at 30% 45%, rgba(56, 189, 248, 0.09), rgba(99, 102, 241, 0.045) 50%, transparent 78%)',
          }}
        />
        <div className="flex items-center justify-between relative z-10">
          <Link to="/">
            <PrepNexLogo size="md" />
          </Link>
        </div>

        <div className="max-w-sm space-y-6 relative z-10">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] leading-[1.15] text-zinc-50">
            Focused preparation for{' '}
            <span className="bg-gradient-to-r from-sky-300 to-blue-400 bg-clip-text text-transparent">
              every placement round.
            </span>
          </h2>
          <p className="text-sm text-zinc-400 leading-relaxed">
            One structured workspace for aptitude drills, coding challenges, AI resume
            analysis, and voice-based mock interviews.
          </p>
          <ul className="space-y-2.5 pt-2 text-xs text-zinc-400">
            {[
              '20+ recruiter-specific prep packs',
              'Verified MCQs with instant explanations',
              'Resume-based AI interview questions',
              'Cross-module placement readiness score',
            ].map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <Check className="h-3.5 w-3.5 text-sky-400 shrink-0" strokeWidth={2.25} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-xs text-zinc-600 relative z-10">Practice. Prepare. Perform.</p>
      </div>

      {/* Right Form Panel */}
      <div className="flex-1 flex flex-col items-center justify-center p-5 sm:p-10">
        <div className="w-full max-w-[400px] mb-6 flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-zinc-100 border border-white/[0.08] hover:border-white/[0.16] px-2.5 py-1.5 rounded-md transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>
          <div className="lg:hidden">
            <PrepNexLogo size="sm" />
          </div>
        </div>

        <div className="w-full max-w-[400px] space-y-6 bg-[#111216] p-6 sm:p-7 rounded-xl border border-white/[0.08]">
          <div>
            <h1 className="text-xl font-semibold text-zinc-50 tracking-[-0.02em]">
              Sign in to{' '}
              <span className="bg-gradient-to-r from-sky-300 to-blue-400 bg-clip-text text-transparent">
                PrepNex
              </span>
            </h1>
            <p className="text-xs text-zinc-400 mt-1">
              Enter your credentials to access your workspace.
            </p>
          </div>

          {formError && (
            <div className="flex items-start gap-2 bg-rose-500/10 border border-rose-500/20 text-rose-300 px-3 py-2.5 rounded-lg text-xs">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{formError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-300">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 h-4 w-4 text-zinc-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full pl-9 pr-3 py-2 rounded-lg saas-input text-sm"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-xs font-medium text-zinc-300">Password</label>
                <Link to="/forgot-password" className="text-[11px] text-blue-400 hover:text-blue-300">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 h-4 w-4 text-zinc-500" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-9 py-2 rounded-lg saas-input text-sm"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-zinc-500 hover:text-zinc-300"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center">
              <input
                id="remember"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-3.5 w-3.5 rounded border-white/15 bg-[#09090B] text-blue-600 focus:ring-blue-500/20"
              />
              <label htmlFor="remember" className="ml-2 text-xs text-zinc-400 select-none cursor-pointer">
                Remember me for 30 days
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full saas-btn-primary h-10 text-sm"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Signing in…
                </>
              ) : (
                'Sign in'
              )}
            </button>
          </form>

          <div className="relative flex items-center gap-3">
            <div className="flex-1 h-px bg-white/[0.07]" />
            <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-medium">
              or
            </span>
            <div className="flex-1 h-px bg-white/[0.07]" />
          </div>

          <div className="flex justify-center">
            <GoogleLogin
              onSuccess={async (credentialResponse) => {
                setFormError('');
                setIsLoading(true);
                try {
                  const user = await loginWithGoogle(credentialResponse);
                  navigate(user.role === 'admin' ? '/admin' : '/dashboard');
                } catch (err) {
                  setFormError(err.message || 'Google sign-in failed. Please try again.');
                } finally {
                  setIsLoading(false);
                }
              }}
              onError={() => {
                setFormError('Google sign-in was unsuccessful. Please try again.');
              }}
              theme="outline"
              shape="rectangular"
              size="large"
              width="320"
              text="signin_with"
            />
          </div>

          <div className="bg-[#0C0D10] border border-white/[0.07] rounded-lg p-3 text-[11px] text-zinc-400 space-y-1">
            <p className="font-medium text-zinc-300">Demo accounts</p>
            <p>
              <strong className="text-zinc-200 font-medium">Student:</strong>{' '}
              <code className="font-mono text-zinc-300">student@placement.com</code>
              {' / '}
              <code className="font-mono text-zinc-300">student123</code>
            </p>
            <p>
              <strong className="text-zinc-200 font-medium">Admin:</strong>{' '}
              <code className="font-mono text-zinc-300">admin@placement.com</code>
              {' / '}
              <code className="font-mono text-zinc-300">admin123</code>
            </p>
          </div>

          <p className="text-center text-xs text-zinc-500">
            Don't have an account?{' '}
            <Link to="/register" className="text-blue-400 hover:text-blue-300 font-medium">
              Create account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
