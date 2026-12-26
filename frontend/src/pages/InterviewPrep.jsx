import { getAuthToken } from '../utils/authStorage';
import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import BackButton from '../components/BackButton';
import BookmarkButton from '../components/BookmarkButton';
import { useBookmarks } from '../hooks/useBookmarks';
import { useAuth } from '../context/AuthContext';
import {
  MessageSquare,
  ChevronDown,
  ChevronUp,
  Briefcase,
  Code,
  Database,
  Monitor,
  CheckCircle,
  Sparkles,
  Loader2,
  Award,
  ThumbsUp,
  AlertCircle,
  Mic,
  MicOff,
  Globe,
  Cpu,
  Layers,
  FileText,
  Upload
} from 'lucide-react';

const hrQuestions = [
  {
    question: "Tell me about yourself.",
    suggestion: "Keep it under 2 minutes. Structure: current role → relevant experience → skills → why this role. Focus on achievements, not a life story."
  },
  {
    question: "Why do you want to work here?",
    suggestion: "Research the company's products, mission, and recent news. Connect your skills to their needs. Mention specific projects or values that resonate with you."
  },
  {
    question: "Where do you see yourself in 5 years?",
    suggestion: "Show ambition aligned with the company's growth path. Mention wanting to take on leadership or specialist roles within their tech stack."
  },
  {
    question: "What is your greatest strength?",
    suggestion: "Pick a strength relevant to the role (e.g., problem-solving, adaptability). Back it with a concrete example from a project or internship."
  },
  {
    question: "Tell me about a time you failed.",
    suggestion: "Choose a real failure. Explain what went wrong, what you learned, and how you improved. Show self-awareness and growth mindset."
  }
];

const technicalTopics = [
  {
    title: "Object-Oriented Programming (OOPs)",
    icon: Code,
    color: "text-indigo-400",
    bgColor: "bg-indigo-500/10",
    borderColor: "border-indigo-500/20",
    concepts: [
      { name: "Encapsulation", detail: "Bundling data and methods within a class, restricting direct access to internals." },
      { name: "Inheritance", detail: "Creating new classes from existing ones to promote code reuse (IS-A relationship)." },
      { name: "Polymorphism", detail: "Same interface, different implementations — method overloading and overriding." },
      { name: "Abstraction", detail: "Hiding complexity via abstract classes and interfaces, exposing only essential features." }
    ]
  },
  {
    title: "Database Management (DBMS)",
    icon: Database,
    color: "text-purple-400",
    bgColor: "bg-purple-500/10",
    borderColor: "border-purple-500/20",
    concepts: [
      { name: "Normalization", detail: "Organizing tables to reduce redundancy (1NF, 2NF, 3NF, BCNF)." },
      { name: "ACID Properties", detail: "Atomicity, Consistency, Isolation, Durability — guarantees for reliable transactions." },
      { name: "SQL Joins", detail: "INNER, LEFT, RIGHT, FULL OUTER — combining rows from two or more tables." },
      { name: "Indexing", detail: "Data structures (B-Tree, Hash) that speed up row lookups at the cost of write performance." }
    ]
  },
  {
    title: "Operating Systems",
    icon: Monitor,
    color: "text-cyan-400",
    bgColor: "bg-cyan-500/10",
    borderColor: "border-cyan-500/20",
    concepts: [
      { name: "Process vs Thread", detail: "Process: isolated memory space. Thread: lightweight unit within a process sharing memory." },
      { name: "Deadlock", detail: "Four conditions: Mutual exclusion, Hold & Wait, No preemption, Circular wait." },
      { name: "Scheduling Algorithms", detail: "FCFS, SJF, Round Robin, Priority — strategies for CPU time allocation." },
      { name: "Virtual Memory", detail: "Technique using disk as extension of RAM, enabling processes larger than physical memory." }
    ]
  },
  {
    title: "Computer Networks (CN)",
    icon: Globe,
    color: "text-sky-400",
    bgColor: "bg-sky-500/10",
    borderColor: "border-sky-500/20",
    concepts: [
      { name: "OSI & TCP/IP Model", detail: "7 OSI layers vs 4 TCP/IP layers — encapsulation, routing, transport, and application protocols." },
      { name: "TCP vs UDP", detail: "TCP: connection-oriented, reliable, ordered. UDP: connectionless, low-latency (streaming, DNS, gaming)." },
      { name: "HTTP / HTTPS & TLS", detail: "Stateless request/response protocol; HTTPS adds TLS encryption, certificates, and integrity." },
      { name: "DNS & IP Subnetting", detail: "DNS resolves domain names to IPs; CIDR subnetting divides IP ranges efficiently." }
    ]
  },
  {
    title: "Data Structures & Algorithms (DSA)",
    icon: Cpu,
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/10",
    borderColor: "border-emerald-500/20",
    concepts: [
      { name: "Time & Space Complexity", detail: "Big-O analysis for O(1), O(log n), O(n), O(n log n), and O(n²) algorithms." },
      { name: "Arrays, Linked Lists, Stacks & Queues", detail: "Linear data structures, pointer manipulation, LIFO/FIFO use cases." },
      { name: "Trees, Graphs & Hashing", detail: "BST, BFS/DFS traversals, Dijkstra, hash collisions, and HashMap O(1) lookups." },
      { name: "Dynamic Programming & Greedy", detail: "Overlapping subproblems, memoization vs tabulation, and optimal substructure." }
    ]
  },
  {
    title: "Full-Stack / Web Dev",
    icon: Layers,
    color: "text-amber-400",
    bgColor: "bg-amber-500/10",
    borderColor: "border-amber-500/20",
    concepts: [
      { name: "REST APIs & HTTP Methods", detail: "GET, POST, PUT, PATCH, DELETE, status codes (200/201/400/401/404/500), and idempotency." },
      { name: "React Hooks & Virtual DOM", detail: "useState, useEffect, useMemo, reconciliation, and unidirectional data flow." },
      { name: "Authentication (JWT & OAuth)", detail: "Stateless JWT tokens, bcrypt password hashing, and Google OAuth2 verification." },
      { name: "CORS & Security Basics", detail: "Same-origin policy, CORS headers, XSS/CSRF prevention, and input sanitization." }
    ]
  },
  {
    title: "General HR & Behavioral",
    icon: Briefcase,
    color: "text-pink-400",
    bgColor: "bg-pink-500/10",
    borderColor: "border-pink-500/20",
    concepts: [
      { name: "STAR Method", detail: "Situation → Task → Action → Result: structured way to answer behavioral questions." },
      { name: "Conflict Resolution", detail: "Listen actively, stay calm, find common ground, propose solutions collaboratively." },
      { name: "Teamwork Story", detail: "Describe your role, how you collaborated, handled disagreements, and achieved the goal." },
      { name: "Leadership Example", detail: "Show initiative, delegation, accountability, and the positive outcome you drove." }
    ]
  }
];

