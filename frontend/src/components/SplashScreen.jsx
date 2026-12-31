import React, { useEffect, useState, useId } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SPLASH_KEY = 'prepnex_splash_shown';

const WATERMARK_ROWS = [
  { text: 'DSA · APTITUDE · CODING · INTERVIEWS · ALGORITHMS · ', dir: -1, duration: 28 },
  { text: 'RESUME AI · SYSTEM DESIGN · PLACEMENTS · SQL · OOPS · ', dir: 1, duration: 32 },
  { text: 'ALGORITHMS · MOCK TESTS · CODING · DSA · CAREERS · ', dir: -1, duration: 30 },
  { text: 'PLACEMENTS · INTERVIEWS · APTITUDE · RESUME AI · DESIGN · ', dir: 1, duration: 34 },
];

const SplashScreen = () => {
  const uid = useId().replace(/:/g, '');
  const tileId = `${uid}-tile`;
  const sheenId = `${uid}-sheen`;
  const bowlId = `${uid}-bowl`;
  const stemId = `${uid}-stem`;

  const [visible, setVisible] = useState(() => {
    try {
      return !sessionStorage.getItem(SPLASH_KEY);
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!visible) return;
    try {
      sessionStorage.setItem(SPLASH_KEY, '1');
    } catch {
      // ignore storage errors
    }

    const timer = setTimeout(() => setVisible(false), 2450);
    return () => clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="prepnex-splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.035 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] bg-[#09090B] flex items-center justify-center overflow-hidden select-none px-6"
        >
          {/* Ambient obsidian / indigo / sky-blue radial lighting */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 65% 55% at 50% 48%, rgba(56, 189, 248, 0.11), rgba(99, 102, 241, 0.065) 45%, transparent 74%)',
            }}
          />

          {/* Faint oversized tech & placement background watermarks */}
          <div
            aria-hidden="true"
            className="absolute inset-0 flex flex-col justify-between py-6 sm:py-8 pointer-events-none overflow-hidden opacity-[0.042] -rotate-6 scale-125"
          >
            {WATERMARK_ROWS.map((row, idx) => (
              <div key={idx} className="whitespace-nowrap overflow-hidden">
                <motion.div
                  initial={{ x: row.dir === -1 ? '0%' : '-25%' }}
                  animate={{ x: row.dir === -1 ? '-12%' : '-13%' }}
                  transition={{ duration: row.duration, ease: 'linear' }}
                  className="inline-block text-5xl sm:text-7xl lg:text-8xl font-bold tracking-[0.06em] text-zinc-100 uppercase will-change-transform"
                >
                  {row.text.repeat(3)}
                </motion.div>
              </div>
            ))}
          </div>

          {/* Soft radial vignette so center logo stays razor sharp */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at center, rgba(9, 9, 11, 0.15) 0%, rgba(9, 9, 11, 0.72) 55%, rgba(9, 9, 11, 0.96) 90%)',
            }}
          />

          {/* Center Brand Reveal Stage */}
          <div className="relative z-10 flex flex-col items-center">
            {/* Soft breathing glow pulse behind the logo tile */}
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{
                scale: [0.85, 1.18, 1.05],
                opacity: [0, 0.55, 0.3],
              }}
              transition={{ duration: 1.8, delay: 0.45, ease: 'easeOut' }}
              className="absolute -top-3 w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-sky-400/25 blur-3xl pointer-events-none"
            />

            {/* Animated Layered Ribbon "P" Mark */}
            <motion.div
              initial={{ scale: 0.84, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden shadow-[0_12px_40px_-10px_rgba(0,0,0,0.85)]"
            >
              <svg viewBox="0 0 64 64" fill="none" className="w-full h-full block">
                <defs>
                  <linearGradient id={tileId} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#111827" />
                    <stop offset="55%" stopColor="#0B1120" />
                    <stop offset="100%" stopColor="#070A12" />
                  </linearGradient>
                  <linearGradient id={sheenId} x1="32" y1="0" x2="32" y2="28" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id={bowlId} x1="20" y1="14" x2="48" y2="39" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#6366F1" />
                    <stop offset="55%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#22D3EE" />
                  </linearGradient>
                  <linearGradient id={stemId} x1="17" y1="50" x2="38" y2="14" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#4F46E5" />
                    <stop offset="48%" stopColor="#38BDF8" />
                    <stop offset="100%" stopColor="#22D3EE" />
                  </linearGradient>
                </defs>

                {/* Glossy obsidian container */}
                <rect width="64" height="64" rx="16" fill={`url(#${tileId})`} />
                <rect
                  x="1"
                  y="1"
                  width="62"
                  height="62"
                  rx="15"
                  stroke="white"
                  strokeOpacity="0.13"
                  strokeWidth="1.75"
                />
                <path
                  d="M16 1.5H48C56.01 1.5 62.5 7.99 62.5 16V24H1.5V16C1.5 7.99 7.99 1.5 16 1.5Z"
                  fill={`url(#${sheenId})`}
                />

                {/* Back layered ribbon draw */}
                <motion.path
                  d="M27 32.5H36.2C40.15 32.5 43.25 29.75 43.25 26C43.25 22.25 40.15 19.5 36.2 19.5H27"
                  stroke={`url(#${bowlId})`}
                  strokeWidth="8.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.92 }}
                  transition={{ duration: 0.72, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                />

                {/* Depth overlap shadow */}
                <motion.path
                  d="M23.5 19.5V39"
                  stroke="#070A12"
                  strokeWidth="10.5"
                  strokeLinecap="round"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.45 }}
                  transition={{ duration: 0.35, delay: 0.55 }}
                />

                {/* Front layered ribbon draw */}
                <motion.path
                  d="M21 48.5V20C21 16.96 23.46 14.5 26.5 14.5H36.5"
                  stroke={`url(#${stemId})`}
                  strokeWidth="8.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.78, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
                />

                {/* Specular edge highlight */}
                <motion.path
                  d="M21 42V20C21 16.96 23.46 14.5 26.5 14.5H35.5"
                  stroke="#FFFFFF"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.3 }}
                  transition={{ duration: 0.5, delay: 0.98, ease: 'easeOut' }}
                />
              </svg>
            </motion.div>

            {/* Wordmark reveal with letter-spacing tighten */}
            <motion.h1
              initial={{ opacity: 0, y: 10, letterSpacing: '0.1em' }}
              animate={{ opacity: 1, y: 0, letterSpacing: '-0.03em' }}
              transition={{ duration: 0.65, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 text-3xl sm:text-4xl font-semibold text-zinc-50 leading-none"
            >
              PrepNex
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.15, ease: 'easeOut' }}
              className="mt-2.5 text-[11px] font-medium text-zinc-400 tracking-[0.22em] uppercase"
            >
              Practice. Prepare. Perform.
            </motion.p>

            {/* Sleek thin progress bar */}
            <div className="w-40 sm:w-48 h-[2px] rounded-full bg-white/[0.08] overflow-hidden mt-6">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 2.15, delay: 0.15, ease: [0.4, 0, 0.2, 1] }}
                style={{ transformOrigin: 'left center' }}
                className="w-full h-full bg-gradient-to-r from-indigo-500 via-sky-400 to-cyan-300"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SplashScreen;
