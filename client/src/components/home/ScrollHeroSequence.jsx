import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from 'framer-motion';
import { ArrowRight, ArrowUpRight, Calendar } from 'lucide-react';

/**
 * Generates an edge-to-edge SVG wave path:
 * - Left segment (0 -> 740): clean horizontal baseline at y = 120
 * - Right segment (740 -> 1440): smooth rounded sine-wave squiggle
 * Both amplitude and phase are driven dynamically by scroll + "Click and hold" interaction.
 */
function buildWavePath(amplitude, phase) {
  const width = 1440;
  const baselineY = 120;
  const waveStart = 720;
  const step = 12;
  const points = [`M 0 ${baselineY} L ${waveStart} ${baselineY}`];

  for (let x = waveStart + step; x <= width; x += step) {
    const t = (x - waveStart) / (width - waveStart); // 0 -> 1
    // Smooth envelope so the squiggle enters and exits gracefully
    const envelope = Math.sin(t * Math.PI);
    const freq = 4.5 * Math.PI * 2;
    const y = baselineY + Math.sin(t * freq + phase) * amplitude * envelope;
    points.push(`L ${x} ${y.toFixed(2)}`);
  }

  return points.join(' ');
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
    stiffness: 180,
    damping: 28,
    restDelta: 0.0005,
  });

  // Stage 1 (0% -> 20%): Hero content fade & subtle lift
  const heroOpacity = useTransform(smoothProgress, [0, 0.16, 0.24], [1, 1, 0]);
  const heroY = useTransform(smoothProgress, [0, 0.24], [0, -48]);
  const heroPointerEvents = useTransform(smoothProgress, (v) =>
    v < 0.23 ? 'auto' : 'none'
  );

  // Stage 2 (20% -> 40%): Wave flattens & dark contrast wipe expands vertically
  const waveScaleFactor = useTransform(smoothProgress, [0.16, 0.3], [1, 0]);
  const waveBarOpacity = useTransform(
    smoothProgress,
    [0.2, 0.28, 0.4, 0.44],
    [0, 1, 1, 0]
  );
  const darkWipeScaleY = useTransform(smoothProgress, [0.22, 0.4], [0, 1]);
  const darkStageOpacity = useTransform(smoothProgress, [0.36, 0.42], [0, 1]);

  // Stage 3 (40% -> 75%): Horizon glow, 3D wordmark rise, framing copy & metrics
  const horizonScaleX = useTransform(smoothProgress, [0.38, 0.5], [0.05, 1]);
  const horizonOpacity = useTransform(
    smoothProgress,
    [0.38, 0.46, 0.76, 0.84],
    [0, 1, 1, 0]
  );
  const wordmarkY = useTransform(smoothProgress, [0.43, 0.65], ['115%', '0%']);
  const wordmarkOpacity = useTransform(
    smoothProgress,
    [0.43, 0.52, 0.76, 0.84],
    [0, 1, 1, 0]
  );
  const reflectionOpacity = useTransform(
    smoothProgress,
    [0.48, 0.65, 0.76, 0.84],
    [0, 0.38, 0.38, 0]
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

  // Stage 4 (75% -> 100%): Camera zoom & Circular Light Sphere Portal
  const stage3ZoomScale = useTransform(smoothProgress, [0.74, 0.94], [1, 1.38]);
  const portalScale = useTransform(smoothProgress, [0.75, 0.96], [0, 42]);
  const portalOpacity = useTransform(smoothProgress, [0.74, 0.78], [0, 1]);
  const portalFlashOpacity = useTransform(
    smoothProgress,
    [0.92, 0.99],
    [0, 1]
  );

  // =========================================================================
  // INTERACTIVE "CLICK AND HOLD" WAVE ANIMATION
  // =========================================================================
  const [isHolding, setIsHolding] = useState(false);
  const [holdProgress, setHoldProgress] = useState(0); // 0 -> 1
  const [wavePath, setWavePath] = useState(() => buildWavePath(46, 0));

  const phaseRef = useRef(0);
  const ampRef = useRef(46);
  const holdRef = useRef(0);
  const scrollWaveFactorRef = useRef(1);
  const isHoldingRef = useRef(false);

  useEffect(() => {
    isHoldingRef.current = isHolding;
  }, [isHolding]);

  // Keep latest scrollWaveFactor in a ref for the rAF loop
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

      // Update hold progress (fills in ~1.1s, springs back smoothly on release)
      const targetHold = isHoldingRef.current ? 1 : 0;
      const holdRate = isHoldingRef.current ? 1.15 : 2.6;
      holdRef.current += (targetHold - holdRef.current) * Math.min(1, dt * holdRate * 3.5);
      if (Math.abs(holdRef.current - targetHold) < 0.002) {
        holdRef.current = targetHold;
      }

      // Only trigger React state update when holdProgress changes noticeably
      setHoldProgress((prev) =>
        Math.abs(prev - holdRef.current) > 0.01 ? holdRef.current : prev
      );

      // Wave speed and amplitude respond to "Click and hold"
      const speed = 1.6 + holdRef.current * 6.5;
      phaseRef.current += dt * speed;

      const targetAmp = (46 + holdRef.current * 44) * scrollWaveFactorRef.current;
      ampRef.current += (targetAmp - ampRef.current) * Math.min(1, dt * 10);

      setWavePath(buildWavePath(ampRef.current, phaseRef.current));
      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, []);

  const handleHoldStart = useCallback(() => setIsHolding(true), []);
  const handleHoldEnd = useCallback(() => setIsHolding(false), []);

  // Circular progress ring math
  const ringRadius = 26;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - holdProgress);

  return (
    <section
      ref={trackRef}
      aria-label="AJDesigners Hero Experience"
      className="relative w-full h-[380vh] bg-[#FDFBF7]"
    >
      {/* PINNED STICKY VIEWPORT */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* =============================================================== */}
        {/* STAGE 1: LIGHT LUXURY SURFACE & INTERACTIVE WAVE HERO           */}
        {/* =============================================================== */}
        <div className="absolute inset-0 bg-[#FDFBF7] text-[#070709] flex flex-col justify-between">
          {/* Dark top scrim behind fixed transparent Navbar so logo stays crisp */}
          <div className="absolute top-0 inset-x-0 h-[76px] bg-[#070709]/95 border-b border-gold-500/20 pointer-events-none z-20" />

          {/* Subtle Warm Champagne Ambient Glows */}
          <div className="absolute top-1/4 right-1/4 w-[620px] h-[420px] bg-[#F5D791]/25 rounded-full blur-[140px] pointer-events-none" />
          <div className="absolute bottom-1/4 left-1/6 w-[480px] h-[360px] bg-[#DDA74F]/15 rounded-full blur-[130px] pointer-events-none" />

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
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#070709]/5 border border-[#C69341]/30 text-[#9E6F24] text-[11px] font-bold uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-[#C69341] animate-pulse" />
                  <span>END-TO-END DIGITAL & CREATIVE GROWTH</span>
                </div>

                <h1 className="text-[clamp(2.6rem,5.4vw,4.75rem)] font-display font-extrabold tracking-tight text-[#070709] leading-[1.03]">
                  Stop the Scroll. <br />
                  <span className="bg-gradient-to-r from-[#9E6F24] via-[#C69341] to-[#DDA74F] bg-clip-text text-transparent">
                    Scale Your Brand.
                  </span>
                </h1>
              </div>
            </div>

            {/* MIDDLE: FULL-WIDTH INTERACTIVE GRADIENT WAVE + "CLICK AND HOLD" BADGE */}
            <div className="relative w-full my-auto flex items-center">
              <svg
                viewBox="0 0 1440 240"
                preserveAspectRatio="none"
                className="w-full h-[140px] sm:h-[190px] lg:h-[220px] overflow-visible"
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
                    <feGaussianBlur stdDeviation="5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Soft Ambient Glow Stroke */}
                <path
                  d={wavePath}
                  fill="none"
                  stroke="url(#ajWaveGradient)"
                  strokeWidth={isHolding ? 10 : 6}
                  strokeLinecap="round"
                  opacity={0.28}
                  filter="url(#ajWaveGlow)"
                />
                {/* Crisp Primary Gradient Wave */}
                <path
                  d={wavePath}
                  fill="none"
                  stroke="url(#ajWaveGradient)"
                  strokeWidth={isHolding ? 5 : 3.5}
                  strokeLinecap="round"
                />
              </svg>

              {/* Interactive "Click and hold" Pill Button */}
              <div className="absolute left-1/2 sm:left-[56%] top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                <button
                  type="button"
                  onPointerDown={handleHoldStart}
                  onPointerUp={handleHoldEnd}
                  onPointerLeave={handleHoldEnd}
                  onPointerCancel={handleHoldEnd}
                  className={`group relative inline-flex items-center gap-3 px-4 py-2.5 rounded-full select-none touch-none transition-all duration-300 ${
                    isHolding
                      ? 'scale-95 bg-[#070709] text-[#FFF1D2] shadow-[0_0_35px_rgba(198,147,65,0.55)]'
                      : 'bg-[#070709] text-white hover:scale-105 shadow-[0_12px_30px_rgba(7,7,9,0.22)]'
                  } border border-[#C69341]/50`}
                >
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
                    {holdProgress > 0.92 ? 'Energy Charged' : 'Click and hold'}
                  </span>
                </button>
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
          {/* Top & Bottom Leading Gold Edges during Wipe */}
          <motion.div
            style={{ opacity: waveBarOpacity }}
            className="w-full h-1 bg-gradient-to-r from-[#9E6F24] via-[#FFF1D2] to-[#C69341] shadow-[0_0_25px_rgba(245,215,145,0.85)]"
          />
          <motion.div
            style={{ opacity: waveBarOpacity }}
            className="w-full h-1 bg-gradient-to-r from-[#C69341] via-[#FFF1D2] to-[#9E6F24] shadow-[0_0_25px_rgba(245,215,145,0.85)]"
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
          {/* Subtle Ambient Gold Atmosphere */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[360px] bg-[#C69341]/15 rounded-full blur-[150px]" />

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

          {/* CENTERPIECE: 3D WORDMARK RISING FROM BEHIND HORIZON BEAM */}
          <div className="relative w-full max-w-7xl mx-auto flex flex-col items-center justify-center my-auto">
            {/* Upper Mask Container: letters rise smoothly from behind the horizon */}
            <div className="w-full overflow-hidden flex justify-center pb-1 sm:pb-2">
              <motion.div
                style={{
                  y: wordmarkY,
                  opacity: wordmarkOpacity,
                }}
                className="relative flex items-baseline justify-center select-none"
              >
                {/* 3D Extruded Specular Metallic Gold Wordmark */}
                <span
                  className="font-display font-extrabold tracking-tight leading-none text-[clamp(3rem,11vw,9.5rem)] bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      'linear-gradient(180deg, #FFF1D2 0%, #F5D791 38%, #DDA74F 70%, #9E6F24 100%)',
                    transform: 'perspective(900px) rotateX(8deg)',
                    filter:
                      'drop-shadow(0 2px 0 #8A5D20) drop-shadow(0 5px 0 #644114) drop-shadow(0 9px 0 #3D2508) drop-shadow(0 18px 32px rgba(0,0,0,0.9))',
                  }}
                >
                  AJDesigners
                  <span className="text-[#FFF1D2]">.</span>
                </span>
              </motion.div>
            </div>

            {/* RAZOR-SHARP HORIZON LIGHT BEAM + AMBIENT GLOW */}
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
                    '0 0 18px 2px rgba(245, 215, 145, 0.75), 0 0 48px 6px rgba(198, 147, 65, 0.45)',
                }}
              />
              {/* Soft Blurred Duplicate Glow Layer */}
              <div
                className="absolute -top-3 inset-x-10 h-6 blur-xl opacity-70"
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
                    'linear-gradient(to bottom, rgba(0,0,0,0.65) 0%, transparent 90%)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, rgba(0,0,0,0.65) 0%, transparent 90%)',
                }}
                className="select-none"
              >
                <span
                  className="block font-display font-extrabold tracking-tight leading-none text-[clamp(3rem,11vw,9.5rem)] bg-gradient-to-b from-[#F5D791] to-[#9E6F24] bg-clip-text text-transparent blur-[2px]"
                  style={{
                    transform: 'scaleY(-0.65) translateY(18%)',
                  }}
                >
                  AJDesigners.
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
              <div className="text-2xl sm:text-4xl font-display font-extrabold text-[#F5D791]">
                180+
              </div>
              <div className="text-[11px] sm:text-xs text-gray-400 font-medium mt-1">
                Clients Unblocked
              </div>
            </div>
            <div className="border-x border-white/[0.1] px-2">
              <div className="text-2xl sm:text-4xl font-display font-extrabold text-[#F5D791]">
                48hr
              </div>
              <div className="text-[11px] sm:text-xs text-gray-400 font-medium mt-1">
                Average Turnaround
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-4xl font-display font-extrabold text-[#F5D791]">
                2x
              </div>
              <div className="text-[11px] sm:text-xs text-gray-400 font-medium mt-1">
                Growth Rate
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* =============================================================== */}
        {/* STAGE 4: CIRCULAR LIGHT SPHERE PORTAL TRANSITION                */}
        {/* =============================================================== */}
        <motion.div
          style={{
            opacity: portalOpacity,
            scale: portalScale,
          }}
          className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full z-40 pointer-events-none origin-center"
        >
          <div
            className="w-full h-full rounded-full"
            style={{
              background:
                'radial-gradient(circle at 38% 35%, #FFFFFF 0%, #FDFBF7 55%, #F5D791 88%, #DDA74F 100%)',
              boxShadow:
                '0 0 40px 10px rgba(255, 241, 210, 0.75), 0 0 90px 25px rgba(221, 167, 79, 0.35)',
            }}
          />
        </motion.div>

        {/* Clean Light Surface Flash at 100% Portal Completion */}
        <motion.div
          style={{ opacity: portalFlashOpacity }}
          className="absolute inset-0 bg-[#FDFBF7] z-50 pointer-events-none"
        />
      </div>
    </section>
  );
}
