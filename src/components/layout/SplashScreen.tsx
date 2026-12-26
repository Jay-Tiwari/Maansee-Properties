import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { BUSINESS_INFO } from '../../config/businessInfo';

const SESSION_KEY = 'maansee_splash_seen';

export const SplashScreen: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return !window.sessionStorage.getItem(SESSION_KEY);
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (prefersReducedMotion && isVisible) {
      setIsVisible(false);
      try {
        window.sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // ignore storage errors
      }
      return;
    }

    if (!isVisible) return;

    const timer = window.setTimeout(() => {
      setIsVisible(false);
      try {
        window.sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // ignore storage errors
      }
    }, 1800);

    return () => window.clearTimeout(timer);
  }, [isVisible, prefersReducedMotion]);

  const handleSkip = () => {
    setIsVisible(false);
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore storage errors
    }
  };

  if (prefersReducedMotion) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="splash"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          onClick={handleSkip}
          role="presentation"
          aria-label="Loading MAANSEE PROPERTIES"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0A1D17] px-6 cursor-pointer select-none"
        >
          {/* Minimalist gold architectural roofline & M-tower silhouette stroke draw */}
          <svg
            viewBox="0 0 180 90"
            className="w-36 sm:w-44 h-auto mb-5"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Outer architectural M frame */}
            <motion.path
              d="M36 74 V20 L90 48 L144 20 V74"
              stroke="#C5973B"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0.4 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />
            {/* Rising central tower */}
            <motion.path
              d="M74 74 V56 L90 47 L106 56 V74"
              stroke="#E2BF73"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            />
            {/* Perspective horizon rays */}
            <motion.path
              d="M12 78 H168"
              stroke="#C5973B"
              strokeWidth="1.4"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.75 }}
              transition={{ duration: 0.65, delay: 0.35, ease: 'easeOut' }}
            />
          </svg>

          {/* Wordmark fade & glide */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="text-center"
          >
            <div className="font-brand-serif text-3xl sm:text-4xl font-bold tracking-[0.06em] text-white">
              MAANSEE
            </div>
            <motion.div
              initial={{ opacity: 0, letterSpacing: '0.48em' }}
              animate={{ opacity: 1, letterSpacing: '0.36em' }}
              transition={{ duration: 0.75, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mt-1 text-xs sm:text-sm font-semibold text-[#C5973B] uppercase pl-[0.36em]"
            >
              PROPERTIES
            </motion.div>
            <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-white/50">
              RERA Reg. {BUSINESS_INFO.reraNumber}
            </p>
          </motion.div>

          {/* Minimal progress bar */}
          <div className="mt-8 w-44 sm:w-52 h-[2px] rounded-full bg-white/15 overflow-hidden">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.45, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full origin-left bg-[#C5973B]"
            />
          </div>

          <span className="mt-5 text-[11px] tracking-wide text-white/40">
            Click anywhere to skip
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
