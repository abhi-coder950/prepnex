import React, { useState, useMemo } from 'react';
import { Bookmark, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import BackButton from '../components/BackButton';
import { useBookmarks } from '../hooks/useBookmarks';

const FILTERS = [
  { id: 'all', label: 'All Saved' },
  { id: 'mcq', label: 'MCQs' },
  { id: 'practice', label: 'Practice' },
  { id: 'coding', label: 'Coding' },
  { id: 'interview', label: 'Interview' }
];

const SavedQuestions = () => {
  const { bookmarks, loading, removeBookmark } = useBookmarks();
  const [filter, setFilter] = useState('all');
  const [expandedId, setExpandedId] = useState(null);

  const filtered = useMemo(() => {
    if (filter === 'all') return bookmarks;
    return bookmarks.filter(b => b.type === filter);
  }, [bookmarks, filter]);

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100 flex">
      <Sidebar />
      <div className="flex-1 pl-0 lg:pl-60 pt-14 w-full min-w-0 overflow-x-hidden">
        <Navbar title="Saved Questions" />
        <main className="p-6 sm:p-8 max-w-5xl mx-auto space-y-6">
          <BackButton fallbackTo="/dashboard" label="Back" />

          <div className="glass-card rounded-2xl border border-white/[0.06] p-6 flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-500/25 flex items-center justify-center">
              <Bookmark className="h-5 w-5 text-amber-400 fill-current" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">Saved Questions & Weak-Area Revision</h1>
              <p className="text-xs text-zinc-400">
                {bookmarks.length} bookmarked item{bookmarks.length === 1 ? '' : 's'} synced to your account for quick revision before exams.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map(f => {
              const count = f.id === 'all' ? bookmarks.length : bookmarks.filter(b => b.type === f.id).length;
              return (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-medium border transition-all ${
                    filter === f.id
                      ? 'bg-blue-500/10 border-blue-500/30 text-white'
                      : 'bg-[#111216] border-white/[0.06] text-zinc-400 hover:border-white/15'
                  }`}
                >
                  {f.label} ({count})
                </button>
              );
            })}
          </div>

          {loading ? (
            <div className="text-center py-12 text-xs text-zinc-400">Loading saved questions...</div>
          ) : filtered.length === 0 ? (
            <div className="glass-card rounded-2xl border border-white/[0.06] p-12 text-center space-y-2">
              <Bookmark className="h-8 w-8 text-zinc-600 mx-auto" />
              <p className="text-sm text-zinc-300 font-medium">No saved questions yet</p>
              <p className="text-xs text-zinc-500">Click the bookmark icon on any MCQ, Practice, Coding, or Interview question to save it here.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map(item => {
                const isOpen = expandedId === item._id;
                return (
                  <div key={item._id} className="glass-card rounded-xl border border-white/[0.06] p-5 space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/20 uppercase font-semibold">
                            {item.type}
                          </span>
                          {item.source && (
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800/70 text-zinc-400">
                              {item.source}
                            </span>
                          )}
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#111216] text-zinc-400 border border-white/[0.06]">
                            {item.difficulty}
                          </span>
                        </div>
                        {item.title && <h3 className="text-sm font-semibold text-white">{item.title}</h3>}
                        <p className="text-sm text-zinc-200">{item.question}</p>
                      </div>
                      <button
                        onClick={() => removeBookmark(item._id, item.itemKey)}
                        title="Remove saved question"
                        className="p-1.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 shrink-0"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <button
                      onClick={() => setExpandedId(isOpen ? null : item._id)}
                      className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1"
                    >
                      {isOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                      {isOpen ? 'Hide Answer' : 'Show Answer / Explanation'}
                    </button>

                    {isOpen && (
                      <div className="p-3 rounded-lg bg-white/[0.03] border border-white/[0.08] text-xs text-zinc-300 space-y-1.5 leading-relaxed">
                        {item.answer && <p><span className="font-semibold text-blue-300">Answer: </span>{item.answer}</p>}
                        {item.explanation && <p><span className="font-semibold text-blue-300">Explanation: </span>{item.explanation}</p>}
                      </div>
                    )}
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

export default SavedQuestions;
