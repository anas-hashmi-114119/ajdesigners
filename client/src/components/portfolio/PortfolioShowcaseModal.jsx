import React, { useEffect, useId, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from 'lucide-react';

const ORGANIC_EASE = [0.22, 1, 0.36, 1];
const CLOSE_EASE = [0.4, 0, 0.2, 1];

const FOLDER_CLIP_PATH =
  'M 0,0.096 C 0,0.043 0.03,0 0.067,0 L 0.355,0 C 0.408,0 0.428,0.026 0.452,0.072 L 0.472,0.112 C 0.492,0.152 0.516,0.174 0.562,0.174 L 0.933,0.174 C 0.97,0.174 1,0.217 1,0.27 L 1,0.904 C 1,0.957 0.97,1 0.933,1 L 0.067,1 C 0.03,1 0,0.957 0,0.904 Z';

const FOLDER_RIM_PATH =
  'M 1,24 C 1,11 11,1 24,1 L 128,1 C 147,1 154,7 163,18 L 170,28 C 177,38 186,43.5 202,43.5 L 336,43.5 C 349,43.5 359,54 359,67.5 L 359,226 C 359,239 349,249 336,249 L 24,249 C 11,249 1,239 1,226 Z';

/**
 * Returns GPU-only (transform + opacity) keyframes so 5 cards sprout upward
 * from the same bottom-center envelope like a growing tree (trunk -> inner
 * branches -> outer branches) before settling upright in one horizontal row.
 */
function getTreeBranchMotion(idx, total, isDesktop, reducedMotion) {
  if (reducedMotion) {
    return {
      initial: { opacity: 0 },
      animate: { opacity: 1, transition: { duration: 0.28, ease: 'easeOut' } },
      exit: { opacity: 0, transition: { duration: 0.2, ease: 'easeIn' } },
      zIndex: 10,
    };
  }

  const center = (total - 1) / 2;
  const dist = idx - center; // e.g. -2, -1, 0, +1, +2
  const abs = Math.abs(dist);
  const sign = dist === 0 ? 0 : dist > 0 ? 1 : -1;

  if (!isDesktop) {
    // On tablet/mobile single swipeable row, rise cleanly without horizontal clipping
    return {
      initial: { opacity: 0, y: 110, scale: 0.72 },
      animate: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
          duration: 0.72,
          delay: 0.1 + abs * 0.14,
          ease: ORGANIC_EASE,
        },
      },
      exit: {
        opacity: 0,
        y: 80,
        scale: 0.78,
        transition: {
          duration: 0.34,
          delay: Math.max(0, 2 - abs) * 0.05,
          ease: CLOSE_EASE,
        },
      },
      zIndex: 12 - Math.round(abs),
    };
  }

  // Distance in card-width % from this card's final slot back to center column
  const originX = `${(-dist * 108).toFixed(0)}%`;

  if (abs === 0) {
    // Center trunk: rises first straight up from the envelope
    return {
      initial: { x: '0%', y: 240, scale: 0.38, rotate: 0, opacity: 0 },
      animate: {
        x: '0%',
        y: [240, 48, 0],
        scale: [0.38, 0.78, 1],
        rotate: 0,
        opacity: [0, 1, 1],
        transition: {
          duration: 0.82,
          delay: 0.06,
          times: [0, 0.48, 1],
          ease: ORGANIC_EASE,
        },
      },
      exit: {
        x: '0%',
        y: 230,
        scale: 0.38,
        rotate: 0,
        opacity: 0,
        transition: {
          duration: 0.4,
          delay: 0.18,
          ease: CLOSE_EASE,
        },
      },
      zIndex: 15,
    };
  }

  if (abs <= 1) {
    // Inner branches: sprout along the stem, then arc gracefully outward
    const midX = `${(-dist * 62).toFixed(0)}%`;
    return {
      initial: { x: originX, y: 248, scale: 0.36, rotate: sign * 6, opacity: 0 },
      animate: {
        x: [originX, midX, '0%'],
        y: [248, 68, 0],
        scale: [0.36, 0.74, 1],
        rotate: [sign * 6, sign * 12, 0],
        opacity: [0, 1, 1],
        transition: {
          duration: 0.9,
          delay: 0.28,
          times: [0, 0.44, 1],
          ease: ORGANIC_EASE,
        },
      },
      exit: {
        x: [ '0%', midX, originX ],
        y: [ 0, 74, 240 ],
        scale: [ 1, 0.7, 0.36 ],
        rotate: [ 0, sign * 10, sign * 4 ],
        opacity: [ 1, 0.9, 0 ],
        transition: {
          duration: 0.42,
          delay: 0.09,
          times: [0, 0.45, 1],
          ease: CLOSE_EASE,
        },
      },
      zIndex: 12,
    };
  }

  // Outer branches: rise up the trunk, sweep wide like a canopy, settle upright
  const stemX = `${(-dist * 72).toFixed(0)}%`;
  const arcX = `${(-dist * 22).toFixed(0)}%`;
  return {
    initial: { x: originX, y: 258, scale: 0.34, rotate: sign * 8, opacity: 0 },
    animate: {
      x: [originX, stemX, arcX, '0%'],
      y: [258, 92, -10, 0],
      scale: [0.34, 0.64, 0.92, 1],
      rotate: [sign * 8, sign * 18, sign * 6, 0],
      opacity: [0, 0.95, 1, 1],
      transition: {
        duration: 0.96,
        delay: 0.5,
        times: [0, 0.36, 0.72, 1],
        ease: ORGANIC_EASE,
      },
    },
    exit: {
      x: ['0%', stemX, originX],
      y: [0, 96, 250],
      scale: [1, 0.62, 0.34],
      rotate: [0, sign * 16, sign * 6],
      opacity: [1, 0.85, 0],
      transition: {
        duration: 0.42,
        delay: 0,
        times: [0, 0.46, 1],
        ease: CLOSE_EASE,
      },
    },
    zIndex: 9,
  };
}

