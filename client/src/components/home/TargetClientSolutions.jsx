import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import {
  Users2,
  Camera,
  Video,
  Sparkles,
  Palette,
  Film,
  Share2,
  Briefcase,
  Layers,
  ArrowRight,
} from 'lucide-react';

/**
 * Pinned Scroll-Driven Split-Card Target Client Solutions
 *
 * Presents AJ Designers' 4 core US-market industry segments:
 * 1. E-commerce & DTC Brands (Left Split Card)
 * 2. Beauty & Lifestyle Brands (Right Split Card)
 * 3. Growing Businesses (Adjacent Industry Panel)
 * 4. Creative & Marketing Agencies (Adjacent Industry Panel)
 */
export default function TargetClientSolutions({ onScrollToCalendar }) {
  const trackRef = useRef(null);
  const leftSheenRef = useRef(null);
  const rightSheenRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const [isDesktop, setIsDesktop] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth >= 768;
    }
    return true;
  });

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 320,
    damping: 36,
    mass: 0.5,
    restDelta: 0.001,
  });

  const leftX = useTransform(smoothProgress, [0, 0.2, 0.75, 1], [0, 0, -22, -22]);
  const rightX = useTransform(smoothProgress, [0, 0.2, 0.75, 1], [0, 0, 22, 22]);

  const leftRotate = useTransform(smoothProgress, [0, 0.2, 0.75, 1], [0, 0, -2.5, -2.5]);
  const rightRotate = useTransform(smoothProgress, [0, 0.2, 0.75, 1], [0, 0, 2.5, 2.5]);

  const overlayOpacity = useTransform(smoothProgress, [0, 0.2, 0.45, 1], [1, 1, 0, 0]);
  const overlayScale = useTransform(smoothProgress, [0, 0.2, 0.45, 1], [1, 1, 0.94, 0.94]);
  const overlayY = useTransform(smoothProgress, [0, 0.2, 0.45, 1], [0, 0, -18, -18]);
  const overlayPointerEvents = useTransform(smoothProgress, (v) =>
    v > 0.35 ? 'none' : 'auto'
  );

  const cardContentOpacity = useTransform(smoothProgress, [0, 0.22, 0.58, 1], [0.28, 0.28, 1, 1]);
  const secondaryStripOpacity = useTransform(smoothProgress, [0, 0.35, 0.68, 1], [0, 0, 1, 1]);
  const secondaryStripY = useTransform(smoothProgress, [0, 0.35, 0.68, 1], [18, 18, 0, 0]);

  const handleSheenMove = (ref) => (e) => {
    if (!ref.current || prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    ref.current.style.opacity = '1';
    ref.current.style.background = `radial-gradient(350px circle at ${x}% ${y}%, rgba(198, 147, 65, 0.15), transparent 70%)`;
  };

  const handleSheenLeave = (ref) => () => {
    if (ref.current) {
      ref.current.style.opacity = '0';
    }
  };

  const useDesktopSplit = isDesktop && !prefersReducedMotion;

  return (
    <section
      ref={trackRef}
      aria-label="Target Client Solutions"
      className={`relative ${useDesktopSplit ? 'h-[220vh]' : 'h-auto py-16'}`}
      style={{
        WebkitFontSmoothing: 'antialiased',
        MozOsxFontSmoothing: 'grayscale',
        textRendering: 'optimizeLegibility',
      }}
    >
      {/* Pinned/Sticky Viewport Container (Locks in place on desktop while splitting) */}
      <div
        className={`${
          useDesktopSplit ? 'sticky top-14 lg:top-16 py-6' : 'relative'
        } max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full`}
      >
        {/* Mobile & Reduced-Motion Header */}
        <div
          className={`${
            useDesktopSplit ? 'md:hidden' : 'block'
          } text-center max-w-2xl mx-auto mb-10`}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/25 text-gold-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Users2 className="w-3.5 h-3.5" />
            <span>Target Client Solutions</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-white tracking-tight leading-tight">
            Creative Built for Brands That Want to{' '}
            <span className="gradient-text">Stand Out.</span>
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-gray-300 leading-relaxed">
            From emerging product brands to established businesses, we create compelling visuals and social content tailored to your audience.
          </p>
        </div>

        {/* Unified-to-Split Stage Container (Max Width 960px) */}
        <div className="relative max-w-[960px] mx-auto">
          {/* ========================================================= */}
          {/* MAIN HEADING OVERLAY (Written OVER the unified card)       */}
          {/* ========================================================= */}
          {useDesktopSplit && (
            <motion.div
              style={{
                opacity: overlayOpacity,
                scale: overlayScale,
                y: overlayY,
                pointerEvents: overlayPointerEvents,
              }}
              className="hidden md:flex absolute inset-0 z-30 flex-col items-center justify-center p-8 text-center bg-[#070709]/92 backdrop-blur-[8px] rounded-3xl border border-gold-500/20 shadow-2xl"
            >
              {/* Eyebrow Pill */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-300 text-xs font-mono font-bold uppercase tracking-wider shadow-md mb-4">
                <Users2 className="w-4 h-4 text-gold-400" />
                <span>Target Client Solutions</span>
              </div>

              {/* Main Prominent Headline */}
              <h2 className="text-3xl lg:text-4xl font-display font-extrabold text-white tracking-tight leading-tight max-w-2xl">
                Creative Built for Brands That Want to{' '}
                <span className="gradient-text">Stand Out.</span>
              </h2>

              {/* Supporting Subtext */}
              <p className="mt-3.5 text-sm lg:text-base text-gray-200 max-w-xl leading-relaxed font-normal">
                From emerging product brands to established businesses, we create compelling visuals and social content tailored to your audience.
              </p>

              {/* Dynamic Scroll Indicator */}
              <div className="mt-6 inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.06] border border-white/[0.12] text-xs font-mono text-gray-200 shadow-inner">
                <span className="w-2 h-2 rounded-full bg-gold-400 animate-ping" />
                <span>Scroll to split solutions</span>
                <span className="text-gold-400 font-bold text-sm animate-bounce">↓</span>
              </div>
            </motion.div>
          )}

          {/* ========================================================= */}
          {/* DUAL SPLIT CARDS (E-commerce & DTC | Beauty & Lifestyle)  */}
          {/* ========================================================= */}
          <div className="flex flex-col md:flex-row items-stretch justify-center relative">
            {/* ------------------------------------------------------- */}
            {/* LEFT CARD: E-commerce & DTC Brands                      */}
            {/* ------------------------------------------------------- */}
            <motion.div
              data-cursor-text="E-COMMERCE"
              onMouseMove={handleSheenMove(leftSheenRef)}
              onMouseLeave={handleSheenLeave(leftSheenRef)}
              style={{
                x: useDesktopSplit ? leftX : 0,
                rotate: useDesktopSplit ? leftRotate : 0,
                transformOrigin: 'bottom right',
              }}
              className="w-full md:w-1/2 rounded-3xl bg-[#111116] border border-white/[0.1] hover:border-gold-500/50 p-6 flex flex-col justify-between group relative overflow-hidden shadow-2xl mb-6 md:mb-0 transition-colors duration-300 transform-gpu"
            >
              <div className="absolute top-0 right-0 w-52 h-52 bg-gold-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-gold-500/20 transition-all duration-500" />
              <div
                ref={leftSheenRef}
                className="absolute inset-0 pointer-events-none transition-opacity duration-200 opacity-0"
              />

              <motion.div
                style={{
                  opacity: useDesktopSplit ? cardContentOpacity : 1,
                }}
                className="relative z-10 flex flex-col h-full justify-between"
              >
                <div>
                  {/* Top Visual Preview: Product Visuals & AI Ad Creatives */}
                  <div className="h-[164px] w-full rounded-2xl overflow-hidden relative bg-[#0B0D13] border border-white/[0.08] group-hover:border-gold-500/40 transition-all duration-300 mb-5">
                    <div className="absolute inset-0 p-4 flex flex-col justify-between">
                      <div className="flex items-center justify-between pb-2 border-b border-white/[0.08]">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-gold-300 font-bold">
                          E-COMMERCE &amp; DTC
                        </span>
                        <span className="text-[9px] font-mono text-[#FDFBF7]/85 bg-gold-500/15 border border-gold-500/30 px-2 py-0.5 rounded-full font-semibold">
                          PRODUCT CREATIVE
                        </span>
                      </div>

                      {/* 3-Pillar Creative Output Strip */}
                      <div className="grid grid-cols-3 gap-2 my-auto">
                        <div className="p-2.5 rounded-xl bg-[#141318] border border-gold-500/20 text-center">
                          <Camera className="w-4 h-4 text-gold-400 mx-auto mb-1" />
                          <span className="block text-[10px] font-semibold text-[#FDFBF7] leading-tight">
                            1 Photo → Scenes
                          </span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-[#141318] border border-gold-500/20 text-center">
                          <Video className="w-4 h-4 text-gold-400 mx-auto mb-1" />
                          <span className="block text-[10px] font-semibold text-[#FDFBF7] leading-tight">
                            AI UGC Video Ads
                          </span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-[#141318] border border-gold-500/20 text-center">
                          <Sparkles className="w-4 h-4 text-gold-400 mx-auto mb-1" />
                          <span className="block text-[10px] font-semibold text-[#FDFBF7] leading-tight">
                            Social Ad Hooks
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-[10px] font-mono text-gray-300 pt-1.5 border-t border-white/[0.06]">
                        <span>Single-Image Product Studio</span>
                        <span className="text-gold-400 font-semibold">Paid &amp; Organic</span>
                      </div>
                    </div>
                  </div>

                  {/* Title & Authentic Summary */}
                  <h3 className="text-2xl font-display font-extrabold text-white tracking-tight group-hover:text-gold-300 transition-colors">
                    E-commerce &amp; DTC Brands
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-gray-300 leading-relaxed">
                    Product visuals, AI ads, and scroll-stopping content designed for modern shoppers.
                  </p>

                  {/* Core Service Alignment */}
                  <div className="mt-4 space-y-2.5">
                    <div className="flex items-center gap-2.5 text-xs text-gray-100 font-medium">
                      <div className="w-5 h-5 rounded-md bg-gold-500/15 border border-gold-500/30 text-gold-400 flex items-center justify-center shrink-0">
                        <Camera className="w-3 h-3" />
                      </div>
                      <span>AI Product Photography from a Single Photo</span>
                    </div>

                    <div className="flex items-center gap-2.5 text-xs text-gray-100 font-medium">
                      <div className="w-5 h-5 rounded-md bg-gold-500/15 border border-gold-500/30 text-gold-400 flex items-center justify-center shrink-0">
                        <Video className="w-3 h-3" />
                      </div>
                      <span>AI UGC-Style Video Ads</span>
                    </div>

                    <div className="flex items-center gap-2.5 text-xs text-gray-100 font-medium">
                      <div className="w-5 h-5 rounded-md bg-gold-500/15 border border-gold-500/30 text-gold-400 flex items-center justify-center shrink-0">
                        <Film className="w-3 h-3" />
                      </div>
                      <span>Short-Form Social Creatives</span>
                    </div>
                  </div>
                </div>

                {/* Footer CTA */}
                <div className="mt-6 pt-4 border-t border-white/[0.08] flex items-center justify-between gap-2">
                  <a
                    href="#booking-calendar"
                    onClick={onScrollToCalendar}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-gold-400 hover:text-white group-hover:text-gold-300 transition-colors"
                  >
                    <span>Book a Free 30-Minute Creative Call</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </motion.div>
            </motion.div>

            {/* ------------------------------------------------------- */}
            {/* RIGHT CARD: Beauty & Lifestyle Brands                   */}
            {/* ------------------------------------------------------- */}
            <motion.div
              data-cursor-text="LIFESTYLE"
              onMouseMove={handleSheenMove(rightSheenRef)}
              onMouseLeave={handleSheenLeave(rightSheenRef)}
              style={{
                x: useDesktopSplit ? rightX : 0,
                rotate: useDesktopSplit ? rightRotate : 0,
                transformOrigin: 'bottom left',
              }}
              className="w-full md:w-1/2 rounded-3xl bg-[#111116] border border-white/[0.1] hover:border-gold-500/50 p-6 flex flex-col justify-between group relative overflow-hidden shadow-2xl transition-colors duration-300 transform-gpu"
            >
              <div className="absolute top-0 right-0 w-52 h-52 bg-bronze/15 rounded-full blur-3xl pointer-events-none group-hover:bg-gold-500/20 transition-all duration-500" />
              <div
                ref={rightSheenRef}
                className="absolute inset-0 pointer-events-none transition-opacity duration-200 opacity-0"
              />

              <motion.div
                style={{
                  opacity: useDesktopSplit ? cardContentOpacity : 1,
                }}
                className="relative z-10 flex flex-col h-full justify-between"
              >
                <div>
                  {/* Top Visual Preview: Editorial & Social Storytelling */}
                  <div className="h-[164px] w-full rounded-2xl overflow-hidden relative bg-[#0B0D13] border border-white/[0.08] group-hover:border-gold-500/40 transition-all duration-300 mb-5">
                    <div className="absolute inset-0 p-4 flex flex-col justify-between">
                      <div className="flex items-center justify-between pb-2 border-b border-white/[0.08]">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-champagne font-bold">
                          BEAUTY &amp; LIFESTYLE
                        </span>
                        <span className="text-[9px] font-mono text-[#FDFBF7]/85 bg-gold-500/15 border border-gold-500/30 px-2 py-0.5 rounded-full font-semibold">
                          BRAND STORYTELLING
                        </span>
                      </div>

                      {/* 3-Pillar Editorial Output Strip */}
                      <div className="grid grid-cols-3 gap-2 my-auto">
                        <div className="p-2.5 rounded-xl bg-[#15120c] border border-gold-500/20 text-center">
                          <Palette className="w-4 h-4 text-gold-400 mx-auto mb-1" />
                          <span className="block text-[10px] font-semibold text-[#FDFBF7] leading-tight">
                            Brand Aesthetics
                          </span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-[#15120c] border border-gold-500/20 text-center">
                          <Film className="w-4 h-4 text-gold-400 mx-auto mb-1" />
                          <span className="block text-[10px] font-semibold text-[#FDFBF7] leading-tight">
                            Reels &amp; Shorts
                          </span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-[#15120c] border border-gold-500/20 text-center">
                          <Share2 className="w-4 h-4 text-gold-400 mx-auto mb-1" />
                          <span className="block text-[10px] font-semibold text-[#FDFBF7] leading-tight">
                            Social Content
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-[10px] font-mono text-gray-300 pt-1.5 border-t border-white/[0.06]">
                        <span>Cohesive Visual Identity</span>
                        <span className="text-champagne font-semibold">Reels · TikTok · Shorts</span>
                      </div>
                    </div>
                  </div>

                  {/* Title & Authentic Summary */}
                  <h3 className="text-2xl font-display font-extrabold text-white tracking-tight group-hover:text-champagne transition-colors">
                    Beauty &amp; Lifestyle Brands
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-gray-300 leading-relaxed">
                    Premium visual storytelling that brings your products and identity to life.
                  </p>

                  {/* Core Service Alignment */}
                  <div className="mt-4 space-y-2.5">
                    <div className="flex items-center gap-2.5 text-xs text-gray-100 font-medium">
                      <div className="w-5 h-5 rounded-md bg-gold-500/15 border border-gold-500/30 text-gold-400 flex items-center justify-center shrink-0">
                        <Palette className="w-3 h-3" />
                      </div>
                      <span>Brand Identity &amp; Cohesive Visual Aesthetics</span>
                    </div>

                    <div className="flex items-center gap-2.5 text-xs text-gray-100 font-medium">
                      <div className="w-5 h-5 rounded-md bg-gold-500/15 border border-gold-500/30 text-gold-400 flex items-center justify-center shrink-0">
                        <Film className="w-3 h-3" />
                      </div>
                      <span>Reels, TikToks &amp; YouTube Shorts</span>
                    </div>

                    <div className="flex items-center gap-2.5 text-xs text-gray-100 font-medium">
                      <div className="w-5 h-5 rounded-md bg-gold-500/15 border border-gold-500/30 text-gold-400 flex items-center justify-center shrink-0">
                        <Share2 className="w-3 h-3" />
                      </div>
                      <span>Social Media Content &amp; Management</span>
                    </div>
                  </div>
                </div>

                {/* Footer CTA */}
                <div className="mt-6 pt-4 border-t border-white/[0.08] flex items-center justify-between gap-2">
                  <Link
                    to="/portfolio"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-gold-400 hover:text-white group-hover:text-champagne transition-colors"
                  >
                    <span>Explore Our Work</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* ========================================================= */}
          {/* ADJACENT INDUSTRY PANELS (Growing Businesses & Agencies)  */}
          {/* ========================================================= */}
          <motion.div
            style={{
              opacity: useDesktopSplit ? secondaryStripOpacity : 1,
              y: useDesktopSplit ? secondaryStripY : 0,
            }}
            className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {/* Growing Businesses */}
            <div className="rounded-2xl bg-[#111116] border border-white/[0.1] hover:border-gold-500/45 p-5 flex items-start gap-4 transition-colors duration-300">
              <div className="w-10 h-10 rounded-xl bg-gold-500/15 border border-gold-500/30 text-gold-400 flex items-center justify-center shrink-0">
                <Briefcase className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h3 className="text-base font-display font-bold text-white tracking-tight">
                  Growing Businesses
                </h3>
                <p className="mt-1 text-xs text-gray-300 leading-relaxed">
                  Professional branding, short-form video, and consistent social media content.
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  <span className="text-[10px] font-mono text-gold-300 bg-gold-500/10 border border-gold-500/20 px-2 py-0.5 rounded-full">
                    Short-Form Video Editing
                  </span>
                  <span className="text-[10px] font-mono text-gold-300 bg-gold-500/10 border border-gold-500/20 px-2 py-0.5 rounded-full">
                    Social Media Management
                  </span>
                </div>
              </div>
            </div>

            {/* Creative & Marketing Agencies */}
            <div className="rounded-2xl bg-[#111116] border border-white/[0.1] hover:border-gold-500/45 p-5 flex items-start gap-4 transition-colors duration-300">
              <div className="w-10 h-10 rounded-xl bg-gold-500/15 border border-gold-500/30 text-gold-400 flex items-center justify-center shrink-0">
                <Layers className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h3 className="text-base font-display font-bold text-white tracking-tight">
                  Creative &amp; Marketing Agencies
                </h3>
                <p className="mt-1 text-xs text-gray-300 leading-relaxed">
                  Reliable creative production support for teams that need extra capacity.
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  <span className="text-[10px] font-mono text-champagne bg-gold-500/10 border border-gold-500/20 px-2 py-0.5 rounded-full">
                    AI Content Creation
                  </span>
                  <span className="text-[10px] font-mono text-champagne bg-gold-500/10 border border-gold-500/20 px-2 py-0.5 rounded-full">
                    AI UGC &amp; Product Visuals
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
