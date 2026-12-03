import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from 'framer-motion';
import { ArrowRight, ArrowUpRight, Calendar } from 'lucide-react';

/**
 * Generates a high-resolution edge-to-edge SVG wave path:
 * - Left segment (0 -> 700): clean horizontal baseline at y = 120
 * - Right segment (700 -> 1440): smooth rounded sine-wave squiggle
 */
function buildWavePath(amplitude, phase, phaseOffset = 0, ampScale = 1) {
  const width = 1440;
  const baselineY = 120;
  const waveStart = 690;
  const step = 6;
  const points = [`M 0 ${baselineY} L ${waveStart} ${baselineY}`];

  for (let x = waveStart + step; x <= width; x += step) {
    const t = (x - waveStart) / (width - waveStart); // 0 -> 1
    const envelope = Math.pow(Math.sin(t * Math.PI), 0.85);
    const freq = 4.25 * Math.PI * 2;
    const y =
      baselineY +
      Math.sin(t * freq + phase + phaseOffset) * amplitude * ampScale * envelope;
    points.push(`L ${x} ${y.toFixed(2)}`);
  }

  return points.join(' ');
}

const HORIZON_PARTICLES = [
  { left: '14%', bottom: '8%', size: 3, delay: 0, dur: 4.5 },
  { left: '26%', bottom: '18%', size: 2, delay: 1.1, dur: 5.2 },
  { left: '39%', bottom: '6%', size: 4, delay: 0.5, dur: 4.8 },
  { left: '53%', bottom: '14%', size: 2.5, delay: 1.8, dur: 5.6 },
  { left: '67%', bottom: '9%', size: 3.5, delay: 0.7, dur: 4.3 },
  { left: '79%', bottom: '16%', size: 2, delay: 2.1, dur: 5.0 },
  { left: '88%', bottom: '11%', size: 3, delay: 1.4, dur: 4.7 },
];

// Each letter collects from a distinct 3D direction to assemble "AJDesigners"
const WORDMARK_LETTERS = [
  { char: 'A', isPrefix: true, sx: -220, sy: -180, sr: -26, ss: 0.6, delay: 0.0 },
  { char: 'J', isPrefix: true, sx: -140, sy: 170, sr: 22, ss: 0.65, delay: 0.015 },
  { char: 'D', isPrefix: false, sx: -60, sy: -210, sr: -14, ss: 0.7, delay: 0.025 },
  { char: 'e', isPrefix: false, sx: -110, sy: 150, sr: 18, ss: 0.6, delay: 0.035 },
  { char: 's', isPrefix: false, sx: 20, sy: -190, sr: -20, ss: 0.65, delay: 0.045 },
  { char: 'i', isPrefix: false, sx: 0, sy: 200, sr: 12, ss: 0.6, delay: 0.055 },
  { char: 'g', isPrefix: false, sx: 85, sy: -200, sr: 24, ss: 0.7, delay: 0.065 },
  { char: 'n', isPrefix: false, sx: 140, sy: 165, sr: -18, ss: 0.65, delay: 0.075 },
  { char: 'e', isPrefix: false, sx: 190, sy: -175, sr: 20, ss: 0.6, delay: 0.085 },
  { char: 'r', isPrefix: false, sx: 230, sy: 145, sr: -24, ss: 0.65, delay: 0.095 },
  { char: 's', isPrefix: false, sx: 270, sy: -150, sr: 26, ss: 0.6, delay: 0.105 },
];

