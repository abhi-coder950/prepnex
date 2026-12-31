import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import PrepNexLogo, { PrepNexMark } from '../components/PrepNexLogo';
import {
  ArrowRight, Menu, X, BookOpen, Code2, FileText, Mic,
  Building2, Bookmark, MessageSquare, Check, Terminal,
  Flame, BarChart3, ChevronRight, Layers, ShieldCheck,
  Calculator, Binary, Database, Cpu, Network, Users
} from 'lucide-react';

const MARQUEE_ROW_1 = [
  { label: 'Quantitative Aptitude', icon: Calculator },
  { label: 'Data Structures & Algorithms', icon: Binary },
  { label: 'Live Coding Arena', icon: Terminal },
  { label: 'SQL & Databases', icon: Database },
  { label: 'AI Resume Review', icon: FileText },
  { label: 'Voice Mock Interviews', icon: Mic },
];

const MARQUEE_ROW_2 = [
  { label: 'Operating Systems', icon: Cpu },
  { label: 'Computer Networks', icon: Network },
  { label: 'Company Prep Packs', icon: Building2 },
  { label: 'System Design Basics', icon: Layers },
  { label: 'HR Behavioral Prep', icon: Users },
  { label: 'AI Doubt Solver', icon: MessageSquare },
];

const FEATURES = [
  {
    icon: BookOpen,
    title: 'Aptitude & Reasoning',
    description:
      'Topic-wise quantitative, logical, and verbal drills with timed mock tests and step-by-step explanations.',
    meta: 'Timed assessments',
  },
  {
    icon: Code2,
    title: 'Coding & DSA Arena',
    description:
      'Solve curated programming problems with structured hints, edge-case coverage, and difficulty filtering.',
    meta: 'Multi-language prep',
  },
  {
    icon: FileText,
    title: 'AI Resume Analyzer',
    description:
      'Upload your PDF resume for structured ATS scoring, skill gap analysis, and actionable bullet rewrites.',
    meta: 'PDF parsing',
  },
  {
    icon: Mic,
    title: 'Voice Mock Interviews',
    description:
      'Speak your answers directly in the browser and receive STAR evaluation across grammar, clarity, and accuracy.',
    meta: 'Resume-based Qs',
  },
  {
    icon: Building2,
    title: 'Company Prep Packs',
    description:
      'Targeted packs for 20+ recruiters including TCS, Infosys, Wipro, Accenture, and dynamic AI generation for any company.',
    meta: '20+ recruiters',
  },
  {
    icon: MessageSquare,
    title: 'AI Doubt Solver',
    description:
      'An always-available placement mentor accessible from any workspace page for code, math, and interview doubts.',
    meta: 'Context-aware',
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Select your track',
    description:
      'Pick your degree, semester, or target recruiter. PrepNex organizes subjects, mock tests, and coding problems automatically.',
  },
  {
    step: '02',
    title: 'Practice deliberately',
    description:
      'Work through aptitude sets, coding challenges, and voice-based mock interviews. Bookmark weak areas to revisit anytime.',
  },
  {
    step: '03',
    title: 'Track readiness',
    description:
      'Monitor your daily streak, score trends, and resume ATS score from a single unified dashboard before placement season.',
  },
];

