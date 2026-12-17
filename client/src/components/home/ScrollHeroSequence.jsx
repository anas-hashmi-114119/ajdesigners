import React, { useState, useRef, useEffect, useCallback, Suspense, lazy } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion';
import { ArrowRight, ArrowUpRight, Calendar } from 'lucide-react';

const Horizon3DScene = lazy(() =>
  import('./Horizon3DScene').catch(
    () =>
      new Promise((resolve) => setTimeout(resolve, 350)).then(() =>
        import('./Horizon3DScene')
      )
  )
);

/**
 * Generates a high-resolution edge-to-edge SVG wave path:
 * - Left segment (0 -> 690): clean horizontal baseline at y = 120
 * - Right segment (690 -> 1440): smooth rounded sine-wave squiggle
 */
function buildWavePath(amplitude, phase, phaseOffset = 0, ampScale = 1) {
  const width = 1440;
  const baselineY = 70;
  const waveStart = 690;
  const step = 8;
  const points = [`M 0 ${baselineY} L ${waveStart} ${baselineY}`];

  for (let x = waveStart + step; x <= width; x += step) {
    const t = (x - waveStart) / (width - waveStart);
    const envelope = Math.pow(Math.sin(t * Math.PI), 0.85);
    const freq = 4.25 * Math.PI * 2;
    const y =
      baselineY +
      Math.sin(t * freq + phase + phaseOffset) * amplitude * ampScale * envelope;
    points.push(`L ${x} ${y.toFixed(2)}`);
  }

  return points.join(' ');
}