function AnimatedWordmarkLetter({ letter, smoothProgress }) {
  const start = 0.41 + letter.delay;
  const end = 0.56 + letter.delay;

  const x = useTransform(smoothProgress, [start, end], [letter.sx, 0]);
  const y = useTransform(smoothProgress, [start, end], [letter.sy, 0]);
  const rotate = useTransform(smoothProgress, [start, end], [letter.sr, 0]);
  const scale = useTransform(smoothProgress, [start, end], [letter.ss, 1]);
  const opacity = useTransform(
    smoothProgress,
    [start, start + 0.06, 0.76, 0.84],
    [0, 1, 1, 0]
  );

  return (
    <motion.span
      style={{ x, y, rotate, scale, opacity }}
      className="relative inline-block will-change-transform"
    >
      {/* Sleek Sculpted 3D Depth Layers */}
      {[3, 2, 1].map((layer) => (
        <span
          key={layer}
          aria-hidden="true"
          className="absolute inset-0 font-display font-extrabold tracking-[-0.04em] leading-none text-[clamp(2.9rem,10.5vw,9.2rem)] pointer-events-none"
          style={{
            color: layer === 3 ? '#1F1304' : layer === 2 ? '#452B09' : '#734B16',
            transform: `translate3d(0px, ${layer * 1.35}px, -${layer * 4}px)`,
          }}
        >
          {letter.char}
        </span>
      ))}

      {/* Front Aesthetic Champagne-Gold Face with Specular Rim */}
      <span
        className="relative block font-display font-extrabold tracking-[-0.04em] leading-none text-[clamp(2.9rem,10.5vw,9.2rem)] bg-clip-text text-transparent"
        style={{
          backgroundImage: letter.isPrefix
            ? 'linear-gradient(180deg, #FFFFFF 0%, #FFF4DA 30%, #F5D791 68%, #C69341 100%)'
            : 'linear-gradient(180deg, #FFF9EB 0%, #F5D791 38%, #DDA74F 72%, #9E6F24 100%)',
          WebkitTextStroke: letter.isPrefix
            ? '1px rgba(255, 250, 235, 0.42)'
            : '0.75px rgba(255, 241, 210, 0.28)',
          filter: 'drop-shadow(0 12px 24px rgba(0,0,0,0.85))',
        }}
      >
        {letter.char}
      </span>
    </motion.span>
  );
}