const Landing = () => {
  const { user } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const primaryHref = user ? '/dashboard' : '/register';
  const secondaryHref = user ? '/hub' : '/login';

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100 overflow-x-hidden">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 h-14 bg-[#09090B]/85 backdrop-blur-md border-b border-white/[0.06]">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
          <Link to="/" className="shrink-0">
            <PrepNexLogo size="sm" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-0.5 p-1 rounded-full bg-white/[0.04] border border-white/[0.1] backdrop-blur-md">
            <Link
              to="/hub"
              className="px-3.5 py-1 rounded-full text-[13px] font-medium text-zinc-300 hover:text-zinc-50 hover:bg-white/[0.08] transition-colors"
            >
              Course Library
            </Link>
            <a
              href="#features"
              className="px-3.5 py-1 rounded-full text-[13px] font-medium text-zinc-300 hover:text-zinc-50 hover:bg-white/[0.08] transition-colors"
            >
              Features
            </a>
            <a
              href="#workflow"
              className="px-3.5 py-1 rounded-full text-[13px] font-medium text-zinc-300 hover:text-zinc-50 hover:bg-white/[0.08] transition-colors"
            >
              How it works
            </a>
          </nav>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            className="md:hidden p-1.5 rounded-md border border-white/[0.08] text-zinc-300 hover:text-zinc-50 hover:bg-white/[0.04]"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0E0F12] border-b border-white/[0.08] px-4 py-3 space-y-1">
            <Link
              to="/hub"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-sm font-medium text-zinc-300 hover:bg-white/[0.05] hover:text-zinc-50"
            >
              Course Library
            </Link>
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-sm font-medium text-zinc-300 hover:bg-white/[0.05] hover:text-zinc-50"
            >
              Features
            </a>
            <a
              href="#workflow"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-sm font-medium text-zinc-300 hover:bg-white/[0.05] hover:text-zinc-50"
            >
              How it works
            </a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative border-b border-white/[0.06]">
        {/* Very faint architectural grid */}
        <div className="absolute inset-0 grid-pattern opacity-70 pointer-events-none" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 60% 42% at 50% 6%, rgba(56, 189, 248, 0.11), rgba(99, 102, 241, 0.06) 45%, transparent 72%), radial-gradient(ellipse 55% 38% at 50% 68%, rgba(59, 130, 246, 0.09), rgba(16, 185, 129, 0.04) 55%, transparent 78%)',
          }}
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-16 sm:pt-24 pb-16 sm:pb-24">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center px-3.5 py-1.5 mb-6 rounded-full border border-white/[0.09] bg-white/[0.03] text-xs font-medium text-slate-300">
              Placement Preparation OS
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-semibold tracking-[-0.04em] leading-[1.06] text-zinc-50">
              The focused workspace for{' '}
              <span className="bg-gradient-to-r from-sky-300 to-blue-400 bg-clip-text text-transparent">
                campus placements.
              </span>
            </h1>

            <p className="mt-5 text-[15px] sm:text-base text-zinc-400 leading-relaxed max-w-xl mx-auto">
              Practice aptitude, solve coding challenges, review your resume with AI,
              and run voice mock interviews — built for ambitious students and freshers
              across every stream.
            </p>

            {/* Primary Hero CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to={primaryHref}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-10 px-5 rounded-lg bg-zinc-50 hover:bg-zinc-200 text-zinc-950 text-sm font-medium transition-colors"
              >
                {user ? 'Go to Dashboard' : 'Start Preparing Free'}
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </Link>
              <Link
                to={secondaryHref}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-10 px-5 rounded-lg bg-[#111216] hover:bg-[#17191F] text-zinc-200 text-sm font-medium border border-white/[0.1] hover:border-white/[0.18] transition-colors"
              >
                {user ? 'Open Course Library' : 'Login to Dashboard'}
              </Link>
            </div>

            {/* Subtle feature index */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-zinc-500">
              {[
                'Aptitude & Mock Tests',
                'Coding Sandbox',
                'AI Resume Review',
                'Voice Mock Interview',
                'AI Doubt Solver',
              ].map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <Check className="h-3 w-3 text-emerald-400/90" strokeWidth={2.25} />
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Realistic Product Workspace Preview */}
          <div className="mt-14 sm:mt-16 max-w-5xl mx-auto">
            <div className="rounded-xl border border-white/[0.1] bg-[#0E0F12] overflow-hidden shadow-[0_24px_80px_-20px_rgba(0,0,0,0.85)]">
              {/* Window chrome */}
              <div className="h-10 px-4 bg-[#111216] border-b border-white/[0.06] flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                </div>
                <span className="text-[11px] font-mono text-zinc-500">
                  prepnex.app/dashboard
                </span>
                <span className="w-10" />
              </div>

              {/* Inner workspace mock */}
              <div className="grid grid-cols-1 md:grid-cols-12 min-h-[340px]">
                {/* Mini sidebar */}
                <div className="hidden md:flex md:col-span-3 flex-col justify-between p-4 border-r border-white/[0.06] bg-[#0C0D10]">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 px-2">
                      <PrepNexMark className="w-5 h-5 rounded-[5px]" svgClassName="w-3.5 h-3.5" />
                      <span className="text-xs font-semibold text-zinc-100 tracking-[-0.02em]">PrepNex</span>
                    </div>
                    <div className="space-y-0.5 text-xs">
                      {[
                        { label: 'Dashboard', active: true },
                        { label: 'Course Library' },
                        { label: 'Company Packs' },
                        { label: 'Aptitude' },
                        { label: 'Coding Arena' },
                        { label: 'Resume Review' },
                        { label: 'Interview Prep' },
                      ].map((row) => (
                        <div
                          key={row.label}
                          className={`px-2.5 py-1.5 rounded-md flex items-center justify-between ${
                            row.active
                              ? 'bg-white/[0.08] text-zinc-50 font-medium'
                              : 'text-zinc-500'
                          }`}
                        >
                          <span>{row.label}</span>
                          {row.active && (
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="px-2 pt-3 border-t border-white/[0.06] flex items-center gap-2 text-[11px] text-zinc-500">
                    <Flame className="h-3.5 w-3.5 text-amber-400" />
                    <span>7-day streak</span>
                  </div>
                </div>

                {/* Main preview canvas */}
                <div className="md:col-span-9 p-5 sm:p-6 bg-[#09090B] space-y-5">
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/[0.06]">
                    <div>
                      <p className="text-sm font-semibold text-zinc-100">
                        Placement Readiness
                      </p>
                      <p className="text-xs text-zinc-500 mt-0.5">
                        Synced across Aptitude, Coding, and Resume Review
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md border border-emerald-500/25 bg-emerald-500/10 text-[11px] font-medium text-emerald-400 tabular-nums">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      78% ready
                    </span>
                  </div>

                  {/* KPI row */}
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: 'Aptitude Avg', value: '85%', meta: '+4% this week' },
                      { label: 'Problems Solved', value: '42', meta: '12 Hard · 18 Med' },
                      { label: 'Resume ATS', value: '91', meta: 'Strong match' },
                    ].map((stat) => (
                      <div
                        key={stat.label}
                        className="p-3.5 rounded-lg border border-white/[0.07] bg-[#111216]"
                      >
                        <p className="text-[11px] text-zinc-500 truncate">{stat.label}</p>
                        <p className="text-lg sm:text-xl font-semibold text-zinc-50 tabular-nums mt-1">
                          {stat.value}
                        </p>
                        <p className="text-[10px] text-zinc-500 mt-1 truncate hidden sm:block">
                          {stat.meta}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Activity rows */}
                  <div className="rounded-lg border border-white/[0.07] bg-[#111216] divide-y divide-white/[0.05]">
                    {[
                      {
                        icon: Terminal,
                        name: 'Two Sum & Hash Maps',
                        tag: 'Coding · Medium',
                        status: 'Solved',
                        tone: 'text-emerald-400',
                      },
                      {
                        icon: FileText,
                        name: 'Software_Engineer_Resume.pdf',
                        tag: 'AI Resume Review',
                        status: '91 / 100',
                        tone: 'text-blue-400',
                      },
                      {
                        icon: Mic,
                        name: 'TCS NQT Technical Mock',
                        tag: 'Voice Interview',
                        status: 'Evaluated',
                        tone: 'text-zinc-300',
                      },
                    ].map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.name}
                          className="px-3.5 py-2.5 flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <Icon className="h-3.5 w-3.5 text-zinc-500 shrink-0" />
                            <div className="min-w-0">
                              <p className="text-xs font-medium text-zinc-200 truncate">
                                {item.name}
                              </p>
                              <p className="text-[10px] text-zinc-500">{item.tag}</p>
                            </div>
                          </div>
                          <span className={`text-[11px] font-medium shrink-0 tabular-nums ${item.tone}`}>
                            {item.status}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Polished 2-Row Infinite Icon Marquee */}
      <div className="border-b border-white/[0.06] bg-[#0B0C0F] py-6 overflow-x-hidden marquee-container">
        <div className="marquee-mask overflow-hidden space-y-3">
          {/* Row 1 — scrolls left */}
          <div className="marquee-track items-center gap-3 pr-3">
            {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={`r1-${item.label}-${idx}`}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#111216] border border-white/[0.08] hover:border-blue-500/25 hover:bg-[#14171E] text-xs sm:text-[13px] font-medium text-zinc-300 hover:text-zinc-100 whitespace-nowrap transition-colors duration-150 shrink-0"
                >
                  <Icon className="h-3.5 w-3.5 text-blue-400/80 shrink-0" strokeWidth={1.75} />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>

          {/* Row 2 — scrolls right */}
          <div className="marquee-track-reverse items-center gap-3 pr-3">
            {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={`r2-${item.label}-${idx}`}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#111216] border border-white/[0.08] hover:border-blue-500/25 hover:bg-[#14171E] text-xs sm:text-[13px] font-medium text-zinc-300 hover:text-zinc-100 whitespace-nowrap transition-colors duration-150 shrink-0"
                >
                  <Icon className="h-3.5 w-3.5 text-emerald-400/75 shrink-0" strokeWidth={1.75} />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Capabilities Grid */}
      <section id="features" className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-24">
        <div className="max-w-xl mb-12">
          <p className="text-xs font-medium text-sky-400 mb-2">Platform</p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-zinc-50">
            Everything required to clear{' '}
            <span className="bg-gradient-to-r from-sky-300 to-blue-400 bg-clip-text text-transparent">
              placement rounds.
            </span>
          </h2>
          <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
            Built as a single cohesive environment so you stop jumping between disconnected
            PDFs, video playlists, and mock test sites.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/[0.07]">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="p-6 border-r border-b border-white/[0.07] bg-[#09090B] hover:bg-[#0E1015] hover:border-blue-500/20 transition-colors duration-150"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-8 h-8 rounded-lg border border-white/[0.08] bg-[#111216] flex items-center justify-center">
                    <Icon className="h-4 w-4 text-zinc-200" strokeWidth={1.65} />
                  </div>
                  <span className="text-[11px] font-mono text-zinc-500">{feature.meta}</span>
                </div>
                <h3 className="text-[15px] font-medium text-zinc-100">{feature.title}</h3>
                <p className="mt-2 text-[13px] text-zinc-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Highlights Row */}
      <section className="border-y border-white/[0.06] bg-[#0B0C0F]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { value: '20+', label: 'Recruiter prep packs' },
            { value: '1,700+', label: 'Verified subject MCQs' },
            { value: '24/7', label: 'AI Doubt Solver access' },
            { value: 'Voice', label: 'STAR interview evaluation' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] bg-gradient-to-r from-zinc-50 to-sky-300 bg-clip-text text-transparent tabular-nums">
                {stat.value}
              </p>
              <p className="text-xs text-zinc-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section id="workflow" className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-24">
        <div className="max-w-xl mb-12">
          <p className="text-xs font-medium text-sky-400 mb-2">Workflow</p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-zinc-50">
            Structured from day one to{' '}
            <span className="bg-gradient-to-r from-sky-300 to-blue-400 bg-clip-text text-transparent">
              offer letter.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {WORKFLOW_STEPS.map((item) => (
            <div
              key={item.step}
              className="p-6 rounded-xl border border-white/[0.08] hover:border-blue-500/25 bg-[#111216] transition-colors duration-150 flex flex-col"
            >
              <span className="text-xs font-mono text-zinc-500 mb-4">{item.step}</span>
              <h3 className="text-[15px] font-medium text-zinc-100">{item.title}</h3>
              <p className="mt-2 text-[13px] text-zinc-400 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Secondary Feature Strip */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              icon: Bookmark,
              title: 'Saved Questions & Revision',
              desc: 'Bookmark tricky MCQs, coding prompts, and interview questions synced to your account.',
            },
            {
              icon: BarChart3,
              title: 'Daily Streak & Readiness',
              desc: 'Stay consistent with real-time progress calculated from your practice history.',
            },
            {
              icon: ShieldCheck,
              title: 'Focused, Ad-Free UI',
              desc: 'Built for deep preparation on laptop, tablet, and mobile without distractions.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-3.5 p-4 rounded-xl border border-white/[0.07] hover:border-blue-500/25 bg-[#0E0F12] transition-colors duration-150"
              >
                <Icon className="h-4 w-4 text-blue-400 mt-0.5 shrink-0" strokeWidth={1.75} />
                <div>
                  <h3 className="text-[13px] font-medium text-zinc-100">{item.title}</h3>
                  <p className="text-xs text-zinc-500 mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-white/[0.06] bg-[#0B0C0F]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-zinc-50">
            Start preparing{' '}
            <span className="bg-gradient-to-r from-sky-300 to-blue-400 bg-clip-text text-transparent">
              with clarity.
            </span>
          </h2>
          <p className="mt-3 text-sm text-zinc-400 max-w-md mx-auto">
            Create a free student account and unlock aptitude drills, coding practice,
            company packs, and AI interview tools.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to={primaryHref}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-10 px-5 rounded-lg bg-zinc-50 hover:bg-zinc-200 text-zinc-950 text-sm font-medium transition-colors"
            >
              {user ? 'Open Dashboard' : 'Create Free Account'}
              <ChevronRight className="h-4 w-4" />
            </Link>
            <Link
              to="/hub/companies"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-10 px-5 rounded-lg border border-white/[0.1] hover:border-white/[0.18] bg-[#111216] text-zinc-200 text-sm font-medium transition-colors"
            >
              Explore Company Packs
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] bg-[#09090B]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <PrepNexLogo size="sm" />
            <p className="mt-3 text-xs text-zinc-500 leading-relaxed max-w-[220px]">
              A focused campus placement preparation platform built for students and freshers.
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-zinc-200 mb-3">Platform</p>
            <ul className="space-y-2 text-xs text-zinc-500">
              <li><Link to="/hub" className="hover:text-zinc-200 transition-colors">Course Library</Link></li>
              <li><Link to="/hub/companies" className="hover:text-zinc-200 transition-colors">Company Packs</Link></li>
              <li><Link to="/saved" className="hover:text-zinc-200 transition-colors">Saved Questions</Link></li>
              <li><Link to="/dashboard" className="hover:text-zinc-200 transition-colors">Dashboard</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-medium text-zinc-200 mb-3">Tools</p>
            <ul className="space-y-2 text-xs text-zinc-500">
              <li><Link to="/aptitude" className="hover:text-zinc-200 transition-colors">Aptitude</Link></li>
              <li><Link to="/coding" className="hover:text-zinc-200 transition-colors">Coding Arena</Link></li>
              <li><Link to="/resume" className="hover:text-zinc-200 transition-colors">Resume Analyzer</Link></li>
              <li><Link to="/interview" className="hover:text-zinc-200 transition-colors">Interview Prep</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-medium text-zinc-200 mb-3">Account</p>
            <ul className="space-y-2 text-xs text-zinc-500">
              <li><Link to="/login" className="hover:text-zinc-200 transition-colors">Sign In</Link></li>
              <li><Link to="/register" className="hover:text-zinc-200 transition-colors">Create Account</Link></li>
              <li><Link to="/profile" className="hover:text-zinc-200 transition-colors">Profile</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/[0.06] py-5">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-zinc-600">
            <span>© {new Date().getFullYear()} PrepNex. All rights reserved.</span>
            <span>Practice. Prepare. Perform.</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
