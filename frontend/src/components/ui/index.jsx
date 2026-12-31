import React from 'react';

export const PageHeader = ({ title, description, badge, actions, className = '' }) => (
  <div className={`flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-white/[0.06] ${className}`}>
    <div className="min-w-0">
      {badge && (
        <div className="inline-flex items-center gap-1.5 px-2 py-0.5 mb-2.5 rounded-md border border-white/[0.08] bg-white/[0.03] text-[11px] font-medium text-zinc-400">
          {badge}
        </div>
      )}
      <h1 className="text-xl sm:text-2xl font-semibold tracking-[-0.025em] text-zinc-50 leading-tight">
        {title}
      </h1>
      {description && (
        <p className="text-sm text-zinc-400 mt-1 max-w-2xl leading-relaxed">
          {description}
        </p>
      )}
    </div>
    {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
  </div>
);

export const SectionCard = ({ children, className = '', padding = 'p-5' }) => (
  <div className={`bg-[#111216] border border-white/[0.08] rounded-xl ${padding} ${className}`}>
    {children}
  </div>
);

export const StatTile = ({ label, value, meta, icon: Icon, onClick, className = '' }) => {
  const Comp = onClick ? 'button' : 'div';
  return (
    <Comp
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      className={`text-left bg-[#111216] border border-white/[0.08] rounded-xl p-4 transition-colors duration-150 ${
        onClick ? 'hover:bg-[#15171C] hover:border-white/[0.14] cursor-pointer' : ''
      } ${className}`}
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="text-xs font-medium text-zinc-400 truncate">{label}</span>
        {Icon && <Icon className="h-3.5 w-3.5 text-zinc-500 shrink-0" />}
      </div>
      <div className="text-2xl font-semibold tracking-[-0.02em] text-zinc-50 tabular-nums leading-none">
        {value}
      </div>
      {meta && (
        <p className="text-[11px] text-zinc-500 mt-2 truncate">{meta}</p>
      )}
    </Comp>
  );
};

export const StatusBadge = ({ children, tone = 'neutral', className = '' }) => {
  const tones = {
    neutral: 'bg-white/[0.04] text-zinc-300 border-white/[0.08]',
    blue: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    emerald: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    amber: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    rose: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
  };
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium border ${tones[tone] || tones.neutral} ${className}`}>
      {children}
    </span>
  );
};