export default function ScrollHeroSequence({
  onScrollToCalendar,
  onScrollToServices,
}) {
  const trackRef = useRef(null);

  // =========================================================================
  // SCROLL CHOREOGRAPHY (100% scrubbed to scroll position)
  // =========================================================================
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 185,
    damping: 28,
    restDelta: 0.0005,
  });

  // Stage 1 (0% -> 20%): Hero content fade & lift
  const heroOpacity = useTransform(smoothProgress, [0, 0.16, 0.24], [1, 1, 0]);
  const heroY = useTransform(smoothProgress, [0, 0.24], [0, -56]);
  const heroPointerEvents = useTransform(smoothProgress, (v) =>
    v < 0.23 ? 'auto' : 'none'
  );

  // Stage 2 (20% -> 40%): Wave flattens & dark obsidian wipe expands vertically
  const waveScaleFactor = useTransform(smoothProgress, [0.16, 0.29], [1, 0]);
  const waveBarOpacity = useTransform(
    smoothProgress,
    [0.2, 0.27, 0.39, 0.43],
    [0, 1, 1, 0]
  );
  const darkWipeScaleY = useTransform(smoothProgress, [0.22, 0.4], [0, 1]);
  const darkStageOpacity = useTransform(smoothProgress, [0.35, 0.42], [0, 1]);

  // Stage 3 (40% -> 75%): Horizon beam, 3D wordmark assembly, framing copy & metrics
  const horizonScaleX = useTransform(smoothProgress, [0.38, 0.5], [0.04, 1]);
  const horizonOpacity = useTransform(
    smoothProgress,
    [0.38, 0.46, 0.76, 0.84],
    [0, 1, 1, 0]
  );
  const reflectionOpacity = useTransform(
    smoothProgress,
    [0.54, 0.68, 0.76, 0.84],
    [0, 0.36, 0.36, 0]
  );
  const framingOpacity = useTransform(
    smoothProgress,
    [0.48, 0.6, 0.75, 0.82],
    [0, 1, 1, 0]
  );
  const metricsY = useTransform(smoothProgress, [0.52, 0.66], [28, 0]);
  const metricsOpacity = useTransform(
    smoothProgress,
    [0.52, 0.64, 0.75, 0.82],
    [0, 1, 1, 0]
  );

  // Stage 4 (75% -> 100%): Camera zoom & Circular Sphere Portal -> seamless exit into dark marquee
  const stage3ZoomScale = useTransform(smoothProgress, [0.74, 0.94], [1, 1.55]);
  const portalScale = useTransform(smoothProgress, [0.75, 0.95], [0, 48]);
  const portalOpacity = useTransform(
    smoothProgress,
    [0.74, 0.78, 0.96, 1.0],
    [0, 1, 1, 0]
  );
  const portalOverlayOpacity = useTransform(
    smoothProgress,
    [0.9, 0.95, 1.0],
    [0, 0.95, 0]
  );

  // =========================================================================
  // INTERACTIVE "CLICK AND HOLD" + MAGNETIC BADGE + STAGE 3 PARALLAX
  // =========================================================================
  const [isHolding, setIsHolding] = useState(false);
  const [holdProgress, setHoldProgress] = useState(0);
  const [wavePaths, setWavePaths] = useState(() => ({
    primary: buildWavePath(48, 0, 0, 1),
    secondary: buildWavePath(48, 0, 1.1, 0.58),
  }));
  const [magnet, setMagnet] = useState({ x: 0, y: 0 });
  const [tilt, setTilt] = useState({ rx: 8, ry: 0 });

  const phaseRef = useRef(0);
  const ampRef = useRef(48);
  const holdRef = useRef(0);
  const scrollWaveFactorRef = useRef(1);
  const isHoldingRef = useRef(false);

  useEffect(() => {
    isHoldingRef.current = isHolding;
  }, [isHolding]);

  useEffect(() => {
    return waveScaleFactor.on('change', (latest) => {
      scrollWaveFactorRef.current = latest;
    });
  }, [waveScaleFactor]);

  useEffect(() => {
    let frameId;
    let lastTime = performance.now();

    const animate = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const targetHold = isHoldingRef.current ? 1 : 0;
      const holdRate = isHoldingRef.current ? 1.2 : 2.6;
      holdRef.current +=
        (targetHold - holdRef.current) * Math.min(1, dt * holdRate * 3.5);
      if (Math.abs(holdRef.current - targetHold) < 0.002) {
        holdRef.current = targetHold;
      }

      setHoldProgress((prev) =>
        Math.abs(prev - holdRef.current) > 0.01 ? holdRef.current : prev
      );

      const speed = 1.7 + holdRef.current * 7.0;
      phaseRef.current += dt * speed;

      const targetAmp = (48 + holdRef.current * 46) * scrollWaveFactorRef.current;
      ampRef.current += (targetAmp - ampRef.current) * Math.min(1, dt * 10);

      setWavePaths({
        primary: buildWavePath(ampRef.current, phaseRef.current, 0, 1),
        secondary: buildWavePath(ampRef.current, phaseRef.current, 1.25, 0.55),
      });

      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, []);

  const handleHoldStart = useCallback(() => setIsHolding(true), []);
  const handleHoldEnd = useCallback(() => setIsHolding(false), []);

  const handleBadgeMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    setMagnet({ x: dx, y: dy });
  };

  const handleBadgeMouseLeave = () => {
    setMagnet({ x: 0, y: 0 });
    setIsHolding(false);
  };

  const handleStageMouseMove = (e) => {
    const nx = (e.clientX / window.innerWidth - 0.5) * 2; // -1 -> 1
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
    setTilt({
      rx: 8 - ny * 4,
      ry: nx * 5,
    });
  };

  // Circular progress ring math
  const ringRadius = 26;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - holdProgress);

  return (
    <section
      ref={trackRef}
      onMouseMove={handleStageMouseMove}
      aria-label="AJDesigners Hero Experience"
      className="relative w-full h-[380vh] bg-[#FDFBF7]"
    >
      {/* PINNED STICKY VIEWPORT */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* =============================================================== */}
        {/* STAGE 1: LIGHT LUXURY SURFACE & INTERACTIVE GRADIENT WAVE       */}
        {/* =============================================================== */}
        <div className="absolute inset-0 bg-[#FDFBF7] text-[#070709] flex flex-col justify-between">
          {/* Dark top scrim behind fixed transparent Navbar so logo stays crisp */}
          <div className="absolute top-0 inset-x-0 h-[76px] bg-[#070709]/95 border-b border-gold-500/20 pointer-events-none z-20" />

          {/* Architectural Fine Dot Grid */}
          <div
            className="absolute inset-0 pointer-events-none opacity-45"
            style={{
              backgroundImage:
                'radial-gradient(rgba(198, 147, 65, 0.22) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />

          {/* Warm Champagne Ambient Glows */}
          <div className="absolute top-1/4 right-1/4 w-[660px] h-[440px] bg-[#F5D791]/30 rounded-full blur-[140px] pointer-events-none" />
          <div className="absolute bottom-1/4 left-1/6 w-[500px] h-[380px] bg-[#DDA74F]/15 rounded-full blur-[130px] pointer-events-none" />

          <motion.div
            style={{
              opacity: heroOpacity,
              y: heroY,
              pointerEvents: heroPointerEvents,
            }}
            className="relative z-10 flex flex-col justify-between h-full pt-24 sm:pt-28 pb-8 sm:pb-12"
          >
            {/* TOP-LEFT BOLD DISPLAY HEADLINE */}
            <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl space-y-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#070709]/5 border border-[#C69341]/35 text-[#9E6F24] text-[11px] font-bold uppercase tracking-wider shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-[#C69341] animate-pulse" />
                  <span>END-TO-END DIGITAL & CREATIVE GROWTH</span>
                </div>

                <h1 className="text-[clamp(2.65rem,5.6vw,4.9rem)] font-display font-extrabold tracking-tight text-[#070709] leading-[1.02]">
                  Stop the Scroll. <br />
                  <span className="bg-gradient-to-r from-[#9E6F24] via-[#C69341] to-[#DDA74F] bg-clip-text text-transparent">
                    Scale Your Brand.
                  </span>
                </h1>
              </div>
            </div>

            {/* MIDDLE: FULL-WIDTH DUAL-HARMONIC GRADIENT WAVE + MAGNETIC BADGE */}
            <div className="relative w-full my-auto flex items-center">
              <svg
                viewBox="0 0 1440 240"
                preserveAspectRatio="none"
                className="w-full h-[150px] sm:h-[200px] lg:h-[230px] overflow-visible"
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
                    <stop offset="88%" stopColor="#F5D791" />
                    <stop offset="100%" stopColor="#C69341" />
                  </linearGradient>
                  <filter id="ajWaveGlow" x="-10%" y="-40%" width="120%" height="180%">
                    <feGaussianBlur stdDeviation="6" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Secondary Trailing Harmonic Echo */}
                <path
                  d={wavePaths.secondary}
                  fill="none"
                  stroke="url(#ajWaveGradient)"
                  strokeWidth={2}
                  strokeLinecap="round"
                  opacity={0.35}
                />

                {/* Soft Ambient Glow Stroke */}
                <path
                  d={wavePaths.primary}
                  fill="none"
                  stroke="url(#ajWaveGradient)"
                  strokeWidth={isHolding ? 12 : 7}
                  strokeLinecap="round"
                  opacity={0.3}
                  filter="url(#ajWaveGlow)"
                />

                {/* Crisp Primary Gradient Wave */}
                <path
                  d={wavePaths.primary}
                  fill="none"
                  stroke="url(#ajWaveGradient)"
                  strokeWidth={isHolding ? 5.5 : 3.75}
                  strokeLinecap="round"
                />
              </svg>

              {/* Magnetic Interactive "Click and hold" Pill Button */}
              <div className="absolute left-1/2 sm:left-[54%] top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                <div
                  style={{
                    transform: `translate(${magnet.x}px, ${magnet.y}px)`,
                    transition: 'transform 0.22s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  <button
                    type="button"
                    onPointerDown={handleHoldStart}
                    onPointerUp={handleHoldEnd}
                    onPointerCancel={handleHoldEnd}
                    onMouseMove={handleBadgeMouseMove}
                    onMouseLeave={handleBadgeMouseLeave}
                    className={`group relative inline-flex items-center gap-3 px-4 py-2.5 rounded-full select-none touch-none transition-all duration-300 ${
                      isHolding
                        ? 'scale-95 bg-[#070709] text-[#FFF1D2] shadow-[0_0_40px_rgba(198,147,65,0.65)]'
                        : 'bg-[#070709] text-white hover:scale-105 shadow-[0_14px_34px_rgba(7,7,9,0.24)]'
                    } border border-[#C69341]/55`}
                  >
                    {/* Kinetic Ripple Ring while Holding */}
                    {isHolding && (
                      <span className="absolute inset-0 rounded-full border border-[#F5D791]/70 animate-ping pointer-events-none" />
                    )}

                    {/* Circular Progress Ring */}
                    <span className="relative w-7 h-7 flex items-center justify-center shrink-0">
                      <svg className="w-7 h-7 -rotate-90" viewBox="0 0 60 60">
                        <circle
                          cx="30"
                          cy="30"
                          r={ringRadius}
                          fill="none"
                          stroke="rgba(255,255,255,0.18)"
                          strokeWidth="4"
                        />
                        <circle
                          cx="30"
                          cy="30"
                          r={ringRadius}
                          fill="none"
                          stroke="#F5D791"
                          strokeWidth="4"
                          strokeLinecap="round"
                          strokeDasharray={ringCircumference}
                          strokeDashoffset={ringOffset}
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
                    <span className="text-xs font-semibold tracking-wide pr-1">
                      {holdProgress > 0.9 ? 'Signal Supercharged' : 'Click and hold'}
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* HERO FOOTER: SUBTITLE (BOTTOM-LEFT) + CTAs (BOTTOM-RIGHT) */}
            <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                {/* Bottom-Left Supporting Subtitle */}
                <p className="text-sm sm:text-base text-[#334155] max-w-[500px] leading-relaxed font-medium">
                  We engineer high-converting AI creative production, full-funnel social media management, and performance campaigns that turn passive scrollers into high-ticket clients worldwide.
                </p>

                {/* Bottom-Right Primary & Secondary CTA Buttons */}
                <div className="flex flex-row items-center gap-3 whitespace-nowrap overflow-x-auto sm:overflow-visible pb-1 sm:pb-0 scrollbar-none shrink-0">
                  <a
                    href="#booking-calendar"
                    onClick={onScrollToCalendar}
                    data-cursor-text="BOOK CALL"
                    className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 rounded-full text-xs sm:text-sm font-extrabold text-black bg-gradient-to-r from-[#FFF1D2] via-[#F5D791] to-[#C69341] hover:shadow-glow-gold hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 border border-[#C69341]/40 shrink-0 shadow-lg"
                  >
                    <Calendar className="w-4 h-4 shrink-0" />
                    <span>Book a Free Strategy Call</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </a>

                  <a
                    href="#services-section"
                    onClick={onScrollToServices}
                    data-cursor-text="SERVICES"
                    className="inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-3.5 rounded-full text-xs sm:text-sm font-semibold text-white bg-[#070709] hover:bg-[#181820] border border-[#070709] hover:border-[#C69341]/60 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shrink-0 shadow-md"
                  >
                    <span>Explore Services</span>
                    <ArrowUpRight className="w-4 h-4 text-[#F5D791] shrink-0" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* =============================================================== */}
        {/* STAGE 2: SCROLL-SCRUBBED WAVE WIPE INTO OBSIDIAN CONTRAST STAGE */}
        {/* =============================================================== */}
        <motion.div
          style={{
            scaleY: darkWipeScaleY,
          }}
          className="absolute inset-0 bg-[#070709] origin-center z-20 pointer-events-none flex flex-col justify-between"
        >
          {/* Leading Luminous Gold Energy Edges during Vertical Wipe */}
          <motion.div
            style={{ opacity: waveBarOpacity }}
            className="w-full h-1.5 bg-gradient-to-r from-[#9E6F24] via-[#FFF1D2] to-[#C69341] shadow-[0_0_30px_rgba(245,215,145,0.9)]"
          />
          <motion.div
            style={{ opacity: waveBarOpacity }}
            className="w-full h-1.5 bg-gradient-to-r from-[#C69341] via-[#FFF1D2] to-[#9E6F24] shadow-[0_0_30px_rgba(245,215,145,0.9)]"
          />
        </motion.div>

        {/* =============================================================== */}
        {/* STAGE 3: GLOWING HORIZON & 3D EXTRUDED BRAND WORDMARK RISE      */}
        {/* =============================================================== */}
        <motion.div
          style={{
            opacity: darkStageOpacity,
            scale: stage3ZoomScale,
          }}
          className="absolute inset-0 bg-[#070709] z-30 pointer-events-none flex flex-col justify-between px-4 sm:px-8 lg:px-12 py-24 sm:py-28"
        >
          {/* Volumetric Horizon Gold Atmosphere */}
          <div className="absolute top-[52%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[880px] h-[380px] bg-[#C69341]/18 rounded-full blur-[160px]" />

          {/* Floating Gold Dust Particles above Horizon */}
          <div className="absolute inset-x-0 top-[25%] h-[32%] pointer-events-none overflow-hidden">
            {HORIZON_PARTICLES.map((p, idx) => (
              <motion.span
                key={idx}
                animate={{
                  y: [0, -24, 0],
                  opacity: [0.2, 0.75, 0.2],
                }}
                transition={{
                  duration: p.dur,
                  repeat: Infinity,
                  delay: p.delay,
                  ease: 'easeInOut',
                }}
                style={{
                  left: p.left,
                  bottom: p.bottom,
                  width: p.size,
                  height: p.size,
                }}
                className="absolute rounded-full bg-[#F5D791] shadow-[0_0_10px_rgba(245,215,145,0.8)]"
              />
            ))}
          </div>

          {/* Corner Framing Copy (Top-Left & Top-Right) */}
          <motion.div
            style={{ opacity: framingOpacity }}
            className="max-w-7xl w-full mx-auto flex items-center justify-between text-[10px] sm:text-xs font-mono uppercase tracking-[0.22em] text-gray-400"
          >
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#DDA74F]" />
              Creative Minds. Digital Growth.
            </span>
            <span className="text-[#EAD08C]">Global Creative Studio</span>
          </motion.div>

          {/* CENTERPIECE: MULTI-DIRECTIONAL 3D LETTER ASSEMBLY */}
          <div className="relative w-full max-w-7xl mx-auto flex flex-col items-center justify-center my-auto">
            {/* Wordmark Container (unclipped so letters fly in from all directions) */}
            <div className="w-full flex justify-center pb-2 sm:pb-3">
              <div
                className="relative flex items-baseline justify-center select-none"
                style={{
                  transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  transformStyle: 'preserve-3d',
                  transition: 'transform 0.25s ease-out',
                }}
              >
                {WORDMARK_LETTERS.map((letter, idx) => (
                  <AnimatedWordmarkLetter
                    key={idx}
                    letter={letter}
                    smoothProgress={smoothProgress}
                  />
                ))}
              </div>
            </div>

            {/* RAZOR-SHARP HORIZON LIGHT BEAM + VOLUMETRIC BLOOM */}
            <motion.div
              style={{
                scaleX: horizonScaleX,
                opacity: horizonOpacity,
              }}
              className="relative w-full h-[2px] origin-center"
            >
              {/* Core Razor Beam */}
              <div
                className="w-full h-[2px]"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, #9E6F24 12%, #DDA74F 30%, #FFF1D2 50%, #DDA74F 70%, #9E6F24 88%, transparent 100%)',
                  boxShadow:
                    '0 0 22px 3px rgba(255, 241, 210, 0.85), 0 0 60px 10px rgba(198, 147, 65, 0.5)',
                }}
              />
              {/* Soft Blurred Volumetric Glow Layer */}
              <div
                className="absolute -top-4 inset-x-10 h-8 blur-xl opacity-80"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, #C69341 25%, #FFF1D2 50%, #C69341 75%, transparent 100%)',
                }}
              />
            </motion.div>

            {/* MIRRORED REFLECTION BENEATH HORIZON LINE */}
            <div className="w-full overflow-hidden flex justify-center h-14 sm:h-20 lg:h-24 pointer-events-none">
              <motion.div
                style={{
                  opacity: reflectionOpacity,
                  maskImage:
                    'linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, transparent 90%)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, transparent 90%)',
                }}
                className="select-none"
              >
                <span
                  className="block font-display font-extrabold tracking-[-0.04em] leading-none text-[clamp(2.9rem,10.5vw,9.2rem)] bg-gradient-to-b from-[#FFF1D2] via-[#F5D791] to-[#9E6F24] bg-clip-text text-transparent blur-[2.5px]"
                  style={{
                    transform: 'scaleY(-0.68) translateY(18%)',
                  }}
                >
                  AJDesigners
                </span>
              </motion.div>
            </div>
          </div>

          {/* 3 CLEAN METRIC COLUMNS BELOW HORIZON LINE */}
          <motion.div
            style={{
              opacity: metricsOpacity,
              y: metricsY,
            }}
            className="max-w-3xl w-full mx-auto grid grid-cols-3 gap-4 sm:gap-8 text-center pt-2"
          >
            <div>
              <div className="text-2xl sm:text-4xl font-display font-extrabold text-[#F5D791] tabular-nums">
                180+
              </div>
              <div className="text-[11px] sm:text-xs text-gray-400 font-medium mt-1">
                Clients Unblocked
              </div>
            </div>
            <div className="border-x border-white/[0.1] px-2">
              <div className="text-2xl sm:text-4xl font-display font-extrabold text-[#F5D791] tabular-nums">
                48hr
              </div>
              <div className="text-[11px] sm:text-xs text-gray-400 font-medium mt-1">
                Average Turnaround
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-4xl font-display font-extrabold text-[#F5D791] tabular-nums">
                2x
              </div>
              <div className="text-[11px] sm:text-xs text-gray-400 font-medium mt-1">
                Growth Rate
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* =============================================================== */}
        {/* STAGE 4: CIRCULAR 3D SPHERE PORTAL TRANSITION                   */}
        {/* =============================================================== */}
        <motion.div
          style={{
            opacity: portalOpacity,
            scale: portalScale,
          }}
          className="absolute left-[50%] top-[46%] -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full z-40 pointer-events-none origin-center"
        >
          <div
            className="w-full h-full rounded-full"
            style={{
              background:
                'radial-gradient(circle at 38% 35%, #FFFFFF 0%, #FDFBF7 52%, #F5D791 85%, #DDA74F 100%)',
              boxShadow:
                '0 0 45px 12px rgba(255, 241, 210, 0.8), 0 0 95px 30px rgba(221, 167, 79, 0.4)',
            }}
          />
        </motion.div>

        {/* Clean Portal Dissolve into Next Dark Section */}
        <motion.div
          style={{ opacity: portalOverlayOpacity }}
          className="absolute inset-0 bg-[#FDFBF7] z-50 pointer-events-none"
        />
      </div>
    </section>
  );
}
