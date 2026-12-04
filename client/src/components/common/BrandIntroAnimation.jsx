import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * BrandIntroAnimation
 * Cinematic page-load / reload sequence:
 * 1. Displays [AJ Logo] + Designers + tagline at center screen (0.0s -> 1.35s).
 * 2. Sweeps the dark intro curtain upward with a curved gold-rimmed arch
 *    while smoothly flying the brand lockup into the exact Navbar position (1.35s -> 2.55s).
 */
export default function BrandIntroAnimation() {
  const [phase, setPhase] = useState('enter'); // 'enter' -> 'hold' -> 'fly' -> 'done'
  const [target, setTarget] = useState({ x: 0, y: 0, scale: 0.55 });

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
        const targetCenterX = rect.left + rect.width * 0.42;
        const targetCenterY = rect.top + rect.height / 2;
        const viewportCenterX = window.innerWidth / 2;
        const viewportCenterY = window.innerHeight / 2;
        setTarget({
          x: targetCenterX - viewportCenterX,
          y: targetCenterY - viewportCenterY,
          scale: window.innerWidth < 640 ? 0.52 : 0.58,
        });
      } else {
        setTarget({
          x: -window.innerWidth * 0.36,
          y: -window.innerHeight * 0.43,
          scale: 0.55,
        });
      }
    };

    computeTarget();

    const holdTimer = setTimeout(() => {
      setPhase('hold');
    }, 650);

    const flyTimer = setTimeout(() => {
      computeTarget();
      setPhase('fly');
    }, 1350);

    const doneTimer = setTimeout(() => {
      setPhase('done');
    }, 2550);

    return () => {
      clearTimeout(holdTimer);
      clearTimeout(flyTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'done') return null;

  const isFlying = phase === 'fly';

  return (
    <div className="fixed inset-0 z-[100] pointer-events-none select-none overflow-hidden">
      {/* ================================================================= */}
      {/* CURVED DARK CURTAIN WITH LUMINOUS GOLD ARCH EDGE                  */}
      {/* ================================================================= */}
      <motion.div
        initial={{ y: '0%', borderBottomLeftRadius: '0%', borderBottomRightRadius: '0%' }}
        animate={
          isFlying
            ? {
                y: '-115%',
                borderBottomLeftRadius: '50% 18%',
                borderBottomRightRadius: '50% 18%',
              }
            : {
                y: '0%',
                borderBottomLeftRadius: '0%',
                borderBottomRightRadius: '0%',
              }
        }
        transition={{
          duration: 1.05,
          ease: [0.65, 0, 0.25, 1],
        }}
        className="absolute inset-0 bg-[#050507] border-b-2 border-[#F5D791]/70 shadow-[0_20px_70px_rgba(198,147,65,0.28)]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 48%, rgba(198, 147, 65, 0.22) 0%, rgba(158, 111, 36, 0.08) 42%, transparent 72%)',
        }}
      />

      {/* ================================================================= */}
      {/* BRAND LOCKUP: [AJ LOGO] + DESIGNERS -> FLIES TO NAVBAR POSITION   */}
      {/* ================================================================= */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.82 }}
          animate={
            isFlying
              ? {
                  x: target.x,
                  y: target.y,
                  scale: target.scale,
                  opacity: [1, 1, 0],
                }
              : {
                  x: 0,
                  y: 0,
                  scale: 1,
                  opacity: 1,
                }
          }
          transition={
            isFlying
              ? {
                  duration: 1.05,
                  opacity: { duration: 1.05, times: [0, 0.82, 1] },
                  ease: [0.22, 1, 0.36, 1],
                }
              : {
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                }
          }
          className="relative flex items-center gap-3.5 sm:gap-5 px-4"
        >
          {/* AJ Emblem with soft champagne halo */}
          <motion.div
            initial={{ scale: 0.72, opacity: 0, rotate: -6 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-16 h-16 sm:w-22 sm:h-22 md:w-24 md:h-24 flex items-center justify-center shrink-0"
          >
            <span
              className="absolute -inset-2 rounded-full blur-lg opacity-85"
              style={{
                background:
                  'radial-gradient(circle, rgba(255,241,210,0.34) 0%, rgba(198,147,65,0.16) 55%, transparent 75%)',
              }}
            />
            <img
              src="/logo.png"
              alt="AJ Logo"
              className="relative w-full h-full object-contain brightness-110 drop-shadow-[0_0_18px_rgba(245,215,145,0.5)]"
            />
          </motion.div>

          {/* Designers Wordmark & Agency Tagline */}
          <div className="flex flex-col">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.22,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl tracking-tight text-white leading-none"
            >
              Designers<span className="text-[#C69341]">.</span>
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: isFlying ? 0 : 1, y: 0 }}
              transition={{
                duration: isFlying ? 0.25 : 0.55,
                delay: isFlying ? 0 : 0.48,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-[10px] sm:text-xs tracking-[0.16em] uppercase text-[#EAD08C] font-semibold mt-2 whitespace-nowrap"
            >
              AI-Powered Creative &amp; Marketing Agency
            </motion.span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
