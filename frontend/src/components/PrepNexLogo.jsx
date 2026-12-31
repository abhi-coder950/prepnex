import React from 'react';

const SIZE_MAP = {
  xs: {
    box: 'w-5 h-5 rounded-[5px]',
    svg: 'w-3.5 h-3.5',
    text: 'text-xs',
    gap: 'gap-2',
  },
  sm: {
    box: 'w-6 h-6 rounded-[6px]',
    svg: 'w-4 h-4',
    text: 'text-[15px]',
    gap: 'gap-2',
  },
  md: {
    box: 'w-7 h-7 rounded-[7px]',
    svg: 'w-[18px] h-[18px]',
    text: 'text-[16px]',
    gap: 'gap-2',
  },
  lg: {
    box: 'w-8 h-8 rounded-lg',
    svg: 'w-5 h-5',
    text: 'text-lg',
    gap: 'gap-2.5',
  },
  xl: {
    box: 'w-12 h-12 rounded-xl',
    svg: 'w-7 h-7',
    text: 'text-2xl sm:text-3xl',
    gap: 'gap-3',
  },
};

export const PrepNexMark = ({ className = 'w-6 h-6 rounded-[6px]', svgClassName = 'w-4 h-4' }) => (
  <div
    className={`${className} bg-gradient-to-br from-[#1E1B4B] to-[#1D4ED8]/85 border border-white/[0.16] flex items-center justify-center shrink-0`}
    aria-hidden="true"
  >
    <svg viewBox="0 0 24 24" fill="none" className={svgClassName}>
      <path
        d="M6.5 18.5V7C6.5 6.17 7.17 5.5 8 5.5H13.6C16.05 5.5 18 7.35 18 9.65C18 11.95 16.05 13.8 13.6 13.8H9.5"
        stroke="white"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.5 18.5L18.2 12.8M18.2 12.8H14.8M18.2 12.8V16.2"
        stroke="#7DD3FC"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);

const PrepNexLogo = ({
  size = 'md',
  showSubtitle = false,
  subtitle = 'Placement OS',
  stacked = false,
  className = '',
}) => {
  const s = SIZE_MAP[size] || SIZE_MAP.md;

  return (
    <div
      className={`inline-flex ${stacked ? 'flex-col items-center text-center' : 'items-center'} ${s.gap} select-none ${className}`}
    >
      <PrepNexMark className={s.box} svgClassName={s.svg} />
      <div className={stacked ? 'text-center' : 'leading-none'}>
        <span className={`${s.text} font-semibold tracking-[-0.03em] text-zinc-50 block`}>
          PrepNex
        </span>
        {showSubtitle && (
          <p className="text-[11px] text-zinc-500 mt-1 font-normal tracking-normal">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};

export default PrepNexLogo;
