import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * BrandIntroAnimation
 * Replicates the exact smooth intro choreography:
 * 1. Dark stage (#070709): [AJ Logo] + Designers rises cleanly from a masked baseline.
 * 2. Brief confident hold at center screen.
 * 3. Curved dark curtain sweeps upward (ease: [0.76, 0, 0.24, 1]) while the
 *    [AJ Logo] + Designers lockup glides & scales pixel-perfectly into the Navbar logo.
 */
export default function BrandIntroAnimation() {
  const [phase, setPhase] = useState('enter'); // 'enter' -> 'fly' -> 'done'
  const [target, setTarget] = useState({ x: 0, y: 0, scale: 0.55 });
  const lockupRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) {
      setPhase('done');
      return;
    }

    const computeExactLanding = () => {
      const navLogo = document.querySelector('[data-navbar-logo="true"]');
      const lockup = lockupRef.current;
      if (navLogo && lockup) {
        const navRect = navLogo.getBoundingClientRect();
        const introRect = lockup.getBoundingClientRect();
        const scale = Math.min(0.75, Math.max(0.35, navRect.height / Math.max(1, introRect.height)));
        const dx =
          navRect.left + navRect.width / 2 - (introRect.left + introRect.width / 2);
        const dy =
          navRect.top + navRect.height / 2 - (introRect.top + introRect.height / 2);
        setTarget({ x: dx, y: dy, scale });
      }
    };

    // Compute once layout settles, then trigger smooth flight
    const flyTimer = setTimeout(() => {
      computeExactLanding();
      setPhase('fly');
    }, 1250);

    const doneTimer = setTimeout(() => {
      setPhase('done');
    }, 2400);

    return () => {
      clearTimeout(flyTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'done') return null;

  const isFlying = phase === 'fly';

  return (
    <div className="fixed inset-0 z-[100] pointer-events-none select-none overflow-hidden">
      {/* ================================================================= */}
      {/* CURVED DARK CURTAIN SWEEPING UPWARD                               */}
      {/* ================================================================= */}
      <motion.div
        initial={{
          y: '0%',
          borderBottomLeftRadius: '0% 0%',
          borderBottomRightRadius: '0% 0%',
        }}
        animate={
          isFlying
            ? {
                y: '-110%',
                borderBottomLeftRadius: '50% 16%',
                borderBottomRightRadius: '50% 16%',
              }
            : {
                y: '0%',
                borderBottomLeftRadius: '0% 0%',
                borderBottomRightRadius: '0% 0%',
              }
        }
        transition={{
          duration: 1.1,
          ease: [0.76, 0, 0.24, 1],
        }}
        className="absolute inset-0 bg-[#070709]"
      />

      {/* ================================================================= */}
      {/* CENTERED LOCKUP -> GLIDES SMOOTHLY TO EXACT NAVBAR LOGO POSITION   */}
      {/* ================================================================= */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          ref={lockupRef}
          initial={{ x: 0, y: 0, scale: 1 }}
          animate={
            isFlying
              ? {
                  x: target.x,
                  y: target.y,
                  scale: target.scale,
                }
              : {
                  x: 0,
                  y: 0,
                  scale: 1,
                }
          }
          transition={{
            duration: 1.1,
            ease: [0.76, 0, 0.24, 1],
          }}
          className="relative flex items-center gap-0.5 sm:gap-1 px-2 origin-center will-change-transform"
        >
          {/* Masked Baseline Reveal for AJ Logo */}
          <div className="overflow-hidden py-1">
            <motion.div
              initial={{ y: '115%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{
                duration: 0.72,
                delay: 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative w-14 h-14 sm:w-20 sm:h-20 flex items-center justify-center shrink-0"
            >
              <span
                className="absolute -inset-1 rounded-full blur-md opacity-75"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255,241,210,0.28) 0%, rgba(198,147,65,0.12) 55%, transparent 75%)',
                }}
              />
              <img
                src="/logo.png"
                alt="AJ Logo"
                className="relative w-full h-full object-contain brightness-110 drop-shadow-[0_0_14px_rgba(245,215,145,0.4)]"
              />
            </motion.div>
          </div>

          {/* Masked Baseline Reveal for Designers Wordmark */}
          <div className="overflow-hidden py-1 -ml-1 sm:-ml-2">
            <motion.div
              initial={{ y: '115%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{
                duration: 0.75,
                delay: 0.24,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col"
            >
              <span className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-white leading-none">
                Designers<span className="text-[#C69341]">.</span>
              </span>
              <span className="text-[9px] sm:text-[11px] tracking-[0.14em] uppercase text-gray-300/85 font-semibold mt-1.5 whitespace-nowrap">
                AI-Powered Creative &amp; Marketing Agency
              </span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
