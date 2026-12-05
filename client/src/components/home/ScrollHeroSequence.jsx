import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { ArrowRight, ArrowUpRight, Calendar } from 'lucide-react';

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

const WORDMARK_LETTERS = [
  { type: 'logo', sx: -190, sy: -150, sr: -20, ss: 0.65, delay: 0.0 },
  { char: 'D', sx: -65, sy: -190, sr: -14, ss: 0.7, delay: 0.02 },
  { char: 'e', sx: -100, sy: 140, sr: 16, ss: 0.65, delay: 0.032 },
  { char: 's', sx: 20, sy: -175, sr: -18, ss: 0.65, delay: 0.044 },
  { char: 'i', sx: 0, sy: 185, sr: 12, ss: 0.65, delay: 0.056 },
  { char: 'g', sx: 80, sy: -185, sr: 22, ss: 0.7, delay: 0.068 },
  { char: 'n', sx: 130, sy: 150, sr: -16, ss: 0.65, delay: 0.08 },
  { char: 'e', sx: 175, sy: -160, sr: 18, ss: 0.65, delay: 0.092 },
  { char: 'r', sx: 215, sy: 135, sr: -22, ss: 0.65, delay: 0.104 },
  { char: 's', sx: 250, sy: -140, sr: 24, ss: 0.65, delay: 0.116 },
];

function AnimatedWordmarkLetter({
  letter,
  idx,
  progress,
  iDotRef,
  dotDomOpacity,
  prefersReducedMotion,
}) {
  const start = 0.41 + letter.delay;
  const end = 0.54 + letter.delay;

  // Offset from the 'i' letter (index 4) for 3D camera fly-past
  const offsetFromI = idx - 4;
  const flyX = prefersReducedMotion ? 0 : offsetFromI * 115;
  const flyY = prefersReducedMotion ? 0 : idx === 4 ? 155 : 55 + Math.abs(offsetFromI) * 16;
  const flyRotate = prefersReducedMotion ? 0 : offsetFromI * -4.5;
  const flyScale = prefersReducedMotion ? 1 : idx === 4 ? 2.1 : 2.3 + Math.abs(offsetFromI) * 0.22;

  const initX = prefersReducedMotion ? 0 : letter.sx;
  const initY = prefersReducedMotion ? 0 : letter.sy;
  const initRotate = prefersReducedMotion ? 0 : letter.sr;
  const initScale = prefersReducedMotion ? 1 : letter.ss;

  const x = useTransform(progress, [start, end, 0.74, 0.87], [initX, 0, 0, flyX]);
  const y = useTransform(progress, [start, end, 0.74, 0.87], [initY, 0, 0, flyY]);
  const rotate = useTransform(
    progress,
    [start, end, 0.74, 0.87],
    [initRotate, 0, 0, flyRotate]
  );
  const scale = useTransform(
    progress,
    [start, end, 0.74, 0.87],
    [initScale, 1, 1, flyScale]
  );
  const opacity = useTransform(
    progress,
    [start, start + 0.05, 0.75, 0.86],
    [0, 1, 1, 0]
  );

  if (letter.type === 'logo') {
    return (
      <motion.span
        style={{ x, y, rotate, scale, opacity }}
        className="relative inline-flex items-baseline will-change-transform text-[clamp(2.5rem,10vw,9rem)] mr-0.5 sm:mr-1.5"
      >
        <img
          src="/logo.png?v=3"
          alt="AJ"
          className="h-[1.36em] w-auto object-contain block translate-y-[0.41em]"
          style={{
            filter:
              'drop-shadow(0 0 18px rgba(245, 215, 145, 0.28)) drop-shadow(0 12px 24px rgba(0,0,0,0.85))',
          }}
        />
      </motion.span>
    );
  }

  // Use dotless 'ı' for 'i' so our circular rounded dot IS the actual dot of 'i'
  const displayChar = letter.char === 'i' ? '\u0131' : letter.char;
  const isI = letter.char === 'i';

  return (
    <motion.span
      style={{ x, y, rotate, scale }}
      className="relative inline-block will-change-transform"
    >
      {/* Letter Body & 3D Depth */}
      <motion.span style={{ opacity }} className="relative block">
        {/* Sleek Sculpted 3D Depth Layers */}
        {[3, 2, 1].map((layer) => (
          <span
            key={layer}
            aria-hidden="true"
            className="absolute inset-0 font-display font-semibold tracking-[-0.015em] leading-none text-[clamp(2.5rem,10vw,9rem)] pointer-events-none"
            style={{
              color: layer === 3 ? '#2A1A06' : layer === 2 ? '#5A3C10' : '#8E6322',
              transform: `translate3d(0px, ${layer * 0.95}px, -${layer * 3.5}px)`,
            }}
          >
            {displayChar}
          </span>
        ))}

        {/* Front Luminous Champagne-Pearl Face */}
        <span
          className="relative block font-display font-semibold tracking-[-0.015em] leading-none text-[clamp(2.5rem,10vw,9rem)] bg-clip-text text-transparent"
          style={{
            backgroundImage:
              'linear-gradient(180deg, #FFFFFF 0%, #FFF7E4 48%, #F3CF82 100%)',
            filter:
              'drop-shadow(0 0 18px rgba(245, 215, 145, 0.35)) drop-shadow(0 10px 22px rgba(0,0,0,0.82))',
          }}
        >
          {displayChar}
        </span>
      </motion.span>

      {/* The single circular rounded dot of 'i' — hands off to crisp vector 3D sphere at 0.74 */}
      {isI && (
        <motion.span
          ref={iDotRef}
          style={{
            opacity: dotDomOpacity,
            background:
              'radial-gradient(circle at 35% 30%, #FFFFFF 0%, #FFF9EB 35%, #F5D791 75%, #DDA74F 100%)',
            boxShadow:
              '0 0 14px rgba(255, 246, 223, 0.75), 0 2px 0 #8E6322, 0 6px 14px rgba(0,0,0,0.65)',
          }}
          className="absolute top-[0.06em] inset-x-0 mx-auto w-[0.17em] h-[0.17em] text-[clamp(2.5rem,10vw,9rem)] rounded-full pointer-events-none"
        />
      )}
    </motion.span>
  );
}

