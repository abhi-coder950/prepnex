import { getAuthToken } from '../utils/authStorage';
import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Minus, Send, Trash2, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const WELCOME_MESSAGE = {
  id: 'welcome',
  role: 'assistant',
  content:
    "Hi! I'm **PrepNex AI**. Ask anything about:\n- DSA, C, Java, Python, JavaScript\n- Aptitude shortcuts & formulas\n- DBMS, OS, Networks, OOPs\n- Interview prep & resume advice"
};

function renderInline(text) {
  const parts = String(text).split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-medium text-zinc-50">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          className="px-1 py-0.5 rounded bg-white/[0.06] text-blue-300 font-mono text-[11px]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function FormattedMessage({ content }) {
  const segments = String(content || '').split(/(```[\s\S]*?```)/g);
  return (
    <div className="space-y-2 text-[12.5px] leading-relaxed">
      {segments.map((seg, i) => {
        if (seg.startsWith('```') && seg.endsWith('```')) {
          const inner = seg.slice(3, -3).replace(/^[a-zA-Z0-9_+-]*\n/, '');
          return (
            <pre
              key={i}
              className="p-2.5 rounded-lg bg-[#09090B] border border-white/[0.08] text-zinc-200 font-mono text-[11px] overflow-x-auto whitespace-pre"
            >
              <code>{inner.trim()}</code>
            </pre>
          );
        }

        const lines = seg.split('\n').filter((l, idx, arr) => l.trim() !== '' || (idx > 0 && idx < arr.length - 1));
        return (
          <div key={i} className="space-y-1">
            {lines.map((line, j) => {
              const trimmed = line.trim();
              if (!trimmed) return <div key={j} className="h-1" />;
              if (/^[-*•]\s+/.test(trimmed)) {
                return (
                  <div key={j} className="flex items-start gap-2 pl-0.5">
                    <span className="text-zinc-500 mt-0.5">—</span>
                    <span className="flex-1">{renderInline(trimmed.replace(/^[-*•]\s+/, ''))}</span>
                  </div>
                );
              }
              return <p key={j}>{renderInline(trimmed)}</p>;
            })}
          </div>
        );
      })}
    </div>
  );
}

const DoubtSolverChat = () => {
  const { apiUrl } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen, messages, loading]);

  const handleClear = () => {
    setMessages([WELCOME_MESSAGE]);
    setInput('');
  };

  const handleSend = async () => {
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    const userMsg = { id: `u-${Date.now()}`, role: 'user', content: trimmed };
    const nextHistory = [...messages.filter(m => m.id !== 'welcome'), userMsg].slice(-10);
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const token = getAuthToken();
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 30000);

      const res = await fetch(`${apiUrl}/ai/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify({
          message: trimmed,
          history: nextHistory.slice(0, -1).map(({ role, content }) => ({ role, content }))
        }),
        signal: controller.signal
      });
      clearTimeout(timeoutId);

      const data = await res.json();
      if (!res.ok || !data.success || !data.reply) {
        throw new Error(data.message || 'Could not reach AI right now. Please try again.');
      }

      setMessages(prev => [
        ...prev,
        { id: `a-${Date.now()}`, role: 'assistant', content: data.reply }
      ]);
    } catch (err) {
      const msg =
        err.name === 'AbortError'
          ? 'Request timed out. The server may be waking up — please try again.'
          : err.message || 'Something went wrong. Please try again.';
      setMessages(prev => [
        ...prev,
        { id: `e-${Date.now()}`, role: 'assistant', content: msg, isError: true }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 flex flex-col items-end gap-2.5">
      {isOpen && (
        <div className="w-[calc(100vw-2rem)] sm:w-[380px] h-[min(500px,74vh)] bg-[#0E0F12] border border-white/[0.1] rounded-xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.8)] flex flex-col overflow-hidden">
          {/* Header */}
          <div className="px-4 h-12 bg-[#111216] border-b border-white/[0.07] flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              <h3 className="text-[13px] font-medium text-zinc-100">AI Doubt Solver</h3>
              <span className="text-[10px] font-mono text-zinc-500 border border-white/[0.07] px-1.5 py-0.5 rounded">
                BETA
              </span>
            </div>
            <div className="flex items-center gap-0.5">
              <button
                type="button"
                onClick={handleClear}
                title="Clear conversation"
                className="p-1.5 rounded-md text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.05] transition-colors"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Minimize"
                className="p-1.5 rounded-md text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.05] transition-colors"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Close"
                className="p-1.5 rounded-md text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.05] transition-colors"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map(msg => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[86%] px-3 py-2 rounded-lg ${
                    msg.role === 'user'
                      ? 'bg-zinc-100 text-zinc-950 font-medium'
                      : msg.isError
                        ? 'bg-rose-500/10 border border-rose-500/20 text-rose-300'
                        : 'bg-[#14161B] border border-white/[0.07] text-zinc-200'
                  }`}
                >
                  {msg.role === 'user' ? (
                    <p className="text-[12.5px] leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                  ) : (
                    <FormattedMessage content={msg.content} />
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="px-3 py-2 rounded-lg bg-[#14161B] border border-white/[0.07] text-zinc-400 text-xs flex items-center gap-2">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-zinc-300" />
                  <span>Thinking…</span>
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Input */}
          <div className="p-3 border-t border-white/[0.07] bg-[#111216]">
            <div className="flex items-end gap-2">
              <textarea
                ref={inputRef}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                rows={1}
                placeholder="Ask a doubt… (Enter to send)"
                className="flex-1 resize-none max-h-24 bg-[#09090B] border border-white/[0.09] focus:border-blue-500/60 rounded-lg px-3 py-2 text-[12.5px] text-zinc-100 placeholder:text-zinc-500 outline-none transition-colors"
              />
              <button
                type="button"
                onClick={handleSend}
                disabled={!input.trim() || loading}
                title="Send"
                className="p-2 rounded-lg bg-zinc-50 hover:bg-zinc-200 text-zinc-950 disabled:opacity-35 disabled:cursor-not-allowed transition-colors shrink-0"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen(prev => !prev)}
        aria-label="Toggle AI Doubt Solver"
        title="AI Doubt Solver"
        className="h-10 px-3.5 rounded-full bg-[#14161B] hover:bg-[#1B1E24] text-zinc-100 border border-white/[0.12] hover:border-white/[0.2] shadow-[0_8px_24px_rgba(0,0,0,0.5)] flex items-center gap-2 text-xs font-medium transition-colors"
      >
        {isOpen ? (
          <X className="h-4 w-4 text-zinc-300" />
        ) : (
          <>
            <MessageSquare className="h-3.5 w-3.5 text-blue-400" strokeWidth={1.85} />
            <span className="hidden sm:inline">Ask AI</span>
          </>
        )}
      </button>
    </div>
  );
};

export default DoubtSolverChat;
