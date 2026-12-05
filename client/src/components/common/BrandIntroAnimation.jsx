import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const INTRO_LETTERS = ['D', 'e', 's', 'i', 'g', 'n', 'e', 'r', 's'];

/**
 * BrandIntroAnimation
 * 1. Dark stage (#070709): AJ logo + each letter of "Designers" rises cleanly from the bottom.
 * 2. Curved dark curtain sweeps upward while the lockup glides smoothly into the Navbar logo.
 */
export default function BrandIntroAnimation() {
  // 'idle' waits for initial mount/paint so the letter emergence is never skipped
  const [phase, setPhase] = useState('idle'); // 'idle' -> 'enter' -> 'fly' -> 'done'
  const [target, setTarget] = useState({ x: 0, y: 0, scale: 0.46 });
  const lockupRef = useRef(null);
  const introImgRef = useRef(null);

  useEffect(() => {
    const navLogo = document.querySelector('[data-navbar-logo="true"]');
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) {
      if (navLogo) navLogo.style.opacity = '1';
      setPhase('done');
      return;
    }

    // Hide navbar logo while intro is active so it never duplicates during flight
    if (navLogo) {
      navLogo.style.opacity = '0';
    }

    const computeExactLanding = () => {
      const currentNavLogo = document.querySelector('[data-navbar-logo="true"]');
      const navImg = currentNavLogo?.querySelector('img');
      const lockup = lockupRef.current;
      const introImg = introImgRef.current;
      if (navImg && lockup && introImg) {
        const navImgRect = navImg.getBoundingClientRect();
        const lockupRect = lockup.getBoundingClientRect();
        const introImgRect = introImg.getBoundingClientRect();

        // Scale based on the AJ monogram height so both logo & wordmark match the navbar size
        const scale = Math.min(
          0.85,
          Math.max(0.35, navImgRect.height / Math.max(1, introImgRect.height))
        );

        const lockupCx = lockupRect.left + lockupRect.width / 2;
        const lockupCy = lockupRect.top + lockupRect.height / 2;
        const introImgCx = introImgRect.left + introImgRect.width / 2;
        const introImgCy = introImgRect.top + introImgRect.height / 2;
        const navImgCx = navImgRect.left + navImgRect.width / 2;
        const navImgCy = navImgRect.top + navImgRect.height / 2;

        // Offset of introImg from lockup center, scaled by `scale`
        const ox = introImgCx - lockupCx;
        const oy = introImgCy - lockupCy;

        const dx = navImgCx - lockupCx - ox * scale;
        const dy = navImgCy - lockupCy - oy * scale;
        setTarget({ x: dx, y: dy, scale });
      }
    };

    let enterTimer;
    let flyTimer;
    let doneTimer;
    let raf1;
    let raf2;

    // Wait for first two animation frames + brief settle so heavy homepage
    // WebGL/canvas setup doesn't swallow the start of the letter animation
    raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        enterTimer = setTimeout(() => {
          setPhase('enter');
        }, 220);

        flyTimer = setTimeout(() => {
          computeExactLanding();
          setPhase('fly');
        }, 2050);

        doneTimer = setTimeout(() => {
          const currentNavLogo = document.querySelector('[data-navbar-logo="true"]');
          if (currentNavLogo) currentNavLogo.style.opacity = '1';
          setPhase('done');
        }, 3520);
      });
    });

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      clearTimeout(enterTimer);
      clearTimeout(flyTimer);
      clearTimeout(doneTimer);
      const currentNavLogo = document.querySelector('[data-navbar-logo="true"]');
      if (currentNavLogo) currentNavLogo.style.opacity = '1';
    };
  }, []);

  if (phase === 'done') return null;

  const isEntering = phase === 'enter' || phase === 'fly';
  const isFlying = phase === 'fly';

  return (
    <div className="fixed inset-0 z-[100] pointer-events-none select-none overflow-hidden">
      {/* CURVED DARK CURTAIN FOLDING UPWARD (GPU-composited SVG arch edge) */}
      <motion.div
        initial={{ y: '0%' }}
        animate={{ y: isFlying ? '-118%' : '0%' }}
        transition={{
          duration: 1.45,
          ease: [0.45, 0, 0.15, 1],
        }}
        className="absolute inset-x-0 top-0 h-[100vh] will-change-transform"
      >
        <div
          className="w-full h-full bg-[#070709]"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 60% 45% at 50% 50%, rgba(198, 147, 65, 0.12) 0%, rgba(158, 111, 36, 0.04) 45%, rgba(7, 7, 9, 0) 75%)',
          }}
        />
        {/* Curved bottom fold attached to curtain */}
        <svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="block w-full h-[14vh] -mt-[1px] pointer-events-none"
          aria-hidden="true"
        >
          <path
            d="M0,0 L1440,0 L1440,20 Q720,160 0,20 Z"
            fill="#070709"
          />
        </svg>
      </motion.div>

      {/* CENTERED 3D LOCKUP -> GLIDES SMOOTHLY TO EXACT NAVBAR LOGO POSITION */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{ perspective: '1100px' }}
      >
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
            duration: 1.45,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ transformStyle: 'preserve-3d' }}
          className="relative flex flex-col items-center px-2 origin-center will-change-transform"
        >
          {/* GROUND CLIP (clipPath preserves 3D & clips buried letters cleanly at the seam) */}
          <div
            className="pt-4 pb-0.5 px-3 flex items-center gap-0.5 sm:gap-1"
            style={{
              clipPath: 'inset(-40% -15% 0% -15%)',
              perspective: '900px',
              transformStyle: 'preserve-3d',
            }}
          >
            {/* AJ Logo emerging from buried slot & standing upright */}
            <motion.div
              initial={{
                y: '118%',
                rotateX: 74,
                scale: 0.9,
              }}
              animate={
                isEntering
                  ? {
                      y: '0%',
                      rotateX: 0,
                      scale: 1,
                    }
                  : {
                      y: '118%',
                      rotateX: 74,
                      scale: 0.9,
                    }
              }
              transition={{
                duration: 0.9,
                delay: 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{
                transformOrigin: '50% 100%',
                transformStyle: 'preserve-3d',
              }}
              className="relative w-14 h-14 sm:w-20 sm:h-20 flex items-center justify-center shrink-0 will-change-transform"
            >
              <img
                ref={introImgRef}
                src="/logo.png?v=3"
                alt="AJ Logo"
                className="w-full h-full object-contain drop-shadow-[0_12px_22px_rgba(0,0,0,0.85)]"
              />
            </motion.div>

            {/* "Designers" letters emerging from buried ground & standing up in 3D */}
            <div
              className="flex items-baseline -ml-1 sm:-ml-1.5"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {INTRO_LETTERS.map((char, idx) => (
                <motion.span
                  key={idx}
                  initial={{
                    y: '122%',
                    rotateX: 76,
                    scale: 0.92,
                  }}
                  animate={
                    isEntering
                      ? {
                          y: '0%',
                          rotateX: 0,
                          scale: 1,
                        }
                      : {
                          y: '122%',
                          rotateX: 76,
                          scale: 0.92,
                        }
                  }
                  transition={{
                    duration: 0.88,
                    delay: 0.1 + idx * 0.055,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{
                    transformOrigin: '50% 100%',
                    transformStyle: 'preserve-3d',
                  }}
                  className="relative inline-block font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-none will-change-transform"
                >
                  {/* 3D Extruded Depth Layers (fade smoothly when gliding to Navbar) */}
                  {[3, 2, 1].map((layer) => (
                    <motion.span
                      key={layer}
                      aria-hidden="true"
                      animate={{ opacity: isFlying ? 0 : 1 }}
                      transition={{ duration: 0.45 }}
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        color:
                          layer === 3
                            ? '#1F1304'
                            : layer === 2
                              ? '#452B09'
                              : '#734B16',
                        transform: `translate3d(0px, ${layer * 1.15}px, -${layer * 3}px)`,
                      }}
                    >
                      {char}
                    </motion.span>
                  ))}
                  <span className="relative block text-white drop-shadow-[0_8px_18px_rgba(0,0,0,0.85)]">
                    {char}
                  </span>
                </motion.span>
              ))}
            </div>
          </div>

          {/* Subtle Ground Seam Line where the letters emerge from */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={
              isFlying
                ? { scaleX: 0.6, opacity: 0 }
                : isEntering
                  ? { scaleX: 1, opacity: 0.75 }
                  : { scaleX: 0.2, opacity: 0.35 }
            }
            transition={{
              duration: isFlying ? 0.35 : 0.65,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#DDA74F]/65 to-transparent origin-center will-change-transform"
          />

          {/* Tagline emerging below */}
          <div style={{ clipPath: 'inset(0% 0% 0% 0%)' }}>
            <motion.span
              initial={{ y: '115%', opacity: 0 }}
              animate={
                isFlying
                  ? { y: '0%', opacity: 0 }
                  : isEntering
                    ? { y: '0%', opacity: 1 }
                    : { y: '115%', opacity: 0 }
              }
              transition={{
                duration: 0.55,
                delay: isFlying ? 0 : 0.72,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="block text-[9px] sm:text-[11px] tracking-[0.14em] uppercase text-gray-300/85 font-semibold mt-1.5 whitespace-nowrap will-change-transform"
            >
              AI-Powered Creative &amp; Marketing Agency
            </motion.span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