export default function ScrollHeroSequence({
  onScrollToCalendar,
  onScrollToServices,
}) {
  const prefersReducedMotion = useReducedMotion();
  const trackRef = useRef(null);
  const stickyRef = useRef(null);
  const iDotRef = useRef(null);
  const [dotMetrics, setDotMetrics] = useState({
    x: 640,
    y: 360,
    r: 12,
    vw: 1280,
    vh: 800,
  });

  // =========================================================================
  // 1:1 DIRECT SCROLL CHOREOGRAPHY (NO SPRING LAG / NO BEHIND-SCROLLING)
  // =========================================================================
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    const updateDotCenter = () => {
      if (iDotRef.current && stickyRef.current) {
        const dotRect = iDotRef.current.getBoundingClientRect();
        const stickyRect = stickyRef.current.getBoundingClientRect();
        if (stickyRect.width > 0 && stickyRect.height > 0 && dotRect.width > 0) {
          const x = dotRect.left + dotRect.width / 2 - stickyRect.left;
          const y = dotRect.top + dotRect.height / 2 - stickyRect.top;
          const r = dotRect.width / 2;
          setDotMetrics({
            x: Number(x.toFixed(2)),
            y: Number(y.toFixed(2)),
            r: Number(r.toFixed(2)),
            vw: Math.round(stickyRect.width),
            vh: Math.round(stickyRect.height),
          });
        }
      }
    };
    updateDotCenter();
    const rafId = requestAnimationFrame(updateDotCenter);
    const unsubDot = scrollYProgress.on('change', (v) => {
      if (v >= 0.62 && v <= 0.76) {
        updateDotCenter();
      }
    });
    window.addEventListener('resize', updateDotCenter);
    return () => {
      cancelAnimationFrame(rafId);
      unsubDot();
      window.removeEventListener('resize', updateDotCenter);
    };
  }, [scrollYProgress]);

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

  // Stage 3 (40% -> 82%): Horizon beam, 3D wordmark assembly, framing copy & pillars
  const horizonScaleX = useTransform(scrollYProgress, [0.38, 0.49], [0.04, 1]);
  const horizonOpacity = useTransform(
    scrollYProgress,
    [0.38, 0.45, 0.74, 0.82],
    [0, 1, 1, 0]
  );
  const horizonY = useTransform(scrollYProgress, [0.74, 0.84], [0, prefersReducedMotion ? 0 : 56]);
  const reflectionOpacity = useTransform(
    scrollYProgress,
    [0.48, 0.59, 0.73, 0.80],
    [0, 0.38, 0.38, 0]
  );
  const framingOpacity = useTransform(
    scrollYProgress,
    [0.46, 0.57, 0.72, 0.78],
    [0, 1, 1, 0]
  );
  const metricsY = useTransform(
    scrollYProgress,
    [0.49, 0.60],
    [prefersReducedMotion ? 0 : 18, 0]
  );
  const metricsOpacity = useTransform(
    scrollYProgress,
    [0.49, 0.59, 0.72, 0.78],
    [0, 1, 1, 0]
  );

  // Stage 4 (74% -> 98%): Crisp Vector 3D Sphere Zoom into the 'i' dot (zero blur)
  const maxDotRadius = Math.ceil(
    Math.hypot(dotMetrics.vw, dotMetrics.vh) * 0.75
  );
  const dotDomOpacity = useTransform(scrollYProgress, [0.735, 0.745], [1, 0]);
  const dotSvgOpacity = useTransform(scrollYProgress, [0.735, 0.745], [0, 1]);
  const dotSvgCx = useTransform(
    scrollYProgress,
    [0.74, 0.88],
    [dotMetrics.x, dotMetrics.vw / 2]
  );
  const dotSvgCy = useTransform(
    scrollYProgress,
    [0.74, 0.88],
    [dotMetrics.y, dotMetrics.vh / 2]
  );
  const dotSvgR = useTransform(
    scrollYProgress,
    [0.74, 0.84, 0.97],
    [dotMetrics.r, Math.max(dotMetrics.r * 5.5, 72), maxDotRadius]
  );
  const dotRing1R = useTransform(
    scrollYProgress,
    [0.76, 0.93],
    [dotMetrics.r * 0.6, maxDotRadius * 0.65]
  );
  const dotRing2R = useTransform(
    scrollYProgress,
    [0.79, 0.96],
    [dotMetrics.r * 0.4, maxDotRadius * 0.85]
  );
  const dotRingsOpacity = useTransform(
    scrollYProgress,
    [0.76, 0.81, 0.89, 0.94],
    [0, 0.45, 0.3, 0]
  );
  const dotBrightOpacity = useTransform(
    scrollYProgress,
    [0.84, 0.95],
    [0, 1]
  );

  // =========================================================================
  // INTERACTIVE "CLICK AND HOLD" + MAGNETIC BADGE + STAGE 3 PARALLAX
  // =========================================================================
  const [isHolding, setIsHolding] = useState(false);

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
  const wordmarkTiltRef = useRef(null);

  const ringRadius = 26;
  const ringCircumference = 2 * Math.PI * ringRadius;

  useEffect(() => {
    isHoldingRef.current = isHolding;
  }, [isHolding]);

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

  const handleStageMouseMove = (e) => {
    if (prefersReducedMotion || !wordmarkTiltRef.current) return;
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
    const rx = 8 - ny * 4;
    const ry = nx * 5;
    wordmarkTiltRef.current.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(3px)`;
  };

  return (
    <section
      id="hero-top"
      ref={trackRef}
      onMouseMove={handleStageMouseMove}
      aria-label="AJ Designers Hero Experience"
      className="relative w-full h-[240vh] sm:h-[310vh] bg-[#070709]"
    >
      {/* PINNED STICKY VIEWPORT */}
      <div ref={stickyRef} className="sticky top-0 h-[100dvh] w-full overflow-hidden">
        {/* =============================================================== */}
        {/* STAGE 1: WARM DARK OBSIDIAN & AMBER-GOLD HERO (MATCHING REF)    */}
        {/* =============================================================== */}
        <div
          className="absolute inset-0 bg-[#070709] text-white flex flex-col justify-center"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 68% 54% at 48% 28%, rgba(198, 147, 65, 0.17) 0%, rgba(158, 111, 36, 0.08) 46%, rgba(7, 7, 9, 0) 76%)',
          }}
        >
          <motion.div
            style={{
              opacity: heroOpacity,
              y: heroY,
              pointerEvents: heroPointerEvents,
            }}
            className="relative z-10 flex flex-col justify-between gap-3 sm:gap-6 h-full sm:max-h-[760px] my-auto pt-20 sm:pt-28 pb-6 sm:pb-12"
          >
            {/* TOP-LEFT DISPLAY HEADLINE */}
            <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl space-y-4 sm:space-y-5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-gold-400 text-[10px] sm:text-xs font-semibold uppercase tracking-wider shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" />
                  <span>END-TO-END DIGITAL &amp; CREATIVE GROWTH</span>
                </div>

                <h1 className="font-display">
                  <span className="block text-[clamp(1.9rem,3.4vw,3rem)] font-bold tracking-[-0.02em] text-white/95 leading-[1.15]">
                    Stop the Scroll.
                  </span>
                  <span
                    className="block text-[clamp(2.8rem,5.6vw,4.9rem)] font-extrabold tracking-[-0.025em] leading-[1.05] mt-1.5 bg-clip-text text-transparent"
                    style={{
                      backgroundImage:
                        'linear-gradient(135deg, #FFF1D2 0%, #F5D791 38%, #DDA74F 72%, #C69341 100%)',
                    }}
                  >
                    Scale Your Brand.
                  </span>
                </h1>
              </div>
            </div>

            {/* MIDDLE: FULL-WIDTH DUAL-HARMONIC GRADIENT WAVE + MAGNETIC BADGE */}
            <div className="relative w-full flex items-center">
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
                    <stop offset="35%" stopColor="#C69341" />
                    <stop offset="68%" stopColor="#DDA74F" />
                    <stop offset="88%" stopColor="#FFF1D2" />
                    <stop offset="100%" stopColor="#C69341" />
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
                    className={`group relative inline-flex items-center gap-2.5 sm:gap-3 px-4 py-2 sm:py-2.5 rounded-full select-none touch-none transition-all duration-300 ${
                      isHolding
                        ? 'scale-95 bg-[#181820] text-[#FFF1D2] shadow-[0_0_35px_rgba(245,215,145,0.5)]'
                        : 'bg-[#111116]/90 backdrop-blur-md text-white hover:scale-105 shadow-[0_12px_30px_rgba(0,0,0,0.65)]'
                    } border border-[#C69341]/55`}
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
                        className={`absolute w-2 h-2 rounded-full transition-transform duration-200 ${
                          isHolding
                            ? 'bg-[#FFF1D2] scale-125'
                            : 'bg-[#C69341] group-hover:scale-110'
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
            <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 lg:gap-8">
                {/* Concise, Shortened Supporting Copy */}
                <p className="text-xs sm:text-sm md:text-base text-gray-300 max-w-[440px] leading-relaxed font-normal">
                  AI creative production, social media management, and paid campaigns engineered to turn attention into revenue.
                </p>

                {/* Primary & Secondary CTA Buttons */}
                <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
                  <a
                    href="#booking-calendar"
                    onClick={onScrollToCalendar}
                    data-cursor-text="BOOK CALL"
                    className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-full text-xs sm:text-sm font-extrabold text-black bg-gradient-to-r from-[#FFF1D2] via-[#F5D791] to-[#C69341] hover:shadow-glow-gold hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 border border-white/30 shrink-0 shadow-lg"
                  >
                    <Calendar className="w-4 h-4 shrink-0" />
                    <span>Book a Free Strategy Call</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </a>

                  <a
                    href="#services-section"
                    onClick={onScrollToServices}
                    data-cursor-text="SERVICES"
                    className="inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-3 sm:py-3.5 rounded-full text-xs sm:text-sm font-semibold text-gray-200 bg-[#111116] hover:bg-[#181820] hover:text-white border border-white/[0.12] hover:border-gold-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shrink-0 shadow-md"
                  >
                    <span>Explore Services</span>
                    <ArrowUpRight className="w-4 h-4 text-gold-400 shrink-0" />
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
          }}
          className="absolute inset-0 bg-[#050507] origin-center z-20 pointer-events-none flex flex-col justify-between"
        >
          <motion.div
            style={{ opacity: waveBarOpacity }}
            className="w-full h-1.5 bg-gradient-to-r from-[#9E6F24] via-[#FFF1D2] to-[#C69341] shadow-[0_0_28px_rgba(245,215,145,0.9)]"
          />
          <motion.div
            style={{ opacity: waveBarOpacity }}
            className="w-full h-1.5 bg-gradient-to-r from-[#C69341] via-[#FFF1D2] to-[#9E6F24] shadow-[0_0_28px_rgba(245,215,145,0.9)]"
          />
        </motion.div>

        {/* =============================================================== */}
        {/* STAGE 3: SINGLE-LINE WATER HORIZON & 3D LETTER ASSEMBLY         */}
        {/* =============================================================== */}
        <motion.div
          style={{
            opacity: darkStageOpacity,
          }}
          className="absolute inset-0 bg-[#000000] z-30 pointer-events-none flex flex-col"
        >
          {/* TOP HALF: SKY ATMOSPHERE + WORDMARK FLUSH ON BOTTOM */}
          <div
            className="relative w-full h-[55%] flex flex-col justify-end items-center pt-24 sm:pt-28"
            style={{
              background:
                'linear-gradient(to bottom, #030304 0%, #080709 45%, #161008 76%, #291B0A 95%, rgba(198, 147, 65, 0.25) 100%)',
            }}
          >
            {/* Soft Central Horizon Glow behind Wordmark */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse 48% 55% at 50% 100%, rgba(255, 241, 210, 0.24) 0%, rgba(221, 167, 79, 0.1) 48%, transparent 78%)',
              }}
            />

            {/* Wordmark sitting flush on the 1px horizon edge */}
            <div className="relative z-10 w-full flex justify-center px-4">
              <div
                ref={wordmarkTiltRef}
                className="relative flex items-baseline justify-center select-none translate-y-[3px]"
                style={{
                  transform: prefersReducedMotion
                    ? 'translateY(3px)'
                    : 'perspective(1000px) rotateX(8deg) rotateY(0deg) translateY(3px)',
                  transformStyle: 'preserve-3d',
                  transition: prefersReducedMotion ? 'none' : 'transform 0.25s ease-out',
                }}
              >
                {WORDMARK_LETTERS.map((letter, idx) => (
                  <AnimatedWordmarkLetter
                    key={idx}
                    idx={idx}
                    letter={letter}
                    progress={scrollYProgress}
                    iDotRef={iDotRef}
                    dotDomOpacity={dotDomOpacity}
                    prefersReducedMotion={prefersReducedMotion}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* LUMINOUS HORIZON BEAM WITH ORGANIC LEFT RIPPLE */}
          <motion.div
            style={{
              scaleX: horizonScaleX,
              opacity: horizonOpacity,
              y: horizonY,
            }}
            className="relative z-20 w-full h-[2px] shrink-0 origin-center overflow-visible"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 1440 40"
              preserveAspectRatio="none"
              className="w-full h-10 -translate-y-1/2 overflow-visible pointer-events-none"
            >
              <defs>
                <linearGradient
                  id="ajHorizonBeamGrad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#9E6F24" stopOpacity="0.55" />
                  <stop offset="18%" stopColor="#E69B56" stopOpacity="0.9" />
                  <stop offset="38%" stopColor="#F5D791" stopOpacity="1" />
                  <stop offset="50%" stopColor="#FFFDF7" stopOpacity="1" />
                  <stop offset="68%" stopColor="#DDA74F" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#8A5D20" stopOpacity="0.6" />
                </linearGradient>
              </defs>
              {/* Wide Atmospheric Horizon Bloom */}
              <path
                d="M 0 20 Q 55 15 110 20 T 215 17 T 315 21 T 410 20 L 1440 20"
                fill="none"
                stroke="url(#ajHorizonBeamGrad)"
                strokeWidth="9"
                strokeLinecap="round"
                opacity="0.22"
                style={{ filter: 'blur(4px)' }}
              />
              {/* Soft Mid Glow */}
              <path
                d="M 0 20 Q 55 15 110 20 T 215 17 T 315 21 T 410 20 L 1440 20"
                fill="none"
                stroke="url(#ajHorizonBeamGrad)"
                strokeWidth="3.2"
                strokeLinecap="round"
                opacity="0.55"
              />
              {/* Razor-Sharp Luminous Core */}
              <path
                d="M 0 20 Q 55 15 110 20 T 215 17 T 315 21 T 410 20 L 1440 20"
                fill="none"
                stroke="url(#ajHorizonBeamGrad)"
                strokeWidth="1.35"
                strokeLinecap="round"
                opacity="0.98"
              />
            </svg>
          </motion.div>

          {/* BOTTOM HALF: PURE BLACK STILL WATER + REFLECTION + METRICS */}
          <div className="relative w-full h-[45%] bg-[#000000] flex flex-col justify-between items-center pb-10 sm:pb-14 overflow-hidden">
            {/* Crisp Mirrored Reflection flush against the horizon beam */}
            <div className="w-full overflow-hidden flex justify-center h-16 sm:h-24 lg:h-28 px-4 pointer-events-none">
              <motion.div
                style={{
                  opacity: reflectionOpacity,
                  maskImage:
                    'linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.18) 52%, transparent 90%)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.18) 52%, transparent 90%)',
                }}
                className="select-none"
              >
                <div
                  className="flex items-baseline justify-center blur-[0.5px]"
                  style={{
                    transform: 'scaleY(-0.78)',
                  }}
                >
                  <img
                    src="/logo.png?v=3"
                    alt=""
                    className="h-[1.36em] w-auto object-contain text-[clamp(2.5rem,10vw,9rem)] mr-0.5 sm:mr-1.5 opacity-75 translate-y-[0.41em]"
                  />
                  <span className="block font-display font-semibold tracking-[-0.015em] leading-none text-[clamp(2.5rem,10vw,9rem)] bg-gradient-to-b from-[#FFF7E4] via-[#F3CF82] to-[#644114] bg-clip-text text-transparent">
                    Desıgners
                  </span>
                </div>
              </motion.div>
            </div>

            {/* 3 Factual Value Pillars */}
            <motion.div
              style={{
                opacity: metricsOpacity,
                y: metricsY,
              }}
              className="relative z-10 max-w-4xl w-full mx-auto px-4 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-6 text-center"
            >
              <div className="px-2">
                <div className="text-xs sm:text-sm font-display font-bold tracking-wide text-[#F5D791]">
                  AI Video &amp; Product Visuals
                </div>
              </div>
              <div className="sm:border-x sm:border-white/[0.1] px-2">
                <div className="text-xs sm:text-sm font-display font-bold tracking-wide text-[#F5D791]">
                  Brand &amp; Social Content
                </div>
              </div>
              <div className="px-2">
                <div className="text-xs sm:text-sm font-display font-bold tracking-wide text-[#F5D791]">
                  Built for Growing Brands
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* =============================================================== */}
        {/* STAGE 4: CRISP VECTOR 3D SPHERE PORTAL ZOOM (ZERO BLUR)         */}
        {/* =============================================================== */}
        <motion.svg
          style={{ opacity: dotSvgOpacity }}
          viewBox={`0 0 ${dotMetrics.vw} ${dotMetrics.vh}`}
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full z-40 pointer-events-none"
          aria-hidden="true"
        >
          <defs>
            <radialGradient
              id="ajDot3DSphere"
              cx="38%"
              cy="32%"
              r="68%"
              fx="34%"
              fy="28%"
            >
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="18%" stopColor="#FFF9EB" />
              <stop offset="46%" stopColor="#F5D791" />
              <stop offset="76%" stopColor="#DDA74F" />
              <stop offset="93%" stopColor="#9E6F24" />
              <stop offset="100%" stopColor="#5C3B0C" />
            </radialGradient>
            <clipPath id="ajDotSphereClip">
              <motion.circle cx={dotSvgCx} cy={dotSvgCy} r={dotSvgR} />
            </clipPath>
          </defs>

          {/* Main 3D Lit Golden Sphere */}
          <motion.circle
            cx={dotSvgCx}
            cy={dotSvgCy}
            r={dotSvgR}
            fill="url(#ajDot3DSphere)"
          />

          {/* 3D Depth Tunnel Rings inside the Sphere */}
          <g clipPath="url(#ajDotSphereClip)">
            <motion.circle
              cx={dotSvgCx}
              cy={dotSvgCy}
              r={dotRing1R}
              fill="none"
              stroke="#FFF9EB"
              strokeWidth="1.5"
              style={{ opacity: dotRingsOpacity }}
            />
            <motion.circle
              cx={dotSvgCx}
              cy={dotSvgCy}
              r={dotRing2R}
              fill="none"
              stroke="#FDFBF7"
              strokeWidth="1.25"
              style={{ opacity: dotRingsOpacity }}
            />
          </g>

          {/* Smooth Core Brightening to #FDFBF7 for Seamless Exit */}
          <motion.circle
            cx={dotSvgCx}
            cy={dotSvgCy}
            r={dotSvgR}
            fill="#FDFBF7"
            style={{ opacity: dotBrightOpacity }}
          />
        </motion.svg>

      </div>
    </section>
  );
}
