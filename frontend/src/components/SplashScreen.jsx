import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PrepNexLogo from './PrepNexLogo';

const SPLASH_KEY = 'prepnex_splash_shown';

const SplashScreen = () => {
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

    const timer = setTimeout(() => setVisible(false), 1650);
    return () => clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="prepnex-splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="fixed inset-0 z-[100] bg-[#050811] flex items-center justify-center overflow-hidden select-none px-6"
        >
          {/* Faint modern dot-grid texture */}
          <div
            className="absolute inset-0 opacity-35 pointer-events-none"
            style={{
              backgroundImage:
                'radial-gradient(rgba(148, 163, 184, 0.22) 1px, transparent 1px)',
              backgroundSize: '26px 26px'
            }}
          />

          {/* Soft vignette */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at center, transparent 15%, rgba(5, 8, 17, 0.92) 78%)'
            }}
          />

          {/* Animated radial indigo/blue ambient aura */}
          <motion.div
            initial={{ scale: 0.65, opacity: 0 }}
            animate={{ scale: [0.85, 1.15, 1.05], opacity: [0, 0.5, 0.35] }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="absolute w-80 h-80 sm:w-[32rem] sm:h-[32rem] rounded-full bg-indigo-600/35 blur-[120px] pointer-events-none"
          />
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: [0.7, 1.1, 1], opacity: [0, 0.3, 0.2] }}
            transition={{ duration: 1.5, ease: 'easeOut', delay: 0.1 }}
            className="absolute w-56 h-56 sm:w-80 sm:h-80 rounded-full bg-sky-500/25 blur-[95px] translate-x-10 translate-y-6 pointer-events-none"
          />

          {/* Center Brand Stage */}
          <motion.div
            initial={{ scale: 0.82, opacity: 0, y: 14 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center gap-6"
          >
            {/* Consistent Branded Logo Mark + Wordmark + Tagline */}
            <div className="relative flex flex-col items-center">
              <motion.div
                initial={{ scale: 0.9, opacity: 0.3 }}
                animate={{ scale: [0.95, 1.12, 1.04], opacity: [0.25, 0.55, 0.3] }}
                transition={{ duration: 1.4, ease: 'easeInOut' }}
                className="absolute -top-2 w-28 h-28 sm:w-32 sm:h-32 rounded-3xl bg-indigo-500/30 blur-2xl pointer-events-none"
              />
              <PrepNexLogo size="xl" stacked className="relative z-10" />
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.55, ease: 'easeOut' }}
                className="text-[11px] sm:text-sm font-semibold text-slate-400 tracking-[0.26em] uppercase mt-3"
              >
                Practice. Prepare. Perform.
              </motion.p>
            </div>

            {/* Sleek Glowing Progress Bar */}
            <div className="w-48 sm:w-64 h-1 rounded-full bg-slate-800/80 overflow-hidden border border-white/5 mt-1">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.45, ease: [0.4, 0, 0.2, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-sky-400 to-indigo-400 shadow-[0_0_12px_rgba(56,189,248,0.65)]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SplashScreen;