export default function PortfolioShowcaseModal({ project, onClose }) {
  const rawId = useId().replace(/:/g, '');
  const ghostClipId = `aj-ghost-clip-${rawId}`;
  const ghostRimId = `aj-ghost-rim-${rawId}`;

  const prefersReducedMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const touchStartXRef = useRef(null);

  const samples = project?.samples || [];
  const total = samples.length;
  const activeSample = lightboxIndex !== null ? samples[lightboxIndex] : null;
  const displayTitle = project.shortTitle || project.title.split('—')[0].trim();

  // Track lg breakpoint without synchronous setState inside effect
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const handleChange = (e) => setIsDesktop(e.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  // Lock page scroll & Lenis while modal is mounted
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (window.__lenis) {
      window.__lenis.stop();
    }
    return () => {
      document.body.style.overflow = originalOverflow;
      if (window.__lenis) {
        window.__lenis.start();
      }
    };
  }, []);

  // Keyboard shortcuts: Esc closes lightbox first, then modal; arrows cycle lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (lightboxIndex !== null) {
          setLightboxIndex(null);
        } else {
          onClose();
        }
      } else if (lightboxIndex !== null && e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % total);
      } else if (lightboxIndex !== null && e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + total) % total);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, total, onClose]);

  const handleInquireClick = (e) => {
    e.preventDefault();
    onClose();
    setTimeout(() => {
      const el = document.getElementById('booking-calendar');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, prefersReducedMotion ? 50 : 320);
  };

  const handleLightboxTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleLightboxTouchEnd = (e) => {
    if (touchStartXRef.current === null || lightboxIndex === null) return;
    const dx = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(dx) > 42) {
      setLightboxIndex((prev) => (dx < 0 ? (prev + 1) % total : (prev - 1 + total) % total));
    }
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${displayTitle} sample showcase`}
      data-lenis-prevent
      onClick={() => {
        if (lightboxIndex !== null) setLightboxIndex(null);
        else onClose();
      }}
      onWheel={(e) => e.stopPropagation()}
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { duration: prefersReducedMotion ? 0.2 : 0.42, ease: 'easeOut' },
      }}
      exit={{
        opacity: 0,
        transition: {
          duration: prefersReducedMotion ? 0.18 : 0.34,
          delay: prefersReducedMotion ? 0 : 0.28,
          ease: 'easeIn',
        },
      }}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#050508]/95 text-[#FDFBF7] overflow-hidden overscroll-contain"
    >
      {/* Hidden clipPath for ghost frosted envelope */}
      <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
        <defs>
          <clipPath id={ghostClipId} clipPathUnits="objectBoundingBox">
            <path d={FOLDER_CLIP_PATH} />
          </clipPath>
        </defs>
      </svg>

      {/* Soft warm gold ambient center spotlight (GPU opacity/scale only) */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.78 }}
        animate={{
          opacity: 1,
          scale: 1,
          transition: { duration: prefersReducedMotion ? 0.2 : 1.0, ease: ORGANIC_EASE },
        }}
        exit={{ opacity: 0, transition: { duration: 0.3 } }}
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(680px circle at 50% 48%, rgba(198, 148, 64, 0.16) 0%, rgba(154, 104, 28, 0.05) 42%, transparent 72%)',
        }}
      />

      {/* TOP FLOATING BAR */}
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: prefersReducedMotion ? 0 : -14 }}
        animate={{
          opacity: 1,
          y: 0,
          transition: {
            duration: prefersReducedMotion ? 0.22 : 0.55,
            delay: prefersReducedMotion ? 0 : 0.18,
            ease: ORGANIC_EASE,
          },
        }}
        exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -10, transition: { duration: 0.2 } }}
        className="relative z-30 w-full max-w-[1400px] mx-auto px-4 sm:px-8 pt-5 sm:pt-7 pb-2 flex items-start sm:items-center justify-between gap-4 shrink-0"
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider px-3 py-0.5 rounded-full bg-[#C69440]/15 border border-[#C69440]/35 text-[#F5D791]">
              {project.category}
            </span>
            <span className="text-xs font-mono text-gray-400">
              {total} Samples
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-display font-extrabold text-[#FDFBF7] tracking-tight truncate">
            {project.title}
          </h2>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close showcase modal"
          className="w-10 h-10 rounded-full bg-[#121218] border border-white/15 text-gray-300 hover:text-white hover:border-[#C69440] hover:bg-[#C69440]/10 inline-flex items-center justify-center transition-colors shrink-0"
        >
          <X className="w-5 h-5" />
        </button>
      </motion.div>

      {/* CENTER STAGE: TREE-GROWTH REVEAL -> SINGLE HORIZONTAL ROW */}
      <div className="relative flex-1 min-h-0 w-full flex items-center justify-center px-4 sm:px-8 py-4">
        {/* Subtle hairline gold branch arcs blooming behind the 5 cards on desktop */}
        {isDesktop && !prefersReducedMotion && (
          <motion.svg
            aria-hidden="true"
            viewBox="0 0 1000 380"
            preserveAspectRatio="none"
            className="absolute inset-x-0 bottom-[6%] mx-auto w-full max-w-[1220px] h-[300px] pointer-events-none z-0"
            style={{ transformOrigin: '50% 100%' }}
            initial={{ opacity: 0, scaleY: 0.25 }}
            animate={{
              opacity: [0, 0.45, 0.28, 0],
              scaleY: [0.25, 1, 1, 1],
              transition: {
                duration: 1.55,
                times: [0, 0.28, 0.68, 1],
                ease: ORGANIC_EASE,
              },
            }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
          >
            <g fill="none" stroke="#C69440" strokeWidth="1" strokeOpacity="0.7" vectorEffect="non-scaling-stroke">
              <path d="M 500 380 C 500 260, 260 270, 100 120" />
              <path d="M 500 380 C 500 250, 380 230, 300 95" />
              <path d="M 500 380 L 500 85" />
              <path d="M 500 380 C 500 250, 620 230, 700 95" />
              <path d="M 500 380 C 500 260, 740 270, 900 120" />
            </g>
          </motion.svg>
        )}

        {/* All 5 samples in ONE clean horizontal row */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="relative z-10 w-full max-w-[1380px] mx-auto flex lg:grid lg:grid-cols-5 gap-4 xl:gap-5 items-stretch overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-3 lg:pb-0 scrollbar-none"
        >
          {samples.map((sample, idx) => {
            const branch = getTreeBranchMotion(idx, total, isDesktop, prefersReducedMotion);
            const numLabel = sample.num || String(idx + 1).padStart(2, '0');
            return (
              <motion.div
                key={sample.id || idx}
                initial={branch.initial}
                animate={branch.animate}
                exit={branch.exit}
                style={{
                  transformOrigin: '50% 100%',
                  zIndex: branch.zIndex,
                  willChange: 'transform, opacity',
                }}
                className="relative w-[74vw] sm:w-[44vw] md:w-[32vw] lg:w-auto shrink-0 snap-center flex"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group w-full h-full text-left rounded-2xl overflow-hidden bg-[#111116] border border-white/[0.1] hover:border-[#C69440]/80 flex flex-col transition-[transform,border-color] duration-300 ease-out hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C69440] shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#0a0a0e]">
                    <img
                      src={sample.image}
                      alt={sample.title}
                      loading="eager"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#111116]/75 via-transparent to-black/25 pointer-events-none"
                    />

                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#070709]/80 border border-[#C69440]/40 text-[#F5D791]">
                        <span>{numLabel}</span>
                        {sample.tag && (
                          <>
                            <span className="text-[#C69440]/60">·</span>
                            <span className="truncate max-w-[110px]">{sample.tag}</span>
                          </>
                        )}
                      </span>

                      <span className="w-7 h-7 rounded-full bg-[#070709]/80 border border-white/15 text-[#FDFBF7] inline-flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 shrink-0">
                        <Maximize2 className="w-3.5 h-3.5 text-[#F5D791]" />
                      </span>
                    </div>
                  </div>

                  <div className="p-3.5 sm:p-4 bg-[#111116] border-t border-white/[0.06] flex-1 flex flex-col justify-center">
                    <h3 className="text-sm font-display font-bold text-[#FDFBF7] group-hover:text-[#C69440] transition-colors duration-200 line-clamp-1">
                      {sample.title}
                    </h3>
                    {sample.note && (
                      <p className="text-xs text-gray-400 mt-1 line-clamp-1 leading-relaxed">
                        {sample.note}
                      </p>
                    )}
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom-center ghost frosted envelope pocket that gently opens & recedes */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 bottom-0 -ml-[150px] w-[300px] h-[205px] z-20"
            style={{ transformOrigin: '50% 100%', willChange: 'transform, opacity' }}
            initial={{ opacity: 0.96, y: 12, rotateX: -8, scale: 0.96, transformPerspective: 1000 }}
            animate={{
              opacity: 0,
              y: 112,
              rotateX: -46,
              scale: 0.9,
              transformPerspective: 1000,
              transition: { duration: 0.72, delay: 0.14, ease: ORGANIC_EASE },
            }}
            exit={{
              opacity: [0, 0.9, 0],
              y: [96, 8, 28],
              rotateX: [-40, -10, -18],
              scale: [0.9, 0.98, 0.94],
              transformPerspective: 1000,
              transition: { duration: 0.56, times: [0, 0.52, 1], ease: CLOSE_EASE },
            }}
          >
            <div
              className="w-full h-full backdrop-blur-2xl"
              style={{
                clipPath: `url(#${ghostClipId})`,
                WebkitClipPath: `url(#${ghostClipId})`,
                background:
                  'linear-gradient(180deg, rgba(18, 16, 13, 0.78) 0%, rgba(11, 11, 15, 0.94) 50%, rgba(8, 8, 12, 0.99) 100%)',
                backdropFilter: 'blur(22px) saturate(140%)',
                WebkitBackdropFilter: 'blur(22px) saturate(140%)',
              }}
            />
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 360 250"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id={ghostRimId} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFF2D6" stopOpacity="0.65" />
                  <stop offset="50%" stopColor="#C69440" stopOpacity="0.48" />
                  <stop offset="100%" stopColor="#F5D791" stopOpacity="0.25" />
                </linearGradient>
              </defs>
              <path
                d={FOLDER_RIM_PATH}
                fill="none"
                stroke={`url(#${ghostRimId})`}
                strokeWidth="1.4"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </motion.div>
        )}
      </div>

      {/* BOTTOM FLOATING BAR */}
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 14 }}
        animate={{
          opacity: 1,
          y: 0,
          transition: {
            duration: prefersReducedMotion ? 0.22 : 0.55,
            delay: prefersReducedMotion ? 0 : 0.35,
            ease: ORGANIC_EASE,
          },
        }}
        exit={{ opacity: 0, y: prefersReducedMotion ? 0 : 10, transition: { duration: 0.2 } }}
        className="relative z-30 w-full max-w-[1400px] mx-auto px-4 sm:px-8 pt-2 pb-5 sm:pb-7 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0"
      >
        <span className="text-xs text-gray-400 font-normal">
          Click any sample to enlarge{!isDesktop ? ' · Swipe row to explore' : ''}
        </span>

        <a
          href="#booking-calendar"
          onClick={handleInquireClick}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-extrabold text-white bg-[#C69440] hover:bg-[#d19f4b] transition-[transform,background-color] duration-200 hover:scale-[1.02] active:scale-[0.98]"
        >
          <span>Inquire About Similar Project</span>
          <ArrowUpRight className="w-4 h-4 text-white" />
        </a>
      </motion.div>

      {/* ENLARGED LIGHTBOX PREVIEW */}
      <AnimatePresence>
        {activeSample && (
          <motion.div
            key="sample-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.24, ease: 'easeOut' } }}
            exit={{ opacity: 0, transition: { duration: 0.18, ease: 'easeIn' } }}
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex(null);
            }}
            onTouchStart={handleLightboxTouchStart}
            onTouchEnd={handleLightboxTouchEnd}
            className="fixed inset-0 z-40 bg-black/90 flex flex-col items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex(null);
              }}
              aria-label="Close enlarged preview"
              className="absolute top-5 right-5 sm:top-7 sm:right-8 w-10 h-10 rounded-full bg-[#121218] border border-white/20 text-gray-200 hover:text-white hover:border-[#C69440] inline-flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl flex flex-col items-center"
            >
              <div className="relative w-full flex items-center justify-center">
                <button
                  type="button"
                  onClick={() => setLightboxIndex((prev) => (prev - 1 + total) % total)}
                  aria-label="Previous sample"
                  className="hidden sm:inline-flex mr-4 w-11 h-11 rounded-full bg-[#121218] border border-white/15 text-gray-200 hover:text-[#F5D791] hover:border-[#C69440] items-center justify-center transition-colors shrink-0"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSample.id || lightboxIndex}
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                    animate={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 1, scale: 1, transition: { duration: 0.34, ease: ORGANIC_EASE } }
                    }
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0, transition: { duration: 0.15 } }
                        : { opacity: 0, scale: 0.96, transition: { duration: 0.18 } }
                    }
                    className="rounded-2xl overflow-hidden border border-[#C69440]/40 bg-[#0b0b0f] shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
                  >
                    <img
                      src={activeSample.image}
                      alt={activeSample.title}
                      decoding="async"
                      className="max-h-[68vh] w-auto max-w-[86vw] sm:max-w-[70vw] object-contain block"
                    />
                  </motion.div>
                </AnimatePresence>

                <button
                  type="button"
                  onClick={() => setLightboxIndex((prev) => (prev + 1) % total)}
                  aria-label="Next sample"
                  className="hidden sm:inline-flex ml-4 w-11 h-11 rounded-full bg-[#121218] border border-white/15 text-gray-200 hover:text-[#F5D791] hover:border-[#C69440] items-center justify-center transition-colors shrink-0"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Lightbox Caption & Mobile Arrows */}
              <div className="mt-5 w-full max-w-xl text-center space-y-1.5">
                <div className="flex items-center justify-center gap-2 text-xs font-mono">
                  <span className="text-[#C69440] font-bold">
                    {activeSample.num || String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                    {String(total).padStart(2, '0')}
                  </span>
                  {activeSample.tag && (
                    <>
                      <span className="text-gray-600">·</span>
                      <span className="text-[#F5D791]">{activeSample.tag}</span>
                    </>
                  )}
                </div>
                <h3 className="text-lg sm:text-xl font-display font-bold text-[#FDFBF7]">
                  {activeSample.title}
                </h3>
                {activeSample.note && (
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                    {activeSample.note}
                  </p>
                )}

                <div className="pt-2 flex sm:hidden items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((prev) => (prev - 1 + total) % total)}
                    aria-label="Previous sample"
                    className="w-10 h-10 rounded-full bg-[#121218] border border-white/15 text-gray-200 inline-flex items-center justify-center"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((prev) => (prev + 1) % total)}
                    aria-label="Next sample"
                    className="w-10 h-10 rounded-full bg-[#121218] border border-white/15 text-gray-200 inline-flex items-center justify-center"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
