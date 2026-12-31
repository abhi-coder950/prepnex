import React from 'react';
import { useAuth } from '../context/AuthContext';

const Navbar = ({ title }) => {
  const { user } = useAuth();

  const formatDate = () =>
    new Date().toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });

  return (
    <header className="fixed top-0 right-0 left-0 lg:left-60 z-20 h-14 bg-[#09090B]/90 backdrop-blur-md border-b border-white/[0.06] flex items-center justify-between pl-14 pr-4 lg:px-8">
      <div className="flex items-center gap-3 min-w-0">
        <h1 className="font-medium text-sm text-zinc-100 truncate tracking-[-0.01em]">
          {title}
        </h1>
        <span className="hidden sm:inline-block w-px h-3.5 bg-white/[0.08]" />
        <span className="hidden sm:inline-block text-xs text-zinc-500 truncate">
          {formatDate()}
        </span>
      </div>

      {user && user.role === 'student' && (
        <div className="hidden md:flex items-center gap-2">
          {user.academicDetails?.course && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium text-zinc-400 bg-white/[0.03] border border-white/[0.07]">
              <span className="text-zinc-200">{user.academicDetails.course}</span>
              <span className="text-zinc-600">·</span>
              <span className="tabular-nums">{user.academicDetails.graduationYear || '2026'}</span>
            </span>
          )}
          {user.academicDetails?.cgpa > 0 && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium text-zinc-400 bg-white/[0.03] border border-white/[0.07] tabular-nums">
              CGPA <span className="text-zinc-100 font-semibold">{user.academicDetails.cgpa.toFixed(2)}</span>
            </span>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
