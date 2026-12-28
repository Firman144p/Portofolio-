import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { SITE_IDENTITY } from '../data/portfolioData';

interface IntroCurtainProps {
  onRevealStart: () => void;
  onComplete: () => void;
}

const EASE_CURTAIN: [number, number, number, number] = [0.76, 0, 0.24, 1];
const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function IntroCurtain({ onRevealStart, onComplete }: IntroCurtainProps) {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<'active' | 'parting' | 'done'>(
    prefersReducedMotion ? 'done' : 'active'
  );
  const [progress, setProgress] = useState(prefersReducedMotion ? 100 : 0);
  const onRevealStartRef = React.useRef(onRevealStart);
  const onCompleteRef = React.useRef(onComplete);

  useEffect(() => {
    onRevealStartRef.current = onRevealStart;
    onCompleteRef.current = onComplete;
  }, [onRevealStart, onComplete]);

  useEffect(() => {
    if (prefersReducedMotion) {
      onRevealStartRef.current();
      onCompleteRef.current();
      return;
    }

    document.body.style.overflow = 'hidden';

    const startTime = performance.now();
    const duration = 1050;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    const partTimer = window.setTimeout(() => {
      setPhase('parting');
      onRevealStartRef.current();
      document.body.style.overflow = '';
    }, 1150);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
      onCompleteRef.current();
    }, 1820);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        window.clearTimeout(partTimer);
        window.clearTimeout(doneTimer);
        setPhase('parting');
        onRevealStartRef.current();
        document.body.style.overflow = '';
        window.setTimeout(() => {
          setPhase('done');
          onCompleteRef.current();
        }, 450);
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(partTimer);
      window.clearTimeout(doneTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [prefersReducedMotion]);

  const handleSkip = () => {
    if (phase !== 'active') return;
    setPhase('parting');
    onRevealStart();
    document.body.style.overflow = '';
    window.setTimeout(() => {
      setPhase('done');
      onComplete();
    }, 450);
  };

  if (phase === 'done') {
    return null;
  }

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 pointer-events-auto select-none"
        aria-hidden="true"
      >
        {/* Top Architectural Curtain Panel */}
        <motion.div
          initial={{ y: '0%' }}
          animate={{ y: phase === 'parting' ? '-100%' : '0%' }}
          transition={{ duration: 0.68, ease: EASE_CURTAIN }}
          className="absolute top-0 inset-x-0 h-1/2 bg-[#07080B] border-b border-white/10 overflow-hidden"
        >
          <div className="absolute inset-0 studio-dot-grid opacity-45" />
          <div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-[560px] h-[280px] rounded-full blur-3xl opacity-25"
            style={{
              background: 'radial-gradient(circle, #3B82F6 0%, transparent 70%)',
            }}
          />
        </motion.div>

        {/* Bottom Architectural Curtain Panel */}
        <motion.div
          initial={{ y: '0%' }}
          animate={{ y: phase === 'parting' ? '100%' : '0%' }}
          transition={{ duration: 0.68, ease: EASE_CURTAIN }}
          className="absolute bottom-0 inset-x-0 h-1/2 bg-[#07080B] border-t border-white/10 overflow-hidden"
        >
          <div className="absolute inset-0 studio-dot-grid opacity-45" />
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[280px] rounded-full blur-3xl opacity-25"
            style={{
              background: 'radial-gradient(circle, #3B82F6 0%, transparent 70%)',
            }}
          />
        </motion.div>

        {/* Center Horizon Laser Sweep */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{
            scaleX: phase === 'parting' ? 1 : 1,
            opacity: phase === 'parting' ? 0 : 0.9,
          }}
          transition={{
            scaleX: { duration: 1.0, ease: EASE_OUT_EXPO },
            opacity: { duration: 0.3 },
          }}
          className="absolute top-1/2 inset-x-0 -translate-y-1/2 h-[2px] origin-center pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(59,130,246,0.3) 20%, #60A5FA 50%, rgba(59,130,246,0.3) 80%, transparent 100%)',
          }}
        />

        {/* Centerpiece Emblem & Typography */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{
            opacity: phase === 'parting' ? 0 : 1,
            scale: phase === 'parting' ? 1.05 : 1,
          }}
          transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
          className="relative z-10 h-full flex flex-col items-center justify-center px-6 text-center"
        >
          {/* Animated Orbital Icon Emblem */}
          <div className="relative flex items-center justify-center mb-6">
            {/* Expanding halo pulse */}
            <motion.div
              initial={{ scale: 0.7, opacity: 0.65 }}
              animate={{ scale: 1.5, opacity: 0 }}
              transition={{ duration: 1.1, ease: 'easeOut' }}
              className="absolute w-24 h-24 rounded-full border border-blue-400/50"
            />

            {/* Rotating precision SVG orbital arc */}
            <motion.svg
              viewBox="0 0 112 112"
              className="w-28 h-28 md:w-32 md:h-32"
              initial={{ rotate: -40, opacity: 0 }}
              animate={{ rotate: 140, opacity: 1 }}
              transition={{ duration: 1.25, ease: EASE_OUT_EXPO }}
            >
              <circle
                cx="56"
                cy="56"
                r="52"
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="1"
              />
              <motion.circle
                cx="56"
                cy="56"
                r="52"
                fill="none"
                stroke="#3B82F6"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="120 220"
                initial={{ pathLength: 0.2 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.95, ease: EASE_OUT_EXPO }}
              />
            </motion.svg>

            {/* User's Signature Brand Logo (borderless transparent) */}
            <motion.div
              initial={{ scale: 0.72, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
              className="absolute w-20 h-20 md:w-22 md:h-22 flex items-center justify-center"
            >
              <img
                src="/logo.png"
                alt={`${SITE_IDENTITY.brand} Logo`}
                className="w-full h-full object-contain drop-shadow-[0_4px_20px_rgba(59,130,246,0.35)]"
              />
            </motion.div>
          </div>

          {/* Masked Brand Name Reveal */}
          <div className="overflow-hidden">
            <motion.div
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.52, delay: 0.16, ease: EASE_OUT_EXPO }}
              className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white"
            >
              {SITE_IDENTITY.brand}
              <span className="text-blue-500">.</span>
            </motion.div>
          </div>

          <div className="overflow-hidden mt-1">
            <motion.div
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.26, ease: EASE_OUT_EXPO }}
              className="font-display font-semibold tracking-[0.18em] uppercase text-xs sm:text-sm text-blue-400 mt-1"
            >
              {SITE_IDENTITY.role}
            </motion.div>
          </div>

          {/* Minimal Tabular Progress Readout */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35, delay: 0.2 }}
            className="mt-6 flex items-center gap-3 font-mono-tabular text-[11px] tracking-[0.22em] text-zinc-400 uppercase"
          >
            <span className="w-14 h-px bg-white/15 overflow-hidden relative">
              <span
                className="absolute inset-y-0 left-0 bg-blue-500 transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </span>
            <span>{String(progress).padStart(3, '0')}%</span>
          </motion.div>
        </motion.div>

        {/* Subtle Skip Trigger */}
        {phase === 'active' && (
          <button
            type="button"
            onClick={handleSkip}
            className="absolute bottom-6 right-6 z-20 px-3 py-1.5 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 font-mono-tabular text-[11px] uppercase tracking-widest text-zinc-300 transition-colors cursor-pointer"
          >
            Skip Intro
          </button>
        )}
      </div>
    </AnimatePresence>
  );
}
