import React from 'react';
import { GraduationCap } from 'lucide-react';

const SIZE_MAP = {
  sm: {
    box: 'w-7 h-7 rounded-lg',
    icon: 'h-4 w-4',
    text: 'text-base',
    gap: 'gap-2'
  },
  md: {
    box: 'w-8 h-8 rounded-xl',
    icon: 'h-4.5 w-4.5',
    text: 'text-lg',
    gap: 'gap-2.5'
  },
  lg: {
    box: 'w-10 h-10 rounded-xl',
    icon: 'h-5 w-5',
    text: 'text-2xl',
    gap: 'gap-3'
  },
  xl: {
    box: 'w-24 h-24 sm:w-28 sm:h-28 rounded-3xl',
    icon: 'h-12 w-12 sm:h-14 sm:w-14',
    text: 'text-4xl sm:text-6xl',
    gap: 'gap-4'
  }
};

const PrepNexLogo = ({
  size = 'md',
  showSubtitle = false,
  subtitle = 'Practice. Prepare. Perform.',
  stacked = false,
  className = ''
}) => {
  const s = SIZE_MAP[size] || SIZE_MAP.md;

  return (
    <div
      className={`inline-flex ${stacked ? 'flex-col items-center text-center' : 'items-center'} ${s.gap} select-none ${className}`}
    >
      <div
        className={`${s.box} bg-indigo-600/15 border border-indigo-500/30 flex items-center justify-center shrink-0 shadow-sm shadow-indigo-950/50`}
      >
        <GraduationCap className={`${s.icon} text-indigo-400`} />
      </div>
      <div className={stacked ? 'text-center' : 'leading-tight'}>
        <span className={`${s.text} font-extrabold tracking-tight text-white block`}>
          Prep<span className="text-indigo-400">Nex</span>
        </span>
        {showSubtitle && (
          <p className="text-[9px] text-slate-500 tracking-wide mt-0.5">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};

export default PrepNexLogo;
