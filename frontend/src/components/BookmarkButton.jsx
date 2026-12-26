import React from 'react';
import { Bookmark } from 'lucide-react';

const BookmarkButton = ({ active = false, onClick, className = '' }) => (
  <button
    type="button"
    onClick={e => {
      e.stopPropagation();
      onClick?.();
    }}
    title={active ? 'Remove bookmark' : 'Save for later'}
    aria-label={active ? 'Remove bookmark' : 'Save for later'}
    className={`p-1.5 rounded-lg border transition-all shrink-0 ${
      active
        ? 'bg-amber-500/15 border-amber-500/30 text-amber-400'
        : 'bg-slate-900/40 border-white/5 text-slate-500 hover:text-slate-200 hover:border-white/15'
    } ${className}`}
  >
    <Bookmark className={`h-3.5 w-3.5 ${active ? 'fill-current' : ''}`} />
  </button>
);

export default BookmarkButton;
