import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * BrandIntroAnimation
 * Plays once on initial page load / reload:
 * 1. Reveals the AJ logo + "Designers" + "AI-Powered Creative & Marketing Agency" at center.
 * 2. Smoothly flies the lockup directly into the Navbar's [data-navbar-logo] position.
 */
export default function BrandIntroAnimation() {
  const [phase, setPhase] = useState('center'); // 'center' -> 'fly' -> 'done'
  const [target, setTarget] = useState({ x: 0, y: 0, scale: 0.35 });

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) {
      setPhase('done');
      return;
    }

    const computeTarget = () => {
      const navLogo = document.querySelector('[data-navbar-logo="true"]');
      if (navLogo) {
        const rect = navLogo.getBoundingClientRect();
        const targetCenterX = rect.left + rect.width / 2;
        const targetCenterY = rect.top + rect.height / 2;
        const viewportCenterX = window.innerWidth / 2;
        const viewportCenterY = window.innerHeight / 2;
        setTarget({
          x: targetCenterX - viewportCenterX,
          y: targetCenterY - viewportCenterY,
          scale: window.innerWidth < 640 ? 0.42 : 0.48,
        });
      } else {
        setTarget({
          x: -window.innerWidth * 0.38,
          y: -window.innerHeight * 0.44,
          scale: 0.45,
        });
      }
    };

    computeTarget();

    const flyTimer = setTimeout(() => {
      computeTarget();
      setPhase('fly');
    }, 850);

    const doneTimer = setTimeout(() => {
      setPhase('done');
    }, 1650);

    return () => {
      clearTimeout(flyTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <AnimatePresence>
      <motion.div
        key="brand-intro-overlay"
        initial={{ opacity: 1 }}
        animate={{ opacity: phase === 'fly' ? 0 : 1 }}
        transition={{
          duration: phase === 'fly' ? 0.65 : 0.25,
          delay: phase === 'fly' ? 0.18 : 0,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="fixed inset-0 z-[100] bg-[#070709] flex items-center justify-center pointer-events-none select-none overflow-hidden"
      >
        {/* Warm radial gold atmosphere */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 50% 48%, rgba(198, 147, 65, 0.2) 0%, rgba(158, 111, 36, 0.08) 40%, transparent 70%)',
          }}
        />

        {/* Animated Lockup: AJ Logo + Designers */}
        <motion.div
          initial={{ opacity: 0, scale: 0.86 }}
          animate={
            phase === 'fly'
              ? {
                  x: target.x,
                  y: target.y,
                  scale: target.scale,
                  opacity: 0.2,
                }
              : {
                  x: 0,
                  y: 0,
                  scale: 1,
                  opacity: 1,
                }
          }
          transition={{
            duration: phase === 'fly' ? 0.72 : 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative flex items-center gap-3 sm:gap-4 px-4"
        >
          {/* AJ Logo with subtle champagne backlight for clean contrast */}
          <motion.div
            initial={{ scale: 0.75, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center shrink-0"
          >
            <span
              className="absolute inset-0 rounded-full blur-md opacity-80"
              style={{
                background:
                  'radial-gradient(circle, rgba(255,241,210,0.32) 0%, rgba(198,147,65,0.14) 55%, transparent 75%)',
              }}
            />
            <img
              src="/logo.png"
              alt="AJ Logo"
              className="relative w-full h-full object-contain brightness-110 drop-shadow-[0_0_16px_rgba(245,215,145,0.45)]"
            />
          </motion.div>

          {/* Designers + Tagline */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex flex-col"
          >
            <span className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-white leading-none">
              Designers<span className="text-[#C69341]">.</span>
            </span>
            <span className="text-[10px] sm:text-xs tracking-[0.16em] uppercase text-[#EAD08C] font-semibold mt-1.5 whitespace-nowrap">
              AI-Powered Creative &amp; Marketing Agency
            </span>
          </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
