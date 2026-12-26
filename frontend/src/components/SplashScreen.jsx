import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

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

    const timer = setTimeout(() => setVisible(false), 1400);
    return () => clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="prepnex-splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="fixed inset-0 z-[100] bg-[#070A13] flex items-center justify-center overflow-hidden select-none"
        >
          {/* Subtle centered ambient glow */}
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1.15, opacity: 0.35 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-indigo-600/30 blur-[100px] pointer-events-none"
          />

          <motion.div
            initial={{ scale: 0.82, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center gap-4"
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-indigo-600/15 border border-indigo-500/30 flex items-center justify-center shadow-xl shadow-indigo-950/60">
              <GraduationCap className="h-9 w-9 sm:h-11 sm:w-11 text-indigo-400" />
            </div>

            <div className="text-center">
              <motion.h1
                initial={{ letterSpacing: '0.02em', opacity: 0.85 }}
                animate={{ letterSpacing: '0.06em', opacity: 1 }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
                className="text-3xl sm:text-4xl font-extrabold text-white"
              >
                Prep<span className="text-indigo-400">Nex</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.5, ease: 'easeOut' }}
                className="text-[11px] sm:text-xs font-medium text-slate-400 tracking-[0.2em] uppercase mt-2"
              >
                Practice. Prepare. Perform.
              </motion.p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SplashScreen;
