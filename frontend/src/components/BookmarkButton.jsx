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
    className={`p-1.5 rounded-md border transition-colors shrink-0 ${
      active
        ? 'bg-blue-500/10 border-blue-500/30 text-blue-400'
        : 'bg-transparent border-white/[0.08] text-zinc-500 hover:text-zinc-200 hover:border-white/[0.16]'
    } ${className}`}
  >
    <Bookmark className={`h-3.5 w-3.5 ${active ? 'fill-current' : ''}`} strokeWidth={1.75} />
  </button>
);

export default BookmarkButton;
