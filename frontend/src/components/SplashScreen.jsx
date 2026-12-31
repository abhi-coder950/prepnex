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

    const timer = setTimeout(() => setVisible(false), 950);
    return () => clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="prepnex-splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="fixed inset-0 z-[100] bg-[#09090B] flex items-center justify-center select-none"
        >
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.2, 0, 0, 1] }}
            className="flex flex-col items-center gap-5"
          >
            <PrepNexLogo size="xl" stacked />
            <div className="w-32 h-px bg-white/[0.08] overflow-hidden rounded-full">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 0.85, ease: [0.4, 0, 0.2, 1] }}
                className="h-full bg-zinc-200"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SplashScreen;