export default function ScrollHeroSequence({
  onScrollToCalendar,
  onScrollToServices,
}) {
  const prefersReducedMotion = useReducedMotion();
  const trackRef = useRef(null);
  const stickyRef = useRef(null);

  // =========================================================================
  // 1:1 DIRECT SCROLL CHOREOGRAPHY (NO SPRING LAG / NO BEHIND-SCROLLING)
  // =========================================================================
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  // Stage 1 (0% -> 20%): Hero content fade & subtle lift
  const heroOpacity = useTransform(scrollYProgress, [0, 0.16, 0.24], [1, 1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.24], [0, -48]);
  const heroPointerEvents = useTransform(scrollYProgress, (v) =>
    v < 0.23 ? 'auto' : 'none'
  );

  // Stage 2 (20% -> 40%): Wave flattens & deep obsidian contrast wipe expands
  const waveScaleFactor = useTransform(scrollYProgress, [0.16, 0.29], [1, 0]);
  const waveBarOpacity = useTransform(
    scrollYProgress,
    [0.2, 0.27, 0.39, 0.43],
    [0, 1, 1, 0]
  );
  const darkWipeScaleY = useTransform(scrollYProgress, [0.22, 0.4], [0, 1]);
  const darkStageOpacity = useTransform(scrollYProgress, [0.35, 0.42], [0, 1]);

  // =========================================================================
  // INTERACTIVE "CLICK AND HOLD" + MAGNETIC BADGE
  // =========================================================================
  const [isHolding, setIsHolding] = useState(false);
  const [shouldMount3D, setShouldMount3D] = useState(false);
  const splitOrigin = useMotionValue('50% 54%');

  const phaseRef = useRef(0);
  const ampRef = useRef(46);
  const holdRef = useRef(0);
  const scrollWaveFactorRef = useRef(1);
  const isHoldingRef = useRef(false);
  const isHeroInViewRef = useRef(true);

  const secondaryPathRef = useRef(null);
  const glowPathRef = useRef(null);
  const primaryPathRef = useRef(null);
  const ringCircleRef = useRef(null);
  const holdLabelRef = useRef(null);
  const magnetRef = useRef(null);
  const heroGlowRef = useRef(null);
  const waveLineRef = useRef(null);
  const heroMouseRef = useRef({ x: 48, y: 28, targetX: 48, targetY: 28 });

  const ringRadius = 26;
  const ringCircumference = 2 * Math.PI * ringRadius;

  useEffect(() => {
    isHoldingRef.current = isHolding;
  }, [isHolding]);

  useEffect(() => {
    const updateSplitOrigin = () => {
      if (!stickyRef.current || !waveLineRef.current) return;
      const stickyRect = stickyRef.current.getBoundingClientRect();
      const waveRect = waveLineRef.current.getBoundingClientRect();
      if (stickyRect.height <= 0) return;
      const centerPx = waveRect.top + waveRect.height / 2 - stickyRect.top;
      splitOrigin.set(`50% ${centerPx.toFixed(1)}px`);
    };

    updateSplitOrigin();
    const unsubOrigin = scrollYProgress.on('change', (v) => {
      if (v <= 0.25) {
        updateSplitOrigin();
      }
    });
    window.addEventListener('resize', updateSplitOrigin);
    return () => {
      unsubOrigin();
      window.removeEventListener('resize', updateSplitOrigin);
    };
  }, [scrollYProgress, splitOrigin]);

  useEffect(() => {
    const unsubMount = scrollYProgress.on('change', (v) => {
      if (v >= 0.08) {
        setShouldMount3D(true);
      }
    });
    const idleTimer = setTimeout(() => {
      setShouldMount3D(true);
    }, 2200);
    return () => {
      unsubMount();
      clearTimeout(idleTimer);
    };
  }, [scrollYProgress]);

  useEffect(() => {
    return waveScaleFactor.on('change', (latest) => {
      scrollWaveFactorRef.current = latest;
    });
  }, [waveScaleFactor]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        isHeroInViewRef.current = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    if (trackRef.current) observer.observe(trackRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    let frameId;
    let lastTime = performance.now();

    const animate = (now) => {
      frameId = requestAnimationFrame(animate);
      if (!isHeroInViewRef.current || scrollWaveFactorRef.current <= 0.01) {
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Smoothly follow cursor with the Stage 1 golden radial background glow (only while moving)
      const hm = heroMouseRef.current;
      const dx = hm.targetX - hm.x;
      const dy = hm.targetY - hm.y;
      if (Math.abs(dx) > 0.05 || Math.abs(dy) > 0.05) {
        const lerpFactor = Math.min(1, dt * 6.5);
        hm.x += dx * lerpFactor;
        hm.y += dy * lerpFactor;
        if (heroGlowRef.current) {
          heroGlowRef.current.style.backgroundImage = `radial-gradient(680px circle at ${hm.x.toFixed(2)}% ${hm.y.toFixed(2)}%, rgba(221, 167, 79, 0.22) 0%, rgba(198, 147, 65, 0.11) 38%, rgba(158, 111, 36, 0.04) 62%, rgba(7, 7, 9, 0) 80%)`;
        }
      }

      const targetHold = isHoldingRef.current ? 1 : 0;
      const holdRate = isHoldingRef.current ? 1.2 : 2.6;
      holdRef.current +=
        (targetHold - holdRef.current) * Math.min(1, dt * holdRate * 3.5);
      if (Math.abs(holdRef.current - targetHold) < 0.002) {
        holdRef.current = targetHold;
      }

      if (ringCircleRef.current) {
        ringCircleRef.current.style.strokeDashoffset = String(
          ringCircumference * (1 - holdRef.current)
        );
      }
      if (holdLabelRef.current) {
        const nextText =
          holdRef.current > 0.9 ? 'Signal Supercharged' : 'Click and hold';
        if (holdLabelRef.current.textContent !== nextText) {
          holdLabelRef.current.textContent = nextText;
        }
      }

      const speed = 1.7 + holdRef.current * 7.0;
      phaseRef.current += dt * speed;

      const targetAmp = (46 + holdRef.current * 44) * scrollWaveFactorRef.current;
      ampRef.current += (targetAmp - ampRef.current) * Math.min(1, dt * 10);

      const primaryD = buildWavePath(ampRef.current, phaseRef.current, 0, 1);
      const secondaryD = buildWavePath(ampRef.current, phaseRef.current, 1.25, 0.55);

      if (secondaryPathRef.current) {
        secondaryPathRef.current.setAttribute('d', secondaryD);
      }
      if (glowPathRef.current) {
        glowPathRef.current.setAttribute('d', primaryD);
      }
      if (primaryPathRef.current) {
        primaryPathRef.current.setAttribute('d', primaryD);
      }
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [prefersReducedMotion, ringCircumference]);

  const handleHoldStart = useCallback(() => setIsHolding(true), []);
  const handleHoldEnd = useCallback(() => setIsHolding(false), []);

  const handleBadgeMouseMove = (e) => {
    if (!magnetRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    magnetRef.current.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
  };

  const handleBadgeMouseLeave = () => {
    if (magnetRef.current) {
      magnetRef.current.style.transform = 'translate3d(0px, 0px, 0)';
    }
    setIsHolding(false);
  };

  const handleHeroMouseMove = useCallback(
    (e) => {
      if (prefersReducedMotion || !stickyRef.current) return;
      const rect = stickyRef.current.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      heroMouseRef.current.targetX = ((e.clientX - rect.left) / rect.width) * 100;
      heroMouseRef.current.targetY = ((e.clientY - rect.top) / rect.height) * 100;
    },
    [prefersReducedMotion]
  );

  const handleHeroMouseLeave = useCallback(() => {
    heroMouseRef.current.targetX = 48;
    heroMouseRef.current.targetY = 28;
  }, []);

  return (
    <section
      id="hero-top"
      ref={trackRef}
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={handleHeroMouseLeave}
      aria-label="AJ Designers Hero Experience"
      className="relative w-full h-[200vh] sm:h-[220vh] bg-[#070709]"
    >
      {/* PINNED STICKY VIEWPORT */}
      <div ref={stickyRef} className="sticky top-0 h-[100dvh] w-full overflow-hidden">
        {/* =============================================================== */}
        {/* STAGE 1: WARM DARK OBSIDIAN & AMBER-GOLD HERO (MATCHING REF)    */}
        {/* =============================================================== */}
        <div
          ref={heroGlowRef}
          className="absolute inset-0 bg-[#070709] text-white flex flex-col"
          style={{
            backgroundImage:
              'radial-gradient(680px circle at 48% 28%, rgba(221, 167, 79, 0.22) 0%, rgba(198, 147, 65, 0.11) 38%, rgba(158, 111, 36, 0.04) 62%, rgba(7, 7, 9, 0) 80%)',
          }}
        >
          <motion.div
            style={{
              opacity: heroOpacity,
              y: heroY,
              pointerEvents: heroPointerEvents,
            }}
            className="relative z-10 flex flex-col justify-between gap-2 h-full pt-[72px] sm:pt-[80px] pb-5 sm:pb-8"
          >
            {/* TOP-LEFT DISPLAY HEADLINE */}
            <div className="flex-1 flex items-center max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
              <div className="inline-flex flex-col items-start max-w-full space-y-2 sm:space-y-2.5">
                <div className="eyebrow-glow inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-gold-400 text-[9.5px] sm:text-[13px] font-semibold uppercase tracking-[0.04em] shadow-sm">
                  <span className="w-1 h-1.5 rounded-full bg-gold-400 animate-pulse shrink-0" />
                  <span>AI-Creative Impact, Digital Growth.</span>
                </div>

                <h1 className="font-display">
                  <span className="block text-[clamp(2.05rem,3.6vw,7rem)] sm:text-[clamp(2.9rem,3.6vw,7rem)] font-bold tracking-[-0.02em] text-white/95 leading-[1]">
                    Stop the Scroll
                  </span>
                  <span className="block text-[clamp(2.15rem,4vw,4.9rem)] sm:text-[clamp(2.8rem,4vw,4.9rem)] font-extrabold tracking-[-0.025em] leading-[1] mt-0.5 bg-gradient-to-br from-[#FFF6DC] via-[#DFB05A] to-[#9A681C] bg-clip-text text-transparent">
                    Scale Your Brand.
                  </span>
                </h1>
              </div>
            </div>

            {/* MIDDLE: FULL-WIDTH DUAL-HARMONIC GRADIENT WAVE + MAGNETIC BADGE */}
            <div ref={waveLineRef} className="relative w-full flex items-center shrink-0">
              <svg
                viewBox="0 0 1440 140"
                preserveAspectRatio="none"
                className="w-full h-[56px] sm:h-[72px] lg:h-[82px] overflow-visible"
              >
                <defs>
                  <linearGradient
                    id="ajWaveGradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#9E6F24" />
                    <stop offset="35%" stopColor="#C69440" />
                    <stop offset="68%" stopColor="#DDA74F" />
                    <stop offset="88%" stopColor="#FFF1D2" />
                    <stop offset="100%" stopColor="#C69440" />
                  </linearGradient>
                </defs>

                {/* Secondary Trailing Harmonic Echo */}
                <path
                  ref={secondaryPathRef}
                  d={buildWavePath(46, 0, 1.25, 0.55)}
                  fill="none"
                  stroke="url(#ajWaveGradient)"
                  strokeWidth={2}
                  strokeLinecap="round"
                  opacity={0.32}
                />

                {/* Soft Ambient Glow Stroke */}
                <path
                  ref={glowPathRef}
                  d={buildWavePath(46, 0, 0, 1)}
                  fill="none"
                  stroke="url(#ajWaveGradient)"
                  strokeWidth={isHolding ? 11 : 7}
                  strokeLinecap="round"
                  opacity={0.22}
                />

                {/* Crisp Primary Gradient Wave */}
                <path
                  ref={primaryPathRef}
                  d={buildWavePath(46, 0, 0, 1)}
                  fill="none"
                  stroke="url(#ajWaveGradient)"
                  strokeWidth={isHolding ? 5 : 3.5}
                  strokeLinecap="round"
                />
              </svg>

              {/* Magnetic Interactive "Click and hold" Pill Button */}
              <div className="absolute left-1/2 sm:left-[54%] top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                <div
                  ref={magnetRef}
                  style={{
                    transform: 'translate3d(0px, 0px, 0)',
                    transition: 'transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  <button
                    type="button"
                    onPointerDown={handleHoldStart}
                    onPointerUp={handleHoldEnd}
                    onPointerCancel={handleHoldEnd}
                    onMouseMove={handleBadgeMouseMove}
                    onMouseLeave={handleBadgeMouseLeave}
                    className={`group relative inline-flex items-center gap-2.5 sm:gap-3 px-4 py-2 sm:py-2.5 rounded-full select-none touch-none transition-all duration-300 ${isHolding
                      ? 'scale-95 bg-[#1b160e] text-[#FFF1D2] shadow-[0_0_32px_rgba(198,148,64,0.55)]'
                      : 'bg-[#070709] text-white hover:bg-[#191510] hover:text-[#F5D791] hover:shadow-[0_0_24px_rgba(198,148,64,0.4)] hover:scale-105 shadow-[0_12px_30px_rgba(0,0,0,0.65)]'
                      } border border-[#C69440]/55 hover:border-[#C69440]`}
                  >
                    {isHolding && (
                      <span className="absolute inset-0 rounded-full border border-[#F5D791]/70 animate-ping pointer-events-none" />
                    )}

                    <span className="relative w-6 h-6 sm:w-7 sm:h-7 flex items-center justify-center shrink-0">
                      <svg className="w-full h-full -rotate-90" viewBox="0 0 60 60">
                        <circle
                          cx="30"
                          cy="30"
                          r={ringRadius}
                          fill="none"
                          stroke="rgba(255,255,255,0.18)"
                          strokeWidth="4"
                        />
                        <circle
                          ref={ringCircleRef}
                          cx="30"
                          cy="30"
                          r={ringRadius}
                          fill="none"
                          stroke="#F5D791"
                          strokeWidth="4"
                          strokeLinecap="round"
                          strokeDasharray={ringCircumference}
                          strokeDashoffset={ringCircumference}
                        />
                      </svg>
                      <span
                        className={`absolute w-2 h-2 rounded-full transition-transform duration-200 ${isHolding
                          ? 'bg-[#FFF1D2] scale-125'
                          : 'bg-[#C69440] group-hover:scale-110'
                          }`}
                      />
                    </span>
                    <span
                      ref={holdLabelRef}
                      className="text-[11px] sm:text-xs font-semibold tracking-wide pr-1 whitespace-nowrap"
                    >
                      Click and hold
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* HERO FOOTER: SHORT SUBTITLE (LEFT) + CTAs (RIGHT) */}
            <div className="flex-1 flex items-center max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
              <div className="w-full flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-5 lg:gap-8">
                {/* Concise, Humanized Supporting Copy */}
                <p className="text-xs text-left sm:text-sm md:text-base text-gray-300 max-w-[440px] leading-relaxed font-normal">
                  Creative visuals, powerful branding, and engaging video ads built to elevate ambitious brands.</p>

                {/* Primary & Secondary CTA Buttons */}
                <div className="flex flex-col sm:flex-row lg:mx-20 items-start sm:items-center justify-start gap-3 sm:gap-4 w-full lg:w-auto shrink-0">
                  <a
                    href="#booking-calendar"
                    onClick={onScrollToCalendar}
                    data-cursor-text="BOOK CALL"
                    className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-full text-xs sm:text-sm font-extrabold text-white bg-[#C69440] hover:bg-[#d19f4b] hover:shadow-[0_0_24px_rgba(198,148,64,0.45)] hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 border border-[#C69440] shrink-0 shadow-lg"
                  >
                    <Calendar className="w-4 h-4 shrink-0" />
                    <span>Book a Free Creative Call</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </a>

                  <a
                    href="#showcase-tunnel"
                    onClick={(e) => {
                      e.preventDefault();
                      const el = document.getElementById('showcase-tunnel');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                      else if (onScrollToServices) onScrollToServices(e);
                    }}
                    data-cursor-text="WORK"
                    className="group inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-3 sm:py-3.5 rounded-full text-xs sm:text-sm font-semibold text-gray-200 bg-[#070709] hover:bg-[#191510] hover:text-[#F5D791] border border-white/[0.14] hover:border-[#C69440] hover:shadow-[0_0_24px_rgba(198,148,64,0.4)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shrink-0 shadow-md"
                  >
                    <span>Explore Our Work</span>
                    <ArrowUpRight className="w-4 h-4 text-[#C69440] group-hover:text-[#F5D791] transition-colors shrink-0" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* =============================================================== */}
        {/* STAGE 2: SCROLL-SCRUBBED WAVE WIPE INTO DEEP CONTRAST STAGE     */}
        {/* =============================================================== */}
        <motion.div
          style={{
            scaleY: darkWipeScaleY,
            transformOrigin: splitOrigin,
          }}
          className="absolute inset-0 bg-[#050507] z-20 pointer-events-none flex flex-col justify-between"
        >
          <motion.div
            style={{ opacity: waveBarOpacity }}
            className="w-full h-1.5 bg-[#C69440] shadow-[0_0_24px_rgba(198,148,64,0.85)]"
          />
          <motion.div
            style={{ opacity: waveBarOpacity }}
            className="w-full h-1.5 bg-[#C69440] shadow-[0_0_24px_rgba(198,148,64,0.85)]"
          />
        </motion.div>

        {/* =============================================================== */}
        {/* STAGE 3 & 4: TRUE WEBGL 3D HORIZON WORDMARK & SPHERE PORTAL ZOOM */}
        {/* =============================================================== */}
        <motion.div
          style={{
            opacity: darkStageOpacity,
          }}
          className="absolute inset-0 bg-[#070502] z-30 pointer-events-none"
        >
          {shouldMount3D && (
            <Suspense fallback={<div className="w-full h-full bg-[#070502]" />}>
              <Horizon3DScene
                scrollYProgress={scrollYProgress}
                prefersReducedMotion={prefersReducedMotion}
              />
            </Suspense>
          )}
        </motion.div>

      </div>
    </section>
  );
}
