import React, { useState, useMemo } from 'react';
import { Building2, Sparkles, Loader2, CheckCircle, XCircle, Code, MessageSquare, BookOpen } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import BackButton from '../components/BackButton';
import BookmarkButton from '../components/BookmarkButton';
import { COMPANIES } from '../data/companyPrepData';
import { useAuth } from '../context/AuthContext';
import { useBookmarks } from '../hooks/useBookmarks';
import { shuffleMcqOptions, normalizeDifficulty } from '../utils/courseQuestionHelper';

const CompanyPrep = () => {
  const { apiUrl } = useAuth();
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const [selectedId, setSelectedId] = useState(COMPANIES[0].id);
  const [tab, setTab] = useState('aptitude');
  const [selectedOpt, setSelectedOpt] = useState({});
  const [submitted, setSubmitted] = useState({});
  const [aiItems, setAiItems] = useState({});
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');

  const company = COMPANIES.find(c => c.id === selectedId) || COMPANIES[0];
  const aiKey = `${selectedId}:${tab}`;

  const aptitudeList = useMemo(() => {
    const base = company.aptitude.map(q => shuffleMcqOptions(q));
    return [...(aiItems[`${selectedId}:aptitude`] || []), ...base];
  }, [company, selectedId, aiItems]);

  const codingList = useMemo(
    () => [...(aiItems[`${selectedId}:coding`] || []), ...company.coding],
    [company, selectedId, aiItems]
  );

  const interviewList = useMemo(
    () => [...(aiItems[`${selectedId}:interview`] || []), ...company.interview],
    [company, selectedId, aiItems]
  );

  const handleGenerate = async () => {
    const token = localStorage.getItem('token');
    setAiLoading(true);
    setAiError('');
    try {
      const res = await fetch(`${apiUrl}/ai/questions/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify({
          type: tab === 'aptitude' ? 'aptitude' : tab,
          topic: `${company.name} campus placement drive`,
          difficulty: 'medium',
          count: 4
        })
      });
      const data = await res.json();
      if (!res.ok || !data.success || !Array.isArray(data.questions)) {
        throw new Error(data.message || 'Could not generate questions right now.');
      }
      const stamp = Date.now();
      let formatted = [];
      if (tab === 'aptitude') {
        formatted = data.questions.map((q, i) => {
          const opts = Array.isArray(q.options) && q.options.length > 0 ? q.options : ['A', 'B', 'C', 'D'];
          return shuffleMcqOptions({
            id: `ai-${selectedId}-a-${stamp}-${i}`,
            question: q.question,
            options: opts,
            answer: Math.max(0, opts.indexOf(q.correctAnswer)),
            explanation: q.explanation || '',
            difficulty: normalizeDifficulty(q.difficulty)
          });
        });
      } else if (tab === 'coding') {
        formatted = data.questions.map((q, i) => ({
          id: `ai-${selectedId}-c-${stamp}-${i}`,
          title: q.title || `Problem ${i + 1}`,
          description: q.description || '',
          sampleInput: q.sampleInput || '',
          sampleOutput: q.sampleOutput || '',
          explanation: q.explanation || '',
          difficulty: normalizeDifficulty(q.difficulty)
        }));
      } else {
        formatted = data.questions.map((q, i) => ({
          id: `ai-${selectedId}-i-${stamp}-${i}`,
          question: q.question,
          answer: q.suggestedAnswer || q.evaluationCriteria || '',
          difficulty: normalizeDifficulty(q.difficulty)
        }));
      }
      setAiItems(prev => ({ ...prev, [aiKey]: [...formatted, ...(prev[aiKey] || [])] }));
    } catch (err) {
      setAiError(err.message || 'AI generation failed.');
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070A13] text-slate-100 flex">
      <Sidebar />
      <div className="flex-1 pl-0 lg:pl-64 pt-16 w-full min-w-0 overflow-x-hidden">
        <Navbar title="Company-Specific Prep Packs" />
        <main className="p-6 sm:p-8 max-w-6xl mx-auto space-y-6">
          <BackButton fallbackTo="/hub" label="Back" />

          {/* Header */}
          <div className="glass-card rounded-2xl border border-white/5 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-indigo-500/15 border border-indigo-500/25 flex items-center justify-center">
                <Building2 className="h-5 w-5 text-indigo-400" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-white">Company-Specific Prep Packs</h1>
                <p className="text-xs text-slate-400">Tailored Aptitude, Coding & Interview questions for top campus recruiters.</p>
              </div>
            </div>
            <button
              onClick={handleGenerate}
              disabled={aiLoading}
              className="px-4 py-2 rounded-xl bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 text-xs font-semibold hover:bg-indigo-500/20 flex items-center gap-2 disabled:opacity-50 shrink-0"
            >
              {aiLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
              {aiLoading ? 'Generating...' : 'Generate Fresh with AI'}
            </button>
          </div>

          {/* Company Selector */}
          <div className="flex flex-wrap gap-2">
            {COMPANIES.map(c => (
              <button
                key={c.id}
                onClick={() => { setSelectedId(c.id); setAiError(''); }}
                className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                  selectedId === c.id
                    ? 'bg-indigo-600/20 border-indigo-500/40 text-white'
                    : 'bg-slate-900/50 border-white/5 text-slate-400 hover:text-slate-200 hover:border-white/15'
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>

          <p className="text-xs text-slate-400">
            <span className="text-white font-semibold">{company.name}</span> — {company.tagline}
          </p>

          {/* Tabs */}
          <div className="flex gap-2 border-b border-white/5 pb-3">
            {[
              { id: 'aptitude', label: `Aptitude (${aptitudeList.length})`, icon: BookOpen },
              { id: 'coding', label: `Coding (${codingList.length})`, icon: Code },
              { id: 'interview', label: `Interview (${interviewList.length})`, icon: MessageSquare }
            ].map(t => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  onClick={() => { setTab(t.id); setAiError(''); }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-medium flex items-center gap-1.5 transition-all ${
                    tab === t.id
                      ? 'bg-indigo-600/20 text-white border border-indigo-500/30'
                      : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {t.label}
                </button>
              );
            })}
          </div>

          {aiError && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs">{aiError}</div>
          )}

          {/* Content */}
          {tab === 'aptitude' && (
            <div className="space-y-3">
              {aptitudeList.map(q => {
                const picked = selectedOpt[q.id];
                const isSub = submitted[q.id];
                const correct = isSub && picked === q.answer;
                const itemKey = `company:${selectedId}:mcq:${q.id}`;
                return (
                  <div key={q.id} className="glass-card rounded-xl border border-white/5 p-5 space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm text-slate-200 font-medium">{q.question}</p>
                      <BookmarkButton
                        active={isBookmarked(itemKey)}
                        onClick={() => toggleBookmark({
                          itemKey,
                          type: 'mcq',
                          question: q.question,
                          options: q.options,
                          correctIndex: q.answer,
                          answer: q.options[q.answer],
                          explanation: q.explanation,
                          difficulty: q.difficulty,
                          source: company.name
                        })}
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, idx) => (
                        <button
                          key={idx}
                          disabled={isSub}
                          onClick={() => setSelectedOpt(p => ({ ...p, [q.id]: idx }))}
                          className={`text-left px-3 py-2 rounded-lg text-xs border transition-all ${
                            isSub && idx === q.answer
                              ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                              : isSub && idx === picked && !correct
                                ? 'bg-red-500/15 border-red-500/30 text-red-300'
                                : picked === idx
                                  ? 'bg-indigo-500/20 border-indigo-500/40 text-indigo-200'
                                  : 'bg-slate-900/40 border-white/5 text-slate-400 hover:border-white/15'
                          }`}
                        >
                          <span className="font-bold mr-2">{String.fromCharCode(65 + idx)}.</span>{opt}
                        </button>
                      ))}
                    </div>
                    {!isSub ? (
                      <button
                        disabled={picked === undefined}
                        onClick={() => setSubmitted(p => ({ ...p, [q.id]: true }))}
                        className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold disabled:opacity-40"
                      >
                        Check Answer
                      </button>
                    ) : (
                      <div className="space-y-1 text-xs">
                        <p className={`font-semibold flex items-center gap-1.5 ${correct ? 'text-emerald-400' : 'text-red-400'}`}>
                          {correct ? <CheckCircle className="h-3.5 w-3.5" /> : <XCircle className="h-3.5 w-3.5" />}
                          {correct ? 'Correct!' : `Correct Answer: ${String.fromCharCode(65 + q.answer)}. ${q.options[q.answer]}`}
                        </p>
                        {q.explanation && <p className="text-slate-400">{q.explanation}</p>}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {tab === 'coding' && (
            <div className="space-y-3">
              {codingList.map(q => {
                const itemKey = `company:${selectedId}:coding:${q.id}`;
                return (
                  <div key={q.id} className="glass-card rounded-xl border border-white/5 p-5 space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-sm font-semibold text-white">{q.title}</h3>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">{q.difficulty}</span>
                        <BookmarkButton
                          active={isBookmarked(itemKey)}
                          onClick={() => toggleBookmark({
                            itemKey,
                            type: 'coding',
                            title: q.title,
                            question: q.description,
                            answer: q.explanation,
                            difficulty: q.difficulty,
                            source: company.name
                          })}
                        />
                      </div>
                    </div>
                    <p className="text-xs text-slate-400">{q.description}</p>
                    {(q.sampleInput || q.sampleOutput) && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] bg-slate-950/50 border border-white/5 rounded-lg p-3 font-mono text-slate-300">
                        <div><span className="text-slate-500">Input: </span>{q.sampleInput}</div>
                        <div><span className="text-slate-500">Output: </span>{q.sampleOutput}</div>
                      </div>
                    )}
                    {q.explanation && <p className="text-xs text-indigo-300/90"><span className="font-semibold">Approach: </span>{q.explanation}</p>}
                  </div>
                );
              })}
            </div>
          )}

          {tab === 'interview' && (
            <div className="space-y-3">
              {interviewList.map(q => {
                const itemKey = `company:${selectedId}:interview:${q.id}`;
                return (
                  <div key={q.id} className="glass-card rounded-xl border border-white/5 p-5 space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm text-slate-200 font-medium">{q.question}</p>
                      <BookmarkButton
                        active={isBookmarked(itemKey)}
                        onClick={() => toggleBookmark({
                          itemKey,
                          type: 'interview',
                          question: q.question,
                          answer: q.answer,
                          difficulty: q.difficulty,
                          source: company.name
                        })}
                      />
                    </div>
                    <div className="p-3 rounded-lg bg-slate-900/50 border border-white/5 text-xs text-slate-400 leading-relaxed">
                      {q.answer}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default CompanyPrep;