const InterviewPrep = () => {
  const { user, apiUrl } = useAuth();
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const [expandedHr, setExpandedHr] = useState(null);
  const [aiHrQuestions, setAiHrQuestions] = useState([]);
  const [hrLoading, setHrLoading] = useState(false);
  const [hrError, setHrError] = useState('');
  const [aiTechConcepts, setAiTechConcepts] = useState({});
  const [techLoading, setTechLoading] = useState({});
  const [techError, setTechError] = useState('');
  const [customTopic, setCustomTopic] = useState('');
  const [customResults, setCustomResults] = useState([]);
  const [customLoading, setCustomLoading] = useState(false);

  // Resume-Based Personalized Interview state
  const [resumeFile, setResumeFile] = useState(null);
  const [latestResume, setLatestResume] = useState(null);
  const [resumeQuestions, setResumeQuestions] = useState([]);
  const [resumeSource, setResumeSource] = useState('');
  const [resumeLoading, setResumeLoading] = useState(false);
  const [resumeError, setResumeError] = useState('');
  const [expandedResumeIdx, setExpandedResumeIdx] = useState(null);

  useEffect(() => {
    const loadLatestResume = async () => {
      const token = getAuthToken();
      if (!token) return;
      try {
        const res = await fetch(`${apiUrl}/resume/history`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();
        if (data.success && Array.isArray(data.history) && data.history.length > 0) {
          setLatestResume(data.history[0]);
        }
      } catch {
        // Ignore if history unavailable
      }
    };
    loadLatestResume();
  }, [apiUrl]);

  const handleGenerateFromResume = async (useLatest = false) => {
    setResumeError('');
    if (!useLatest && !resumeFile) {
      setResumeError('Please select a resume file (.pdf, .docx, or .txt) or click "Use Latest Analyzed Resume".');
      return;
    }

    const token = getAuthToken();
    setResumeLoading(true);
    try {
      let res;
      if (useLatest) {
        res = await fetch(`${apiUrl}/interview/generate-from-resume`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(token ? { Authorization: `Bearer ${token}` } : {})
          },
          body: JSON.stringify({ useLatest: true })
        });
      } else {
        const fd = new FormData();
        fd.append('resume', resumeFile);
        res = await fetch(`${apiUrl}/interview/generate-from-resume`, {
          method: 'POST',
          headers: token ? { Authorization: `Bearer ${token}` } : {},
          body: fd
        });
      }
      const data = await res.json();
      if (!res.ok || !data.success || !Array.isArray(data.questions)) {
        throw new Error(data.message || 'Could not generate questions from your resume.');
      }
      setResumeQuestions(data.questions);
      setResumeSource(data.sourceName || (useLatest ? latestResume?.fileName : resumeFile?.name) || 'Your Resume');
      setExpandedResumeIdx(0);
    } catch (err) {
      setResumeError(err.message || 'Failed to generate resume-based questions.');
    } finally {
      setResumeLoading(false);
    }
  };

  const getCategoryBadgeStyle = (category) => {
    switch (category) {
      case 'Project': return 'bg-indigo-500/15 text-indigo-300 border-indigo-500/25';
      case 'Tech Stack': return 'bg-cyan-500/15 text-cyan-300 border-cyan-500/25';
      case 'Experience/Internship': return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/25';
      case 'Achievement': return 'bg-amber-500/15 text-amber-300 border-amber-500/25';
      default: return 'bg-pink-500/15 text-pink-300 border-pink-500/25';
    }
  };

  const allHrQuestions = [...hrQuestions, ...aiHrQuestions];

  const handleGenerateHrQuestions = async () => {
    setHrLoading(true);
    setHrError('');
    try {
      const token = getAuthToken();
      const res = await fetch(`${apiUrl}/ai/questions/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify({
          type: 'interview',
          topic: 'HR Behavioral, Situational & Leadership Interview',
          difficulty: 'medium',
          count: 5,
          excludeQuestions: allHrQuestions.map(q => q.question)
        })
      });
      const data = await res.json();
      if (!res.ok || !data.success || !Array.isArray(data.questions)) {
        throw new Error(data.message || 'Could not generate HR questions right now.');
      }
      const mapped = data.questions.map(q => ({
        question: q.question,
        suggestion: q.suggestedAnswer || q.evaluationCriteria || 'Structure your response using the STAR method.',
        isAi: true
      }));
      setAiHrQuestions(prev => [...prev, ...mapped]);
    } catch (err) {
      setHrError(err.message || 'Failed to generate HR questions.');
    } finally {
      setHrLoading(false);
    }
  };

  const handleGenerateTechQuestions = async (topicTitle, key) => {
    setTechLoading(prev => ({ ...prev, [key]: true }));
    setTechError('');
    try {
      const token = getAuthToken();
      const existing = (aiTechConcepts[key] || []).map(c => c.name);
      const res = await fetch(`${apiUrl}/ai/questions/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify({
          type: 'interview',
          topic: `${topicTitle} technical interview`,
          difficulty: 'medium',
          count: 4,
          excludeQuestions: existing
        })
      });
      const data = await res.json();
      if (!res.ok || !data.success || !Array.isArray(data.questions)) {
        throw new Error(data.message || `Could not generate questions for ${topicTitle}.`);
      }
      const mapped = data.questions.map(q => ({
        name: q.question,
        detail: q.suggestedAnswer || q.evaluationCriteria || '',
        isAi: true
      }));
      setAiTechConcepts(prev => ({ ...prev, [key]: [...(prev[key] || []), ...mapped] }));
    } catch (err) {
      setTechError(err.message || 'Failed to generate technical questions.');
    } finally {
      setTechLoading(prev => ({ ...prev, [key]: false }));
    }
  };

  const handleGenerateCustomTopic = async (e) => {
    e.preventDefault();
    const clean = customTopic.trim();
    if (!clean) return;
    setCustomLoading(true);
    setTechError('');
    try {
      const token = getAuthToken();
      const res = await fetch(`${apiUrl}/ai/questions/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify({
          type: 'interview',
          topic: `${clean} technical interview`,
          difficulty: 'medium',
          count: 5
        })
      });
      const data = await res.json();
      if (!res.ok || !data.success || !Array.isArray(data.questions)) {
        throw new Error(data.message || `Could not generate questions for ${clean}.`);
      }
      const mapped = data.questions.map(q => ({
        topic: clean,
        name: q.question,
        detail: q.suggestedAnswer || q.evaluationCriteria || ''
      }));
      setCustomResults(mapped);
    } catch (err) {
      setTechError(err.message || 'Failed to generate custom topic questions.');
    } finally {
      setCustomLoading(false);
    }
  };
  const [expandedTopic, setExpandedTopic] = useState(null);
  const [expandedConcept, setExpandedConcept] = useState(null);
  const [reviewedHr, setReviewedHr] = useState([]);
  const [exploredTopics, setExploredTopics] = useState([]);
  const [userAnswers, setUserAnswers] = useState({});
  const [evaluations, setEvaluations] = useState({});
  const [evaluating, setEvaluating] = useState({});
  const [recordingIdx, setRecordingIdx] = useState(null);
  const [speechError, setSpeechError] = useState('');
  const recognitionRef = React.useRef(null);

  const toggleVoiceInput = (idx) => {
    setSpeechError('');
    if (recordingIdx === idx && recognitionRef.current) {
      recognitionRef.current.stop();
      setRecordingIdx(null);
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSpeechError('Voice input is not supported in this browser. Please use Chrome or Edge.');
      return;
    }

    try {
      if (recognitionRef.current) recognitionRef.current.stop();
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';
      recognition.continuous = true;
      recognition.interimResults = false;

      recognition.onresult = (event) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            transcript += event.results[i][0].transcript + ' ';
          }
        }
        if (transcript.trim()) {
          setUserAnswers(prev => ({
            ...prev,
            [idx]: `${prev[idx] ? prev[idx].trim() + ' ' : ''}${transcript.trim()}`
          }));
        }
      };

      recognition.onerror = () => {
        setSpeechError('Could not capture voice audio. Check microphone permissions.');
        setRecordingIdx(null);
      };

      recognition.onend = () => {
        setRecordingIdx(null);
      };

      recognitionRef.current = recognition;
      setRecordingIdx(idx);
      recognition.start();
    } catch (e) {
      setSpeechError('Could not start microphone.');
      setRecordingIdx(null);
    }
  };

  const handleEvaluate = async (idx, questionText) => {
    const answer = userAnswers[idx];
    if (!answer || answer.trim().length < 10) {
      alert("Please write a detailed response (at least a full sentence) before submitting for AI review.");
      return;
    }
    setEvaluating(prev => ({ ...prev, [idx]: true }));
    try {
      const token = getAuthToken();
      const res = await fetch('/api/ai/interview/evaluate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        },
        body: JSON.stringify({ question: questionText, answer, category: 'HR Behavioral' })
      });
      const data = await res.json();
      if (data.success && data.evaluation) {
        setEvaluations(prev => ({ ...prev, [idx]: data.evaluation }));
      }
    } catch (err) {
      console.error('AI evaluation failed:', err);
    } finally {
      setEvaluating(prev => ({ ...prev, [idx]: false }));
    }
  };

  // Load tracked progress from localStorage on mount
  useEffect(() => {
    try {
      const storedHr = JSON.parse(localStorage.getItem('interview_hr_reviewed') || '[]');
      const storedTopics = JSON.parse(localStorage.getItem('interview_topics_explored') || '[]');
      setReviewedHr(Array.isArray(storedHr) ? storedHr : []);
      setExploredTopics(Array.isArray(storedTopics) ? storedTopics : []);
    } catch (e) {
      setReviewedHr([]);
      setExploredTopics([]);
    }
  }, []);

  // Track HR question review
  const handleHrToggle = (idx) => {
    const isOpening = expandedHr !== idx;
    setExpandedHr(isOpening ? idx : null);

    if (isOpening && !reviewedHr.includes(idx)) {
      const updated = [...reviewedHr, idx];
      setReviewedHr(updated);
      localStorage.setItem('interview_hr_reviewed', JSON.stringify(updated));
      localStorage.setItem('interview_last_activity', new Date().toISOString());
    }
  };

  // Track technical topic exploration
  const handleTopicToggle = (tIdx) => {
    const isOpening = expandedTopic !== tIdx;
    setExpandedTopic(isOpening ? tIdx : null);
    setExpandedConcept(null);

    if (isOpening && !exploredTopics.includes(tIdx)) {
      const updated = [...exploredTopics, tIdx];
      setExploredTopics(updated);
      localStorage.setItem('interview_topics_explored', JSON.stringify(updated));
      localStorage.setItem('interview_last_activity', new Date().toISOString());
    }
  };

  return (
    <div className="min-h-screen bg-[#070A13] text-slate-100 flex">
      <Sidebar />
      <div className="flex-1 pl-0 lg:pl-64 pt-16 w-full min-w-0 overflow-x-hidden">
        <Navbar title="Interview Preparation" />

        <main className="p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto text-left space-y-10">
          <BackButton fallbackTo="/dashboard" label="Back" />

          {/* Welcome Banner */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-pink-950/30 via-slate-900/60 to-[#070A13] border border-white/5 p-8">
            <div className="absolute top-0 right-0 w-64 h-64 bg-pink-500/10 rounded-full blur-[80px] pointer-events-none"></div>
            <h2 className="text-xl font-bold text-white tracking-tight">Interview Preparation Hub</h2>
            <p className="text-xs text-slate-400 mt-1.5 max-w-xl">
              Review behavioral HR questions and core technical subject topics commonly asked during campus placement interviews.
            </p>
          </div>

          {/* Resume-Based Personalized Interview Generator */}
          <section className="glass-card rounded-3xl border border-indigo-500/20 p-5 sm:p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/15 border border-indigo-500/25 flex items-center justify-center shrink-0">
                  <FileText className="h-5 w-5 text-indigo-400" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">
                    Resume-Based Interview
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Upload your resume or reuse your latest analyzed resume to generate 8–10 tailored questions on your projects, tech stack, internships &amp; achievements.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
              <label className="flex-1 flex items-center gap-3 px-4 py-2.5 rounded-xl bg-slate-950/50 border border-dashed border-white/15 hover:border-indigo-500/40 cursor-pointer transition-colors">
                <Upload className="h-4 w-4 text-indigo-400 shrink-0" />
                <span className="text-xs text-slate-300 truncate">
                  {resumeFile ? resumeFile.name : 'Choose resume (.pdf, .docx, .txt)'}
                </span>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx,.txt"
                  onChange={(e) => {
                    setResumeFile(e.target.files?.[0] || null);
                    setResumeError('');
                  }}
                  className="hidden"
                />
              </label>

              <button
                type="button"
                onClick={() => handleGenerateFromResume(false)}
                disabled={resumeLoading || !resumeFile}
                className="btn-gradient px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 disabled:opacity-40 shrink-0"
              >
                {resumeLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
                {resumeLoading ? 'Analyzing & Generating...' : '✨ Generate Questions from My Resume'}
              </button>
            </div>

            {latestResume && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-slate-950/40 border border-white/5 rounded-xl px-4 py-2.5">
                <p className="text-[11px] text-slate-400 truncate">
                  Latest analyzed resume: <span className="text-slate-200 font-medium">{latestResume.fileName}</span>
                  {typeof latestResume.score === 'number' && (
                    <span className="ml-2 text-indigo-300 font-semibold">({latestResume.score}/100)</span>
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => handleGenerateFromResume(true)}
                  disabled={resumeLoading}
                  className="text-[11px] font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 disabled:opacity-50 shrink-0"
                >
                  <Sparkles className="h-3 w-3" />
                  Use Latest Analyzed Resume
                </button>
              </div>
            )}

            {resumeError && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
                {resumeError}
              </div>
            )}

            {resumeQuestions.length > 0 && (
              <div className="space-y-3 pt-2 border-t border-white/5">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <p className="text-xs font-semibold text-indigo-300">
                    {resumeQuestions.length} Personalized Questions from <span className="text-white">{resumeSource}</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => setResumeQuestions([])}
                    className="text-[11px] text-slate-500 hover:text-slate-300"
                  >
                    Clear
                  </button>
                </div>

                {resumeQuestions.map((item, idx) => {
                  const key = `resume-${idx}`;
                  const isOpen = expandedResumeIdx === idx;
                  return (
                    <div key={item.id || key} className="bg-slate-950/40 p-4 rounded-2xl border border-white/5 space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => setExpandedResumeIdx(isOpen ? null : idx)}
                          className="flex-1 text-left space-y-1.5"
                        >
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${getCategoryBadgeStyle(item.category)}`}>
                              {item.category}
                            </span>
                            <span className="text-[10px] text-slate-500 font-semibold">Q{idx + 1}</span>
                          </div>
                          <p className="text-sm font-medium text-slate-200">{item.question}</p>
                        </button>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <BookmarkButton
                            active={isBookmarked(`interview:resume:${item.question}`)}
                            onClick={() => toggleBookmark({
                              itemKey: `interview:resume:${item.question}`,
                              type: 'interview',
                              question: item.question,
                              answer: [item.tip, ...(item.keyPoints || [])].filter(Boolean).join('\n• '),
                              difficulty: 'medium',
                              source: `Resume • ${item.category}`
                            })}
                          />
                          <button
                            type="button"
                            onClick={() => setExpandedResumeIdx(isOpen ? null : idx)}
                            className="p-1.5 text-slate-500 hover:text-slate-300"
                          >
                            {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                          </button>
                        </div>
                      </div>

                      {isOpen && (
                        <div className="pt-3 border-t border-white/5 space-y-3">
                          {/* Tip & Key Points */}
                          <div className="text-xs text-slate-400 leading-relaxed bg-slate-900/50 p-3.5 rounded-xl border border-white/5 space-y-2">
                            <div className="flex items-center gap-2">
                              <CheckCircle className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                              <span className="font-bold text-emerald-300 text-[10px] uppercase tracking-wider">Preparation Tip</span>
                            </div>
                            <p>{item.tip}</p>
                            {item.keyPoints?.length > 0 && (
                              <ul className="list-disc list-inside text-[11px] text-slate-300 space-y-0.5 pt-1">
                                {item.keyPoints.map((kp, kpIdx) => (
                                  <li key={kpIdx}>{kp}</li>
                                ))}
                              </ul>
                            )}
                          </div>

                          {/* Answer + Voice Mic + STAR Evaluation */}
                          <div className="space-y-2 bg-indigo-950/10 border border-indigo-500/10 p-4 rounded-xl">
                            <label className="text-[11px] font-semibold text-slate-300 flex items-center gap-1.5">
                              <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
                              Practice Your Answer (AI Evaluation)
                            </label>
                            <textarea
                              rows={3}
                              value={userAnswers[key] || ''}
                              onChange={(e) => setUserAnswers({ ...userAnswers, [key]: e.target.value })}
                              placeholder="Type or click the mic to speak your answer..."
                              className="w-full bg-slate-950/60 border border-white/10 rounded-xl p-3 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 resize-y"
                            />
                            {speechError && (
                              <p className="text-[11px] text-amber-400">{speechError}</p>
                            )}
                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                onClick={() => handleEvaluate(key, item.question)}
                                disabled={evaluating[key]}
                                className="btn-gradient px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 disabled:opacity-50"
                              >
                                {evaluating[key] ? (
                                  <>
                                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                    Evaluating with AI...
                                  </>
                                ) : (
                                  <>
                                    <Sparkles className="h-3.5 w-3.5" />
                                    Evaluate Answer (STAR Method)
                                  </>
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={() => toggleVoiceInput(key)}
                                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition-all ${
                                  recordingIdx === key
                                    ? 'bg-red-500/20 border-red-500/40 text-red-300 animate-pulse'
                                    : 'bg-slate-900/60 border-white/10 text-slate-300 hover:border-indigo-500/40 hover:text-white'
                                }`}
                              >
                                {recordingIdx === key ? <MicOff className="h-3.5 w-3.5" /> : <Mic className="h-3.5 w-3.5" />}
                                {recordingIdx === key ? 'Stop Recording' : 'Speak Answer'}
                              </button>
                            </div>

                            {evaluations[key] && (
                              <div className="mt-3 bg-slate-950/80 border border-indigo-500/20 p-4 rounded-xl space-y-3">
                                <div className="flex items-center justify-between">
                                  <span className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
                                    <Award className="h-4 w-4 text-indigo-400" /> AI Rating
                                  </span>
                                  <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                                    evaluations[key].score >= 8
                                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                                      : evaluations[key].score >= 5
                                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                                      : 'bg-red-500/20 text-red-300 border border-red-500/30'
                                  }`}>
                                    {evaluations[key].score} / 10
                                  </span>
                                </div>
                                <p className="text-xs text-slate-300 leading-relaxed">{evaluations[key].feedback}</p>
                                {(evaluations[key].grammar !== undefined || evaluations[key].clarity !== undefined) && (
                                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                                    {[
                                      { label: 'Grammar', val: evaluations[key].grammar },
                                      { label: 'Clarity', val: evaluations[key].clarity },
                                      { label: 'Confidence', val: evaluations[key].confidence },
                                      { label: 'Technical', val: evaluations[key].technicalAccuracy }
                                    ].map(metric => (
                                      <div key={metric.label} className="bg-slate-900/70 border border-white/5 rounded-lg p-2 text-center">
                                        <p className="text-[10px] text-slate-500 uppercase tracking-wider">{metric.label}</p>
                                        <p className="text-xs font-bold text-cyan-300 mt-0.5">{metric.val ?? evaluations[key].score}/10</p>
                                      </div>
                                    ))}
                                  </div>
                                )}
                                {evaluations[key].modelAnswer && (
                                  <div className="pt-2 border-t border-white/5">
                                    <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 mb-1">
                                      Recommended STAR Model Answer:
                                    </p>
                                    <p className="text-[11px] text-slate-300 italic bg-white/5 p-2.5 rounded-lg leading-relaxed">
                                      &ldquo;{evaluations[key].modelAnswer}&rdquo;
                                    </p>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* HR Behavioral Questions */}
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h3 className="text-sm font-bold text-white tracking-tight flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-pink-400" />
                HR Behavioral Questions
                <span className="text-[10px] font-medium text-slate-500">({allHrQuestions.length})</span>
              </h3>
              <button
                type="button"
                onClick={handleGenerateHrQuestions}
                disabled={hrLoading}
                className="px-3.5 py-2 rounded-xl bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 text-xs font-semibold hover:bg-indigo-500/20 flex items-center justify-center gap-1.5 disabled:opacity-50 transition-all"
              >
                {hrLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
                {hrLoading ? 'Generating...' : '✨ Generate New HR Questions'}
              </button>
            </div>
            {hrError && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs">{hrError}</div>
            )}

            <div className="space-y-3">
              {allHrQuestions.map((item, idx) => (
                <div key={idx} className="glass-card p-5 rounded-2xl border border-white/5">
                  <div className="flex items-start justify-between gap-2">
                    <button
                      onClick={() => handleHrToggle(idx)}
                      className="flex-1 flex items-center justify-between text-left gap-3"
                    >
                      <div className="flex items-center gap-3">
                        <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-[10px] font-bold shrink-0 ${
                          reviewedHr.includes(idx)
                            ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
                            : 'bg-pink-500/10 border border-pink-500/20 text-pink-400'
                        }`}>
                          {reviewedHr.includes(idx) ? <CheckCircle className="h-3.5 w-3.5" /> : idx + 1}
                        </span>
                        <span className="text-sm font-medium text-slate-200">
                          {item.question}
                          {item.isAi && (
                            <span className="ml-2 text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-indigo-500/15 text-indigo-300 border border-indigo-500/25">
                              AI
                            </span>
                          )}
                        </span>
                      </div>
                      {expandedHr === idx ? (
                        <ChevronUp className="h-4 w-4 text-slate-500 shrink-0" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-slate-500 shrink-0" />
                      )}
                    </button>
                    <BookmarkButton
                      active={isBookmarked(`interview:hr:${item.question}`)}
                      onClick={() => toggleBookmark({
                        itemKey: `interview:hr:${item.question}`,
                        type: 'interview',
                        question: item.question,
                        answer: item.suggestion,
                        difficulty: 'medium',
                        source: 'HR Interview Prep'
                      })}
                    />
                  </div>

                  {expandedHr === idx && (
                    <div className="mt-4 pt-4 border-t border-white/5 space-y-4">
                      {/* Suggestion Box */}
                      <div className="text-xs text-slate-400 leading-relaxed bg-slate-950/20 p-3.5 rounded-xl border border-white/5">
                        <div className="flex items-center gap-2 mb-1.5">
                          <CheckCircle className="h-3.5 w-3.5 text-emerald-400" />
                          <span className="font-bold text-emerald-300 text-[10px] uppercase tracking-wider">Preparation Tip</span>
                        </div>
                        <p className="leading-relaxed">{item.suggestion}</p>
                      </div>

                      {/* Interactive Student Answer Area */}
                      <div className="space-y-2 bg-indigo-950/10 border border-indigo-500/10 p-4 rounded-xl">
                        <label className="text-[11px] font-semibold text-slate-300 flex items-center gap-1.5">
                          <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
                          Practice Your Answer (AI Evaluation)
                        </label>
                        <textarea
                          rows={3}
                          value={userAnswers[idx] || ''}
                          onChange={(e) => setUserAnswers({ ...userAnswers, [idx]: e.target.value })}
                          placeholder="Type or click the mic to speak your answer... e.g., 'In my final-year project, I noticed...'"
                          className="w-full bg-slate-950/60 border border-white/10 rounded-xl p-3 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 resize-y"
                        />
                        {speechError && (
                          <p className="text-[11px] text-amber-400">{speechError}</p>
                        )}
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            onClick={() => handleEvaluate(idx, item.question)}
                            disabled={evaluating[idx]}
                            className="btn-gradient px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 disabled:opacity-50"
                          >
                            {evaluating[idx] ? (
                              <>
                                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                Evaluating with AI...
                              </>
                            ) : (
                              <>
                                <Sparkles className="h-3.5 w-3.5" />
                                Evaluate Answer (STAR Method)
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleVoiceInput(idx)}
                            className={`px-3.5 py-2 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition-all ${
                              recordingIdx === idx
                                ? 'bg-red-500/20 border-red-500/40 text-red-300 animate-pulse'
                                : 'bg-slate-900/60 border-white/10 text-slate-300 hover:border-indigo-500/40 hover:text-white'
                            }`}
                          >
                            {recordingIdx === idx ? <MicOff className="h-3.5 w-3.5" /> : <Mic className="h-3.5 w-3.5" />}
                            {recordingIdx === idx ? 'Stop Recording' : 'Speak Answer'}
                          </button>
                        </div>

                        {/* AI Evaluation Result Card */}
                        {evaluations[idx] && (
                          <div className="mt-3 bg-slate-950/80 border border-indigo-500/20 p-4 rounded-xl space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
                                <Award className="h-4 w-4 text-indigo-400" /> AI Rating
                              </span>
                              <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                                evaluations[idx].score >= 8
                                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                                  : evaluations[idx].score >= 5
                                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                                  : 'bg-red-500/20 text-red-300 border border-red-500/30'
                              }`}>
                                {evaluations[idx].score} / 10
                              </span>
                            </div>

                            <p className="text-xs text-slate-300 leading-relaxed">
                              {evaluations[idx].feedback}
                            </p>

                            {/* 4-Dimension Voice/Text Rubric Scores */}
                            {(evaluations[idx].grammar !== undefined || evaluations[idx].clarity !== undefined) && (
                              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                                {[
                                  { label: 'Grammar', val: evaluations[idx].grammar },
                                  { label: 'Clarity', val: evaluations[idx].clarity },
                                  { label: 'Confidence', val: evaluations[idx].confidence },
                                  { label: 'Technical', val: evaluations[idx].technicalAccuracy }
                                ].map(metric => (
                                  <div key={metric.label} className="bg-slate-900/70 border border-white/5 rounded-lg p-2 text-center">
                                    <p className="text-[10px] text-slate-500 uppercase tracking-wider">{metric.label}</p>
                                    <p className="text-xs font-bold text-cyan-300 mt-0.5">{metric.val ?? evaluations[idx].score}/10</p>
                                  </div>
                                ))}
                              </div>
                            )}

                            {evaluations[idx].strengths?.length > 0 && (
                              <div>
                                <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 mb-1 flex items-center gap-1">
                                  <ThumbsUp className="h-3 w-3" /> Strengths:
                                </p>
                                <ul className="list-disc list-inside text-[11px] text-slate-400 space-y-0.5">
                                  {evaluations[idx].strengths.map((s, sI) => (
                                    <li key={sI}>{s}</li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {evaluations[idx].improvements?.length > 0 && (
                              <div>
                                <p className="text-[10px] font-bold uppercase tracking-wider text-amber-400 mb-1 flex items-center gap-1">
                                  <AlertCircle className="h-3 w-3" /> Areas to Improve:
                                </p>
                                <ul className="list-disc list-inside text-[11px] text-slate-400 space-y-0.5">
                                  {evaluations[idx].improvements.map((imp, impI) => (
                                    <li key={impI}>{imp}</li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {evaluations[idx].modelAnswer && (
                              <div className="pt-2 border-t border-white/5">
                                <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 mb-1">
                                  Recommended STAR Model Answer:
                                </p>
                                <p className="text-[11px] text-slate-300 italic bg-white/5 p-2.5 rounded-lg leading-relaxed">
                                  "{evaluations[idx].modelAnswer}"
                                </p>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Technical Topics */}
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h3 className="text-sm font-bold text-white tracking-tight flex items-center gap-2">
                <Code className="h-4 w-4 text-indigo-400" />
                Core Technical Subjects
              </h3>
              <form onSubmit={handleGenerateCustomTopic} className="flex gap-2 w-full sm:w-auto">
                <input
                  type="text"
                  value={customTopic}
                  onChange={e => setCustomTopic(e.target.value)}
                  placeholder="Any topic (e.g., System Design, React)..."
                  className="flex-1 sm:w-64 px-3 py-1.5 rounded-xl bg-slate-900/70 border border-white/10 focus:border-indigo-500/50 text-xs text-slate-100 placeholder-slate-500 outline-none"
                />
                <button
                  type="submit"
                  disabled={!customTopic.trim() || customLoading}
                  className="px-3 py-1.5 rounded-xl bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 text-xs font-semibold hover:bg-indigo-500/20 flex items-center gap-1.5 disabled:opacity-40 shrink-0"
                >
                  {customLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
                  Generate
                </button>
              </form>
            </div>

            {techError && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs">{techError}</div>
            )}

            {customResults.length > 0 && (
              <div className="glass-card p-5 rounded-2xl border border-indigo-500/25 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-indigo-300 uppercase tracking-wider">
                    AI Interview Questions — {customResults[0].topic}
                  </h4>
                  <button
                    type="button"
                    onClick={() => setCustomResults([])}
                    className="text-[10px] text-slate-500 hover:text-slate-300"
                  >
                    Clear
                  </button>
                </div>
                <div className="space-y-2">
                  {customResults.map((item, idx) => (
                    <div key={idx} className="bg-slate-950/40 border border-white/5 rounded-xl p-3.5 space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-xs font-semibold text-slate-200">{item.name}</p>
                        <BookmarkButton
                          active={isBookmarked(`interview:custom:${item.name}`)}
                          onClick={() => toggleBookmark({
                            itemKey: `interview:custom:${item.name}`,
                            type: 'interview',
                            question: item.name,
                            answer: item.detail,
                            difficulty: 'medium',
                            source: item.topic
                          })}
                        />
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {technicalTopics.map((topic, tIdx) => {
                const TopicIcon = topic.icon;
                const isTopicOpen = expandedTopic === tIdx;
                const mergedConcepts = [...topic.concepts, ...(aiTechConcepts[topic.title] || [])];

                return (
                  <div key={tIdx} className={`glass-card p-5 sm:p-6 rounded-2xl border ${topic.borderColor} transition-all ${
                    exploredTopics.includes(tIdx) ? 'ring-1 ring-emerald-500/20' : ''
                  }`}>
                    <button
                      onClick={() => handleTopicToggle(tIdx)}
                      className="w-full flex items-center justify-between text-left gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={`${topic.bgColor} border ${topic.borderColor} w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${topic.color}`}>
                          <TopicIcon className="h-5 w-5" />
                        </div>
                        <h4 className="font-semibold text-sm text-white truncate">{topic.title}</h4>
                      </div>
                      {isTopicOpen ? (
                        <ChevronUp className="h-4 w-4 text-slate-500 shrink-0" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-slate-500 shrink-0" />
                      )}
                    </button>

                    {isTopicOpen && (
                      <div className="mt-4 pt-4 border-t border-white/5 space-y-2">
                        {mergedConcepts.map((concept, cIdx) => {
                          const isConceptOpen = expandedConcept === `${tIdx}-${cIdx}`;
                          return (
                            <div key={cIdx} className="bg-slate-950/30 border border-white/5 rounded-xl overflow-hidden">
                              <button
                                onClick={() => setExpandedConcept(isConceptOpen ? null : `${tIdx}-${cIdx}`)}
                                className="w-full px-4 py-3 flex items-center justify-between text-left gap-2"
                              >
                                <span className="text-xs font-semibold text-slate-300">
                                  {concept.name}
                                  {concept.isAi && (
                                    <span className="ml-2 text-[9px] uppercase px-1.5 py-0.5 rounded bg-indigo-500/15 text-indigo-300 border border-indigo-500/25">
                                      AI
                                    </span>
                                  )}
                                </span>
                                {isConceptOpen ? (
                                  <ChevronUp className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                                ) : (
                                  <ChevronDown className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                                )}
                              </button>
                              {isConceptOpen && (
                                <div className="px-4 pb-3 text-xs text-slate-400 leading-relaxed border-t border-white/5 pt-2.5 flex items-start justify-between gap-2">
                                  <span>{concept.detail}</span>
                                  <BookmarkButton
                                    active={isBookmarked(`interview:tech:${topic.title}:${concept.name}`)}
                                    onClick={() => toggleBookmark({
                                      itemKey: `interview:tech:${topic.title}:${concept.name}`,
                                      type: 'interview',
                                      question: concept.name,
                                      answer: concept.detail,
                                      difficulty: 'medium',
                                      source: topic.title
                                    })}
                                  />
                                </div>
                              )}
                            </div>
                          );
                        })}

                        <button
                          type="button"
                          onClick={() => handleGenerateTechQuestions(topic.title, topic.title)}
                          disabled={techLoading[topic.title]}
                          className="w-full mt-2 px-3 py-2 rounded-xl bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 text-xs font-semibold hover:bg-indigo-500/20 flex items-center justify-center gap-1.5 disabled:opacity-50 transition-all"
                        >
                          {techLoading[topic.title] ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
                          {techLoading[topic.title] ? 'Generating...' : '✨ Generate More Questions'}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

        </main>
      </div>
    </div>
  );
};

export default InterviewPrep;
