import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import PrepNexLogo from '../components/PrepNexLogo';
import {
  GraduationCap,
  ArrowRight,
  BookOpen,
  Code,
  FileText,
  MessageSquare,
  TrendingUp,
  ShieldCheck,
  Target,
  Zap,
  BarChart3,
  Clock,
  CheckCircle2,
  Brain,
  Users,
  Award,
  Briefcase,
  Star,
  ArrowUpRight,
  Sparkles,
  Mic,
  Bookmark,
  Building2,
  Flame,
  Menu,
  X,
  Database,
  Cpu,
  Layers
} from 'lucide-react';

const Landing = () => {
  const { user } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#070A13] text-slate-100 flex flex-col overflow-hidden">

      {/* ============================================ */}
      {/* NAVBAR                                       */}
      {/* ============================================ */}
      <nav className="w-full py-4 md:py-5 px-5 md:px-8 max-w-7xl mx-auto flex items-center justify-between border-b border-white/5 relative z-20">
        <Link to="/" className="hover:opacity-90 transition-opacity">
          <PrepNexLogo size="lg" />
        </Link>
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/hub"
            className="bg-slate-900/60 hover:bg-indigo-500/15 border border-white/10 hover:border-indigo-500/40 text-slate-200 hover:text-white px-4 py-2 rounded-xl text-xs font-semibold transition-all"
          >
            Course Library
          </Link>
          <a
            href="#features"
            className="bg-slate-900/60 hover:bg-indigo-500/15 border border-white/10 hover:border-indigo-500/40 text-slate-200 hover:text-white px-4 py-2 rounded-xl text-xs font-semibold transition-all"
          >
            Features
          </a>
          <a
            href="#how-it-works"
            className="bg-slate-900/60 hover:bg-indigo-500/15 border border-white/10 hover:border-indigo-500/40 text-slate-200 hover:text-white px-4 py-2 rounded-xl text-xs font-semibold transition-all"
          >
            How It Works
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(prev => !prev)}
          aria-label="Toggle navigation menu"
          className="md:hidden p-2 rounded-xl bg-slate-900/60 border border-white/10 text-slate-200 hover:text-white hover:border-indigo-500/40 transition-all"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-4 right-4 mt-2 bg-[#0B1020]/95 backdrop-blur-xl border border-white/10 rounded-2xl p-3 shadow-2xl flex flex-col gap-2 z-30">
            <Link
              to="/hub"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full bg-slate-900/60 hover:bg-indigo-500/15 border border-white/10 text-slate-200 hover:text-white px-4 py-2.5 rounded-xl text-xs font-semibold transition-all"
            >
              Course Library
            </Link>
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full bg-slate-900/60 hover:bg-indigo-500/15 border border-white/10 text-slate-200 hover:text-white px-4 py-2.5 rounded-xl text-xs font-semibold transition-all"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full bg-slate-900/60 hover:bg-indigo-500/15 border border-white/10 text-slate-200 hover:text-white px-4 py-2.5 rounded-xl text-xs font-semibold transition-all"
            >
              How It Works
            </a>
          </div>
        )}
      </nav>

      {/* ============================================ */}
      {/* HERO SECTION                                 */}
      {/* ============================================ */}
      <div className="font-hero relative w-full max-w-full overflow-x-hidden flex flex-col bg-[#040812]">
        {/* Dual large soft radial spotlights */}
        <div className="pointer-events-none absolute -top-28 -left-24 w-[40rem] h-[40rem] bg-cyan-500/15 rounded-full blur-[120px]" />
        <div className="pointer-events-none absolute top-10 left-[8%] w-[32rem] h-[32rem] bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="pointer-events-none absolute -top-12 -right-24 w-[42rem] h-[42rem] bg-emerald-400/20 rounded-full blur-[120px]" />
        <div className="pointer-events-none absolute top-[28%] right-[4%] w-[30rem] h-[30rem] bg-teal-500/15 rounded-full blur-[120px]" />
        {/* Faint masked grid pattern fading toward edges */}
        <div className="pointer-events-none absolute inset-0 hero-bg-grid opacity-90" />

        <section className="relative max-w-7xl mx-auto px-4 sm:px-5 md:px-8 pt-6 sm:pt-8 md:pt-16 pb-8 sm:pb-10 md:pb-16 flex flex-col lg:flex-row items-center justify-between gap-8 sm:gap-10 lg:gap-16 flex-1 w-full">

          {/* Floating particles (CSS-only decorative dots) */}
          <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
            <div className="absolute top-[15%] left-[10%] w-1.5 h-1.5 bg-blue-400/30 rounded-full animate-pulse-glow" />
            <div className="absolute top-[25%] right-[15%] w-1 h-1 bg-cyan-400/30 rounded-full animate-pulse-glow" style={{ animationDelay: '1s' }} />
            <div className="absolute top-[60%] left-[20%] w-1 h-1 bg-emerald-400/25 rounded-full animate-pulse-glow" style={{ animationDelay: '2s' }} />
            <div className="absolute top-[70%] right-[25%] w-1.5 h-1.5 bg-cyan-400/25 rounded-full animate-pulse-glow" style={{ animationDelay: '0.5s' }} />
            <div className="absolute top-[40%] left-[60%] w-1 h-1 bg-emerald-400/25 rounded-full animate-pulse-glow" style={{ animationDelay: '1.5s' }} />
          </div>

          {/* Left: Text Content */}
          <div className="flex-1 text-center lg:text-left relative z-10">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/70 border border-slate-700/60 text-xs font-medium text-sky-300 backdrop-blur-md mb-4 md:mb-6">
              <Sparkles className="h-3.5 w-3.5 text-sky-300" />
              <span>PrepNex — Practice. Prepare. Perform.</span>
            </div>

            {/* Headline */}
            <h1 className="text-[1.9rem] sm:text-5xl lg:text-6xl font-extrabold leading-[1.12] sm:leading-[1.08] tracking-tight text-white mb-3.5 sm:mb-4 md:mb-6">
              Crack Your Campus{' '}
              <br className="hidden sm:block" />
              Placement with{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500">
                Smart Prep.
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-slate-400 text-sm sm:text-lg mb-5 md:mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              One platform for aptitude, coding challenges, AI-powered doubt solving, voice-based mock interviews, company-specific prep packs, and resume review. Built for ambitious students and freshers across every stream.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 mb-6 md:mb-10">
              <Link
                to={user ? '/dashboard' : '/register'}
                className="bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 font-semibold px-7 py-3.5 rounded-xl text-sm flex items-center gap-2 group w-full sm:w-auto justify-center shadow-[0_0_24px_rgba(52,211,153,0.35)] hover:shadow-[0_0_32px_rgba(52,211,153,0.5)] hover:brightness-105 transition-all"
              >
                {user ? 'Go to Dashboard' : 'Start Preparing Free'}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to={user ? '/dashboard' : '/login'}
                className="bg-slate-900/60 hover:bg-slate-800/60 border border-white/10 px-7 py-3.5 rounded-xl text-sm font-semibold transition-colors w-full sm:w-auto text-center flex items-center justify-center gap-2"
              >
                {user ? 'Open Course Library' : 'Login to Dashboard'}
              </Link>
            </div>

          {/* Trust chips */}
          <div className="flex flex-wrap items-center gap-3 justify-center lg:justify-start">
            {[
              { icon: BookOpen, text: 'Aptitude Practice' },
              { icon: Code, text: 'Coding Sandbox' },
              { icon: FileText, text: 'AI Resume Review' },
              { icon: Sparkles, text: 'AI Doubt Solver' },
              { icon: Mic, text: 'Voice Mock Interview' }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-1.5 bg-slate-900/50 border border-white/5 px-3 py-1.5 rounded-lg text-[11px] text-slate-400 font-medium">
                <item.icon className="h-3.5 w-3.5 text-indigo-400" />
                {item.text}
              </div>
            ))}
          </div>
        </div>

        {/* Right: Mock Platform Dashboard Card */}
        <div className="flex-1 w-full max-w-lg lg:max-w-none animate-float relative z-10">
          {/* Clearly visible ambient radial glows behind the card */}
          <div className="pointer-events-none absolute -top-10 -left-10 w-72 h-72 rounded-full bg-emerald-500/15 blur-3xl -z-10" />
          <div className="pointer-events-none absolute -bottom-10 -right-8 w-80 h-80 rounded-full bg-cyan-500/15 blur-3xl -z-10" />

          <div className="bg-slate-900/55 backdrop-blur-2xl p-5 sm:p-6 rounded-2xl relative overflow-hidden border border-slate-600/40 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)] ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40">
            {/* Subtle top glow edge */}
            <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />
            {/* Window chrome */}
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-5">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-red-500/80 rounded-full" />
                <span className="w-3 h-3 bg-yellow-500/80 rounded-full" />
                <span className="w-3 h-3 bg-green-500/80 rounded-full" />
              </div>
              <span className="text-[10px] text-slate-400 tracking-wider font-bold uppercase">PrepNex Dashboard</span>
            </div>

            {/* Mock dashboard items */}
            <div className="space-y-3">
              {/* Row 1: Stats with exact high-arch glowing SVG wave paths */}
              <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                {/* 85% Aptitude Score — Cyan (#22d3ee) */}
                <div className="relative overflow-hidden rounded-xl bg-slate-900/60 border border-slate-600/40 px-3 pt-7 pb-3 min-h-[104px] flex flex-col items-center justify-end text-center text-[#22d3ee]">
                  <svg
                    viewBox="0 0 120 70"
                    preserveAspectRatio="none"
                    className="absolute inset-0 w-full h-full pointer-events-none z-0"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="spark-cyan-fill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0,50 C15,48 25,18 42,26 C58,34 72,10 90,22 C105,32 112,18 120,14 L120,70 L0,70 Z"
                      fill="url(#spark-cyan-fill)"
                    />
                    <path
                      d="M0,50 C15,48 25,18 42,26 C58,34 72,10 90,22 C105,32 112,18 120,14"
                      fill="none"
                      stroke="#22d3ee"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      style={{ filter: 'drop-shadow(0 0 6px currentColor)' }}
                    />
                  </svg>
                  <div className="relative z-10 flex flex-col items-center justify-center gap-0.5">
                    <p className="text-xl sm:text-2xl font-bold text-white tracking-tight">85%</p>
                    <p className="text-[11px] font-medium text-slate-300/90 leading-tight">Aptitude Score</p>
                  </div>
                </div>

                {/* 12/15 Coding Problems — Emerald (#34d399) */}
                <div className="relative overflow-hidden rounded-xl bg-slate-900/60 border border-slate-600/40 px-3 pt-7 pb-3 min-h-[104px] flex flex-col items-center justify-end text-center text-[#34d399]">
                  <svg
                    viewBox="0 0 120 70"
                    preserveAspectRatio="none"
                    className="absolute inset-0 w-full h-full pointer-events-none z-0"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="spark-emerald-fill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#34d399" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0,48 C18,44 30,22 48,28 C64,34 78,12 96,24 C108,32 114,16 120,10 L120,70 L0,70 Z"
                      fill="url(#spark-emerald-fill)"
                    />
                    <path
                      d="M0,48 C18,44 30,22 48,28 C64,34 78,12 96,24 C108,32 114,16 120,10"
                      fill="none"
                      stroke="#34d399"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      style={{ filter: 'drop-shadow(0 0 6px currentColor)' }}
                    />
                  </svg>
                  <div className="relative z-10 flex flex-col items-center justify-center gap-0.5">
                    <p className="text-xl sm:text-2xl font-bold text-white tracking-tight">12/15</p>
                    <p className="text-[11px] font-medium text-slate-300/90 leading-tight">Coding Problems</p>
                  </div>
                </div>

                {/* 92 Resume Score — Sky Cyan (#38bdf8) */}
                <div className="relative overflow-hidden rounded-xl bg-slate-900/60 border border-slate-600/40 px-3 pt-7 pb-3 min-h-[104px] flex flex-col items-center justify-end text-center text-[#38bdf8]">
                  <svg
                    viewBox="0 0 120 70"
                    preserveAspectRatio="none"
                    className="absolute inset-0 w-full h-full pointer-events-none z-0"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="spark-sky-fill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0,46 C20,40 32,26 52,18 C68,12 80,30 98,20 C110,14 115,12 120,8 L120,70 L0,70 Z"
                      fill="url(#spark-sky-fill)"
                    />
                    <path
                      d="M0,46 C20,40 32,26 52,18 C68,12 80,30 98,20 C110,14 115,12 120,8"
                      fill="none"
                      stroke="#38bdf8"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      style={{ filter: 'drop-shadow(0 0 6px currentColor)' }}
                    />
                  </svg>
                  <div className="relative z-10 flex flex-col items-center justify-center gap-0.5">
                    <p className="text-xl sm:text-2xl font-bold text-white tracking-tight">92</p>
                    <p className="text-[11px] font-medium text-slate-300/90 leading-tight">Resume Score</p>
                  </div>
                </div>
              </div>

              {/* Row 2: Module Cards */}
              <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl px-4 py-3 hover:border-cyan-400/30 transition-colors flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <BookOpen className="h-5 w-5 text-blue-400" />
                  <div className="text-left">
                    <p className="text-xs font-semibold text-slate-100">Quantitative Assessment</p>
                    <p className="text-[10px] text-slate-400">10 Questions &bull; 10 Minutes</p>
                  </div>
                </div>
                <span className="bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-[10px] font-bold px-2.5 py-0.5 rounded-md">Ready</span>
              </div>

              <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl px-4 py-3 hover:border-cyan-400/30 transition-colors flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Code className="h-5 w-5 text-emerald-400" />
                  <div className="text-left">
                    <p className="text-xs font-semibold text-slate-100">Interactive Coding Sandbox</p>
                    <p className="text-[10px] text-slate-400">C++, Java, Python, JavaScript</p>
                  </div>
                </div>
                <span className="bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-[10px] font-bold px-2.5 py-0.5 rounded-md">Active</span>
              </div>

              <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl px-4 py-3 hover:border-cyan-400/30 transition-colors flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-cyan-400" />
                  <div className="text-left">
                    <p className="text-xs font-semibold text-slate-100">AI Resume Analyzer</p>
                    <p className="text-[10px] text-slate-400">Scores, suggestions &amp; missing skills</p>
                  </div>
                </div>
                <span className="bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-[10px] font-bold px-2.5 py-0.5 rounded-md">AI Powered</span>
              </div>

              {/* Row 3: Progress bar */}
              <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl px-4 py-3 hover:border-cyan-400/30 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs font-semibold text-slate-200">Placement Readiness</p>
                  <p className="text-xs font-extrabold text-emerald-400">72%</p>
                </div>
                <div className="w-full bg-slate-800/90 h-2 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-emerald-400 to-cyan-400 h-full rounded-full" style={{ width: '72%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
        </section>

        {/* Infinite Scrolling 2-Row Placement Skills Marquee */}
        <div className="w-full max-w-full border-t border-white/5 bg-[#070B14]/70 py-5 sm:py-6 relative overflow-hidden overflow-x-hidden space-y-3 sm:space-y-3.5">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-28 bg-gradient-to-r from-[#070B14] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-28 bg-gradient-to-l from-[#070B14] to-transparent z-10" />

          {/* Row 1: Right to Left */}
          <div className="marquee-row marquee-mask overflow-x-hidden">
            <div className="marquee-track items-center gap-3 sm:gap-4">
              {[0, 1].map((dup) => (
                <div key={`r1-${dup}`} className="flex items-center gap-3 sm:gap-4 shrink-0 pr-3 sm:pr-4" aria-hidden={dup === 1}>
                  {[
                    { icon: Brain, label: 'Aptitude & Reasoning', accent: 'text-emerald-400' },
                    { icon: Cpu, label: 'DSA & Algorithms', accent: 'text-cyan-400' },
                    { icon: Code, label: 'Coding Sandbox', accent: 'text-emerald-400' },
                    { icon: Database, label: 'SQL & Databases', accent: 'text-cyan-400' },
                    { icon: Sparkles, label: 'AI Doubt Solver', accent: 'text-emerald-400' },
                    { icon: Layers, label: 'System Design', accent: 'text-cyan-400' }
                  ].map((item, idx) => (
                    <div
                      key={`r1-${dup}-${idx}`}
                      className="flex items-center gap-2.5 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-slate-900/65 border border-slate-700/50 text-slate-300 hover:text-white hover:border-cyan-500/40 transition-colors whitespace-nowrap shrink-0"
                    >
                      <item.icon className={`h-4 w-4 ${item.accent} shrink-0`} />
                      <span className="text-sm sm:text-base font-medium tracking-tight">{item.label}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Row 2: Left to Right */}
          <div className="marquee-row marquee-mask overflow-x-hidden">
            <div className="marquee-track-reverse items-center gap-3 sm:gap-4">
              {[0, 1].map((dup) => (
                <div key={`r2-${dup}`} className="flex items-center gap-3 sm:gap-4 shrink-0 pr-3 sm:pr-4" aria-hidden={dup === 1}>
                  {[
                    { icon: Mic, label: 'Voice Mock Interviews', accent: 'text-cyan-400' },
                    { icon: FileText, label: 'AI Resume Analyzer', accent: 'text-emerald-400' },
                    { icon: BookOpen, label: 'Core CS Fundamentals', accent: 'text-cyan-400' },
                    { icon: Users, label: 'HR & Behavioral Prep', accent: 'text-emerald-400' },
                    { icon: MessageSquare, label: 'Technical Interviews', accent: 'text-cyan-400' },
                    { icon: TrendingUp, label: 'Placement Readiness', accent: 'text-emerald-400' }
                  ].map((item, idx) => (
                    <div
                      key={`r2-${dup}-${idx}`}
                      className="flex items-center gap-2.5 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-slate-900/65 border border-slate-700/50 text-slate-300 hover:text-white hover:border-emerald-500/40 transition-colors whitespace-nowrap shrink-0"
                    >
                      <item.icon className={`h-4 w-4 ${item.accent} shrink-0`} />
                      <span className="text-sm sm:text-base font-medium tracking-tight">{item.label}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ============================================ */}
      {/* COMPLETE PREPARATION SUITE / FEATURES        */}
      {/* ============================================ */}
      <section id="features" className="bg-slate-950/40 border-y border-white/5 py-24 px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[10px] font-bold tracking-wider uppercase text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1.5 rounded-full">
              Complete Preparation Suite
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-4 mb-4">
              Everything You Need to{' '}
              <span className="text-gradient">Crack Placements</span>
            </h2>
            <p className="text-slate-400 text-sm max-w-lg mx-auto leading-relaxed">
              From aptitude assessments to AI-powered resume review — one platform covers every stage of your campus placement journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {/* Card 1: Aptitude */}
            <Link to="/aptitude" className="glass-card glass-card-hover p-6 rounded-2xl text-left block group">
              <div className="bg-indigo-500/10 border border-indigo-500/20 w-12 h-12 rounded-xl flex items-center justify-center text-indigo-400 mb-5 group-hover:scale-110 transition-transform">
                <BookOpen className="h-6 w-6" />
              </div>
              <h3 className="font-semibold mb-2 text-white">Aptitude Practice</h3>
              <p className="text-slate-400 text-xs leading-relaxed mb-4">
                Quantitative, logical reasoning, and verbal tests with timer controls, instant scoring, and detailed explanations.
              </p>
              <span className="text-indigo-400 text-xs font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                Start Practice <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>

            {/* Card 2: Coding */}
            <Link to="/coding" className="glass-card glass-card-hover p-6 rounded-2xl text-left block group">
              <div className="bg-purple-500/10 border border-purple-500/20 w-12 h-12 rounded-xl flex items-center justify-center text-purple-400 mb-5 group-hover:scale-110 transition-transform">
                <Code className="h-6 w-6" />
              </div>
              <h3 className="font-semibold mb-2 text-white">Coding Practice</h3>
              <p className="text-slate-400 text-xs leading-relaxed mb-4">
                Curated coding challenges by difficulty. Test your code against input cases using a built-in sandbox editor.
              </p>
              <span className="text-purple-400 text-xs font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                Solve Challenges <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>

            {/* Card 3: Resume */}
            <Link to="/resume" className="glass-card glass-card-hover p-6 rounded-2xl text-left block group">
              <div className="bg-cyan-500/10 border border-cyan-500/20 w-12 h-12 rounded-xl flex items-center justify-center text-cyan-400 mb-5 group-hover:scale-110 transition-transform">
                <FileText className="h-6 w-6" />
              </div>
              <h3 className="font-semibold mb-2 text-white">AI Resume Review</h3>
              <p className="text-slate-400 text-xs leading-relaxed mb-4">
                Upload your resume for real-time AI scoring. Get suggestions, identify missing skills, and read detailed feedback.
              </p>
              <span className="text-cyan-400 text-xs font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                Upload Resume <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>

            {/* Card 4: Interview */}
            <Link to="/interview" className="glass-card glass-card-hover p-6 rounded-2xl text-left block group">
              <div className="bg-pink-500/10 border border-pink-500/20 w-12 h-12 rounded-xl flex items-center justify-center text-pink-400 mb-5 group-hover:scale-110 transition-transform">
                <Mic className="h-6 w-6" />
              </div>
              <h3 className="font-semibold mb-2 text-white">Interview Prep</h3>
              <p className="text-slate-400 text-xs leading-relaxed mb-4">
                Practice with Voice Mic (Speak Answer) and AI STAR Evaluation scoring grammar, clarity, confidence, and technical accuracy.
              </p>
              <span className="text-pink-400 text-xs font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                Prepare Now <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>

            {/* Card 5: Daily Streak & Readiness */}
            <Link to="/dashboard" className="glass-card glass-card-hover p-6 rounded-2xl text-left block group">
              <div className="bg-emerald-500/10 border border-emerald-500/20 w-12 h-12 rounded-xl flex items-center justify-center text-emerald-400 mb-5 group-hover:scale-110 transition-transform">
                <Flame className="h-6 w-6" />
              </div>
              <h3 className="font-semibold mb-2 text-white">Daily Streak &amp; Readiness</h3>
              <p className="text-slate-400 text-xs leading-relaxed mb-4">
                Live progress tracking on your Student Dashboard with consecutive daily streaks and an overall Placement Readiness Score.
              </p>
              <span className="text-emerald-400 text-xs font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                View Dashboard <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>

          {/* Secondary feature cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <Link to="/dashboard" className="glass-card glass-card-hover p-5 rounded-2xl flex items-center gap-4 border border-white/5">
              <div className="bg-indigo-500/10 w-10 h-10 rounded-xl flex items-center justify-center text-indigo-400 shrink-0">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">AI Doubt Solver</h4>
                <p className="text-[11px] text-slate-400">24/7 floating Gemini-powered placement mentor</p>
              </div>
            </Link>
            <Link to="/hub/companies" className="glass-card glass-card-hover p-5 rounded-2xl flex items-center gap-4 border border-white/5">
              <div className="bg-orange-500/10 w-10 h-10 rounded-xl flex items-center justify-center text-orange-400 shrink-0">
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">Company-Specific Prep Packs</h4>
                <p className="text-[11px] text-slate-400">TCS NQT, Infosys, Wipro, Accenture &amp; Cognizant</p>
              </div>
            </Link>
            <Link to="/saved" className="glass-card glass-card-hover p-5 rounded-2xl flex items-center gap-4 border border-white/5">
              <div className="bg-amber-500/10 w-10 h-10 rounded-xl flex items-center justify-center text-amber-400 shrink-0">
                <Bookmark className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">Saved Questions &amp; Bookmarks</h4>
                <p className="text-[11px] text-slate-400">Weak-area revision synced to your account</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* STATS / TRUST SECTION                        */}
      {/* ============================================ */}
      <section className="py-20 px-8 relative">
        <div className="absolute inset-0 grid-pattern pointer-events-none opacity-30" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">
              Built for <span className="text-gradient">Campus Placements</span>
            </h2>
            <p className="text-slate-400 text-sm max-w-md mx-auto">
              Every feature is designed to help you prepare smarter and land your dream offer.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { value: '5+', label: 'Company Packs', color: 'text-indigo-400' },
              { value: '24/7', label: 'AI Doubt Solver', color: 'text-purple-400' },
              { value: 'Voice', label: 'Interview Prep', color: 'text-cyan-400' },
              { value: 'AI', label: 'Resume Analysis', color: 'text-emerald-400' },
              { value: '18', label: 'Course Libraries', color: 'text-pink-400' },
              { value: 'Live', label: 'Streak Tracking', color: 'text-yellow-400' }
            ].map((stat, i) => (
              <div key={i} className="glass-card p-5 rounded-2xl text-center border border-white/5">
                <p className={`text-2xl font-extrabold ${stat.color}`}>{stat.value}</p>
                <p className="text-[10px] text-slate-400 uppercase tracking-wider font-bold mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* HOW IT WORKS SECTION                         */}
      {/* ============================================ */}
      <section id="how-it-works" className="bg-slate-950/40 border-y border-white/5 py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[10px] font-bold tracking-wider uppercase text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-3 py-1.5 rounded-full">
              Simple Workflow
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-4 mb-4">
              How <span className="text-gradient">PrepNex</span> Works
            </h2>
            <p className="text-slate-400 text-sm max-w-md mx-auto">
              Get started in minutes. Follow a structured path from preparation to placement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {/* Connecting line (desktop only) */}
            <div className="hidden lg:block absolute top-12 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-indigo-500/30 via-purple-500/30 to-cyan-500/30" />

            {[
              { step: '01', icon: Users, title: 'Create Account', desc: 'Sign up in seconds. Set up your profile with academic details, skills, and goals.', color: 'indigo' },
              { step: '02', icon: Target, title: 'Choose Module', desc: 'Pick aptitude, coding, company prep packs, resume review, or voice mock interviews.', color: 'purple' },
              { step: '03', icon: Zap, title: 'Practice & Bookmark', desc: 'Use the 24/7 AI Doubt Solver, generate fresh questions, and save weak areas for revision.', color: 'cyan' },
              { step: '04', icon: Award, title: 'Track Streak & Get Hired', desc: 'Monitor your daily streak and Placement Readiness % to walk into interviews confident.', color: 'emerald' }
            ].map((item, i) => (
              <div key={i} className="relative text-center group">
                {/* Step number bubble */}
                <div className={`w-24 h-24 mx-auto rounded-2xl bg-${item.color}-500/10 border border-${item.color}-500/20 flex items-center justify-center mb-5 relative z-10 group-hover:scale-110 transition-transform duration-300`}>
                  <item.icon className={`h-8 w-8 text-${item.color}-400`} />
                </div>
                <span className={`text-[10px] font-bold text-${item.color}-400 bg-${item.color}-500/10 border border-${item.color}-500/20 px-2.5 py-0.5 rounded-full`}>
                  Step {item.step}
                </span>
                <h3 className="font-semibold text-white mt-3 mb-2">{item.title}</h3>
                <p className="text-slate-400 text-xs leading-relaxed max-w-[220px] mx-auto">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* WHY CHOOSE SECTION                           */}
      {/* ============================================ */}
      <section className="py-24 px-8 relative">
        <div className="absolute inset-0 grid-pattern pointer-events-none opacity-30" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <span className="text-[10px] font-bold tracking-wider uppercase text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-full">
              Why PrepNex
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-4 mb-4">
              Why Students <span className="text-gradient">Choose PrepNex</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: ShieldCheck,
                title: 'One Platform for Everything',
                desc: 'Aptitude, coding, company packs, resume review, voice interviews, and AI Doubt Solver in one workspace.',
                color: 'indigo'
              },
              {
                icon: Briefcase,
                title: 'Company-Specific Prep Packs',
                desc: 'Curated drives for TCS NQT, Infosys, Wipro, Accenture & Cognizant with fresh AI-generated questions.',
                color: 'purple'
              },
              {
                icon: BarChart3,
                title: 'Daily Streak & Readiness Score',
                desc: 'Track consecutive daily streaks, scores, and overall readiness on a clean, distraction-free dashboard.',
                color: 'cyan'
              },
              {
                icon: Brain,
                title: 'AI Doubt Solver & Resume Review',
                desc: 'Get 24/7 Gemini-powered doubt help, instant resume ATS scoring, and voice-based interview evaluation.',
                color: 'emerald'
              },
              {
                icon: Bookmark,
                title: 'Saved Questions & Revision',
                desc: 'Bookmark tricky MCQs, coding problems, and interview questions for quick weak-area revision anytime.',
                color: 'yellow'
              },
              {
                icon: Star,
                title: 'Distraction-Free Preparation',
                desc: 'Clean, focused dark workspace built for BCA, B.Tech & MCA students — no noise, just results.',
                color: 'pink'
              }
            ].map((item, i) => (
              <div key={i} className="glass-card p-6 rounded-2xl border border-white/5 glass-card-hover">
                <div className={`bg-${item.color}-500/10 border border-${item.color}-500/20 w-11 h-11 rounded-xl flex items-center justify-center text-${item.color}-400 mb-4`}>
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-slate-400 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* FINAL CTA SECTION                           */}
      {/* ============================================ */}
      <section className="py-20 px-8 bg-slate-950/40 border-y border-white/5 relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[40rem] h-[20rem] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Ready to <span className="text-gradient">Crack Your Placement?</span>
          </h2>
          <p className="text-slate-400 text-sm mb-8 max-w-md mx-auto">
            Join PrepNex and start your campus placement preparation today. Practice. Prepare. Perform.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to={user ? '/dashboard' : '/register'}
              className="btn-gradient px-8 py-3.5 rounded-xl text-sm font-semibold flex items-center gap-2 group"
            >
              {user ? 'Go to Dashboard' : 'Create Free Account'}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to={user ? '/hub' : '/login'}
              className="bg-slate-900/60 hover:bg-slate-800/60 border border-white/10 px-8 py-3.5 rounded-xl text-sm font-semibold transition-colors"
            >
              {user ? 'Course Library' : 'Login to Dashboard'}
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* FOOTER                                       */}
      {/* ============================================ */}
      <footer className="w-full py-10 px-8 border-t border-white/5 bg-[#05070D]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Brand column */}
            <div className="md:col-span-1">
              <div className="mb-3">
                <PrepNexLogo size="md" />
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Your all-in-one campus placement preparation platform. Prepare smarter, perform better.
              </p>
            </div>

            {/* Platform links */}
            <div>
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">Platform</h4>
              <ul className="space-y-2">
                <li><Link to="/aptitude" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">Aptitude Tests</Link></li>
                <li><Link to="/coding" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">Coding Practice</Link></li>
                <li><Link to="/resume" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">Resume Analyzer</Link></li>
                <li><Link to="/interview" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">Interview Prep</Link></li>
                <li><Link to="/hub/companies" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">Company Packs</Link></li>
                <li><Link to="/saved" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">Saved Questions</Link></li>
              </ul>
            </div>

            {/* Account links */}
            <div>
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">Account</h4>
              <ul className="space-y-2">
                <li><Link to="/login" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">Login</Link></li>
                <li><Link to="/register" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">Register</Link></li>
                <li><Link to="/dashboard" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">Dashboard</Link></li>
                <li><Link to="/profile" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">Profile</Link></li>
              </ul>
            </div>

            {/* Info links */}
            <div>
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">Info</h4>
              <ul className="space-y-2">
                <li><a href="#features" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">Features</a></li>
                <li><a href="#how-it-works" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">How It Works</a></li>
                <li><a href="#" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">Terms of Use</a></li>
                <li><a href="#" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
            <p>&copy; 2026 PrepNex. Built for Major BCA Capstone Project.</p>
            <div className="flex gap-5">
              <a href="#" className="hover:text-slate-300 transition-colors">Terms</a>
              <a href="#" className="hover:text-slate-300 transition-colors">Privacy</a>
              <a href="#" className="hover:text-slate-300 transition-colors">GitHub</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
