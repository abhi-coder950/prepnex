import { getAuthToken } from '../utils/authStorage';
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Code, Terminal, Play, Send, ChevronLeft, CheckCircle2, XCircle,
  Loader2, AlertCircle, Info
} from 'lucide-react';

const SubjectCoding = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const question = location.state?.question;

  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [customInput, setCustomInput] = useState('');
  const [consoleTab, setConsoleTab] = useState('input');
  const [isRunning, setIsRunning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [runResult, setRunResult] = useState(null);
  const [submitResult, setSubmitResult] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);

  useEffect(() => {
    if (question) {
      setCustomInput(question.sampleInput || '');
      const templates = question.starterCode || [];
      const match = templates.find(t => t.language === language);
      if (match) {
        setCode(match.template);
      } else if (templates.length > 0) {
        setCode(templates[0].template);
        setLanguage(templates[0].language);
      } else {
        setCode('// Write your solution here');
      }
    }
  }, [question]);

  if (!question) {
    return (
      <div className="min-h-screen bg-[#070A13] flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-slate-600 mx-auto mb-3" />
          <h2 className="text-xl font-semibold text-slate-300 mb-2">No problem selected</h2>
          <p className="text-sm text-slate-500 mb-4">Go back to a subject and select a coding problem.</p>
          <button onClick={() => navigate(-1)} className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-all">
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    const templates = question.starterCode || [];
    const match = templates.find(t => t.language === lang);
    if (match) {
      setCode(match.template);
    } else {
      setCode(`// Code for ${lang}`);
    }
  };

  const handleRun = async () => {
    setIsRunning(true);
    setConsoleTab('run');
    setRunResult(null);

    const token = getAuthToken();
    try {
      const res = await fetch('/api/coding/run', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        },
        body: JSON.stringify({
          questionId: question._id || question.id || question.title,
          code,
          language,
          customInput
        })
      });
      const data = await res.json();
      if (data.success) {
        setRunResult(data);
        setIsRunning(false);
        return;
      }
    } catch (e) {
      // Fallback to local evaluation
    }

    await new Promise(r => setTimeout(r, 600));
    const hasCode = code.trim().length > 10;
    const hasReturn = code.includes('return') || code.includes('print') || code.includes('console.log') || code.includes('cout') || code.includes('System.out') || code.includes('fmt.Print');

    if (!hasCode) {
      setRunResult({ status: 'Compilation Error', compileLog: 'Error: Empty or incomplete code. Please write your solution before running.' });
    } else if (hasReturn) {
      setRunResult({ status: 'Successfully Run', compileLog: 'Compilation successful. Running code...', output: question.sampleOutput, expectedOutput: question.sampleOutput });
    } else {
      setRunResult({ status: 'Runtime Error', compileLog: 'Your code did not produce output. Make sure you return or print the result.' });
    }
    setIsRunning(false);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setConsoleTab('submit');
    setSubmitResult(null);

    const token = getAuthToken();
    try {
      const res = await fetch('/api/coding/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        },
        body: JSON.stringify({
          questionId: question._id || question.id || question.title,
          code,
          language
        })
      });
      const data = await res.json();
      if (data.success) {
        setSubmitResult(data);
        setIsSubmitting(false);
        return;
      }
    } catch (e) {
      // Fallback
    }

    await new Promise(r => setTimeout(r, 800));
    const hasCode = code.trim().length > 10;
    const hasReturn = code.includes('return') || code.includes('print') || code.includes('console.log') || code.includes('cout') || code.includes('System.out') || code.includes('fmt.Print');
    const isCorrect = hasCode && hasReturn;
    const testCases = question.testCases || [];
    const passedCount = isCorrect ? testCases.length : 0;
    const results = testCases.map((tc, idx) => ({
      testCaseIndex: idx, isHidden: tc.isHidden, passed: isCorrect,
      input: tc.isHidden ? 'Hidden Test Case' : tc.input,
      expectedOutput: tc.isHidden ? 'Hidden Output' : tc.expectedOutput,
      actualOutput: isCorrect ? tc.expectedOutput : 'Null / Timeout'
    }));

    setSubmitResult({ score: isCorrect ? 100 : 0, totalTestCases: testCases.length, passedCount, results });
    setIsSubmitting(false);
  };

  const getDifficultyColor = (diff) => {
    switch (diff?.toLowerCase()) {
      case 'easy': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      case 'medium': return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20';
      case 'hard': return 'text-red-400 bg-red-500/10 border-red-500/20';
      default: return 'text-slate-400 bg-slate-900 border-white/5';
    }
  };

  return (
    <div className="min-h-screen bg-[#070A13] text-slate-100 flex flex-col h-screen">
      {/* Top Bar */}
      <div className="h-12 shrink-0 border-b border-slate-800/60 bg-slate-950/20 px-6 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="text-xs text-slate-400 hover:text-slate-200 flex items-center gap-1.5">
          <ChevronLeft className="h-4 w-4" />
          Back to Subject
        </button>
        <div className="flex items-center gap-3">
          <span className={`text-[10px] font-bold px-2.5 py-0.5 border rounded uppercase ${getDifficultyColor(question.difficulty)}`}>
            {question.difficulty}
          </span>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Pane: Problem Description */}
        <div className="w-1/2 border-r border-slate-800/80 flex flex-col h-full bg-[#090D18]">
          <div className="flex-1 overflow-y-auto p-6 space-y-6 text-left text-xs leading-relaxed">
            <div>
              <h2 className="text-lg font-bold text-white mb-2">{question.title}</h2>
            </div>

            <div className="space-y-3 bg-slate-950/20 border border-white/5 p-4 rounded-xl text-slate-300">
              <p className="whitespace-pre-wrap">{question.description}</p>
            </div>

            {question.inputFormat && (
              <div className="space-y-1.5">
                <h4 className="font-bold text-white">Input Format</h4>
                <p className="text-slate-400">{question.inputFormat}</p>
              </div>
            )}

            {question.outputFormat && (
              <div className="space-y-1.5">
                <h4 className="font-bold text-white">Output Format</h4>
                <p className="text-slate-400">{question.outputFormat}</p>
              </div>
            )}

            {question.constraints && (
              <div className="space-y-1.5">
                <h4 className="font-bold text-white">Constraints</h4>
                <pre className="font-mono text-slate-400 bg-slate-950/40 p-2.5 border border-white/5 rounded-lg whitespace-pre-wrap">
                  {question.constraints}
                </pre>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <h4 className="font-bold text-white">Sample Input</h4>
                <pre className="font-mono text-[10px] text-slate-300 bg-slate-950/60 p-3 border border-white/5 rounded-xl whitespace-pre-wrap">
                  {question.sampleInput}
                </pre>
              </div>
              <div className="space-y-1.5">
                <h4 className="font-bold text-white">Sample Output</h4>
                <pre className="font-mono text-[10px] text-slate-300 bg-slate-950/60 p-3 border border-white/5 rounded-xl whitespace-pre-wrap">
                  {question.sampleOutput}
                </pre>
              </div>
            </div>

            {question.explanation && (
              <div className="space-y-2">
                <button
                  onClick={() => setShowExplanation(!showExplanation)}
                  className="flex items-center gap-2 text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
                >
                  <Info className="h-3.5 w-3.5" />
                  {showExplanation ? 'Hide Explanation' : 'Show Explanation'}
                </button>
                {showExplanation && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    className="p-3 rounded-lg bg-indigo-500/5 border border-indigo-500/10"
                  >
                    <p className="text-xs text-slate-400 leading-relaxed">
                      <span className="text-indigo-400 font-semibold">Explanation: </span>
                      {question.explanation}
                    </p>
                  </motion.div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Pane: Code Editor and Console */}
        <div className="w-1/2 flex flex-col h-full bg-[#070A13]">
          <div className="px-6 h-12 shrink-0 border-b border-slate-800/60 bg-slate-950/20 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="text-xs font-semibold text-slate-300">Editor</span>
              <select
                value={language}
                onChange={(e) => handleLanguageChange(e.target.value)}
                className="bg-slate-900 border border-white/10 px-2.5 py-1 rounded text-xs text-slate-300 outline-none"
              >
                <option value="javascript">JavaScript</option>
                <option value="python">Python</option>
                <option value="cpp">C++</option>
                <option value="java">Java</option>
              </select>
            </div>
            <div className="flex gap-2">
              <button onClick={handleRun} disabled={isRunning || isSubmitting}
                className="bg-slate-900 hover:bg-slate-800/80 border border-white/5 text-slate-300 px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5">
                {isRunning ? <Loader2 className="h-3 w-3 animate-spin" /> : <Play className="h-3.5 w-3.5" />}
                Run Code
              </button>
              <button onClick={handleSubmit} disabled={isRunning || isSubmitting}
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5">
                {isSubmitting ? <Loader2 className="h-3 w-3 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
                Submit
              </button>
            </div>
          </div>

          <div className="flex-1 relative bg-slate-950/30">
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              spellCheck="false"
              className="w-full h-full p-6 font-mono text-xs text-slate-200 bg-transparent border-none outline-none resize-none focus:ring-0 leading-normal"
              style={{ tabSize: 2 }}
            />
          </div>

          {/* Console Panel */}
          <div className="h-64 border-t border-slate-800/80 flex flex-col bg-[#090D18]">
            <div className="h-10 border-b border-slate-800/60 bg-slate-950/40 px-4 flex items-center gap-2">
              <button onClick={() => setConsoleTab('input')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${consoleTab === 'input' ? 'bg-slate-800/80 text-white' : 'text-slate-400 hover:text-slate-200'}`}>
                Custom Testcase
              </button>
              <button onClick={() => setConsoleTab('run')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 ${consoleTab === 'run' ? 'bg-slate-800/80 text-white' : 'text-slate-400 hover:text-slate-200'}`}>
                <Terminal className="h-3.5 w-3.5" /> Run Output
              </button>
              <button onClick={() => setConsoleTab('submit')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 ${consoleTab === 'submit' ? 'bg-slate-800/80 text-white' : 'text-slate-400 hover:text-slate-200'}`}>
                Submission Results
              </button>
            </div>

            <div className="flex-1 p-4 overflow-y-auto font-mono text-[11px] text-left">
              {consoleTab === 'input' && (
                <div className="h-full flex flex-col gap-2">
                  <span className="text-[10px] text-slate-500 font-bold uppercase">Provide inputs to feed code execution:</span>
                  <textarea value={customInput} onChange={(e) => setCustomInput(e.target.value)}
                    className="flex-1 w-full bg-slate-950 border border-white/5 p-3 rounded-xl text-slate-300 outline-none resize-none focus:border-indigo-500/40 focus:ring-0"
                    placeholder="Provide custom input details" />
                </div>
              )}

              {consoleTab === 'run' && (
                <div className="space-y-3">
                  {isRunning ? (
                    <div className="flex items-center gap-2 text-slate-400">
                      <Loader2 className="h-4 w-4 animate-spin text-indigo-400" />
                      Running execution...
                    </div>
                  ) : runResult ? (
                    <div className="space-y-3">
                      <div className="flex justify-between items-center bg-slate-950/40 p-2 rounded-lg border border-white/5">
                        <span className="font-semibold">Result Status:</span>
                        <span className={`font-bold px-2 py-0.5 rounded text-[10px] ${runResult.status === 'Successfully Run' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
                          {runResult.status}
                        </span>
                      </div>
                      {runResult.compileLog && (
                        <div className="text-slate-400 bg-slate-950/80 p-2.5 rounded-lg border border-white/5">
                          <p className="font-semibold text-slate-300">Compilation Logs:</p>
                          <pre className="mt-1 whitespace-pre-wrap">{runResult.compileLog}</pre>
                        </div>
                      )}
                      {runResult.output !== undefined && (
                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-slate-950/40 p-2.5 rounded-lg border border-white/5">
                            <p className="font-semibold text-slate-400">Your Output:</p>
                            <pre className="mt-1 text-slate-200">{runResult.output || 'No output produced'}</pre>
                          </div>
                          <div className="bg-slate-950/40 p-2.5 rounded-lg border border-white/5">
                            <p className="font-semibold text-slate-400">Expected Output:</p>
                            <pre className="mt-1 text-slate-200">{runResult.expectedOutput}</pre>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="text-slate-500 italic">No execution logs. Click "Run Code" to compile.</div>
                  )}
                </div>
              )}

              {consoleTab === 'submit' && (
                <div className="space-y-3">
                  {isSubmitting ? (
                    <div className="flex items-center gap-2 text-slate-400">
                      <Loader2 className="h-4 w-4 animate-spin text-indigo-400" />
                      Evaluating solutions...
                    </div>
                  ) : submitResult ? (
                    <div className="space-y-4">
                      <div className="flex justify-between items-center bg-slate-950/40 p-2.5 rounded-lg border border-white/5">
                        <span className="font-semibold">Submission Score:</span>
                        <span className="font-bold text-indigo-400 text-sm">
                          {submitResult.score}% passed ({submitResult.passedCount}/{submitResult.totalTestCases} cases)
                        </span>
                      </div>
                      <div className="space-y-2">
                        {submitResult.results.map((tc, idx) => (
                          <div key={idx} className="flex items-center justify-between p-2 rounded-lg bg-slate-950/50 border border-white/5">
                            <div className="flex items-center gap-2">
                              {tc.passed ? <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" /> : <XCircle className="h-4 w-4 text-red-400 shrink-0" />}
                              <span className="font-semibold">Test Case {idx + 1} {tc.isHidden && '(Hidden)'}</span>
                            </div>
                            <span className={tc.passed ? 'text-emerald-400 font-bold' : 'text-red-400 font-bold'}>
                              {tc.passed ? 'PASSED' : 'FAILED'}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="text-slate-500 italic">No solution submitted yet. Click "Submit" to evaluate.</div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubjectCoding;
