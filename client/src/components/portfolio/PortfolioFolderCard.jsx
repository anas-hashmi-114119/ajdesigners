import React, { useId, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronRight } from 'lucide-react';

// Resting and hovered transforms for the 5 peeking sample prints.
// Strictly GPU-composited (transform only); horizontal offsets stay compact
// enough that outer prints never overflow narrow mobile screens.
const FAN_SLOTS = [
  {
    z: 1,
    delay: '65ms',
    rest: 'translate3d(calc(-74px * var(--fan-spread)), -16px, 0) rotate(-18deg) scale(0.9)',
    hover: 'translate3d(calc(-98px * var(--fan-spread)), -50px, 0) rotate(-24deg) scale(0.95)',
  },
  {
    z: 2,
    delay: '30ms',
    rest: 'translate3d(calc(-38px * var(--fan-spread)), -32px, 0) rotate(-9deg) scale(0.95)',
    hover: 'translate3d(calc(-50px * var(--fan-spread)), -68px, 0) rotate(-12deg) scale(1.01)',
  },
  {
    z: 3,
    delay: '0ms',
    rest: 'translate3d(0px, -46px, 0) rotate(0deg) scale(1)',
    hover: 'translate3d(0px, -84px, 0) rotate(0deg) scale(1.06)',
  },
  {
    z: 2,
    delay: '30ms',
    rest: 'translate3d(calc(38px * var(--fan-spread)), -32px, 0) rotate(9deg) scale(0.95)',
    hover: 'translate3d(calc(50px * var(--fan-spread)), -68px, 0) rotate(12deg) scale(1.01)',
  },
  {
    z: 1,
    delay: '65ms',
    rest: 'translate3d(calc(74px * var(--fan-spread)), -16px, 0) rotate(18deg) scale(0.9)',
    hover: 'translate3d(calc(98px * var(--fan-spread)), -50px, 0) rotate(24deg) scale(0.95)',
  },
];

const DEFAULT_SWATCHES = ['#0A0A0E', '#C69440', '#F5D791', '#EAE0CE', '#6B4A22'];

// Normalized 0..1 path for the responsive folder silhouette with top-left rounded tab
const FOLDER_CLIP_PATH =
  'M 0,0.096 C 0,0.043 0.03,0 0.067,0 L 0.355,0 C 0.408,0 0.428,0.026 0.452,0.072 L 0.472,0.112 C 0.492,0.152 0.516,0.174 0.562,0.174 L 0.933,0.174 C 0.97,0.174 1,0.217 1,0.27 L 1,0.904 C 1,0.957 0.97,1 0.933,1 L 0.067,1 C 0.03,1 0,0.957 0,0.904 Z';

// Matching 360x250 rim stroke path (crisp hairline specular edge)
const FOLDER_RIM_PATH =
  'M 1,24 C 1,11 11,1 24,1 L 128,1 C 147,1 154,7 163,18 L 170,28 C 177,38 186,43.5 202,43.5 L 336,43.5 C 349,43.5 359,54 359,67.5 L 359,226 C 359,239 349,249 336,249 L 24,249 C 11,249 1,239 1,226 Z';

export default function PortfolioFolderCard({ project, index = 0, onSelect }) {
  const rawId = useId().replace(/:/g, '');
  const clipId = `aj-folder-clip-${rawId}`;
  const rimGradId = `aj-folder-rim-${rawId}`;

  const prefersReducedMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);
  const preloadedRef = useRef(false);

  const samples = project.samples || [];
  const sampleCount = samples.length;
  const dossierNum = String(index + 1).padStart(2, '0');
  const displayTitle = project.shortTitle || project.title.split('—')[0].trim();
  const displayCategory = project.shortCategory || project.category;
  const highlights = (project.highlights || project.servicesProvided || []).slice(0, 3);
  const swatches = project.swatches || DEFAULT_SWATCHES;

  const preloadSamples = () => {
    if (preloadedRef.current) return;
    preloadedRef.current = true;
    samples.forEach((sample) => {
      if (!sample?.image) return;
      const img = new Image();
      img.decoding = 'async';
      img.src = sample.image;
    });
  };

  const handleActivate = () => {
    preloadSamples();
    if (onSelect) onSelect(project);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleActivate();
    }
  };

  const liftActive = isHovered && !prefersReducedMotion;

  return (
    <div
      className="relative h-full flex flex-col justify-end [--fan-spread:0.78] sm:[--fan-spread:1]"
      style={{ contain: 'layout style' }}
    >
      {/* Hidden responsive clipPath definition (unique per card instance) */}
      <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d={FOLDER_CLIP_PATH} />
          </clipPath>
        </defs>
      </svg>

      {/* Interactive Folder Wrapper (flat 2D z-index stack so live backdrop-filter blur works cleanly in Chrome & Safari) */}
      <div
        role="button"
        tabIndex={0}
        onClick={handleActivate}
        onKeyDown={handleKeyDown}
        onPointerEnter={(e) => {
          preloadSamples();
          if (e.pointerType === 'mouse') setIsHovered(true);
        }}
        onPointerLeave={() => setIsHovered(false)}
        onFocus={() => {
          preloadSamples();
          setIsHovered(true);
        }}
        onBlur={() => setIsHovered(false)}
        data-cursor-text="OPEN FOLDER"
        aria-label={`Open ${displayTitle} dossier with ${samples.length} samples`}
        className="group relative w-full max-w-[324px] sm:max-w-[338px] mx-auto h-[332px] sm:h-[348px] cursor-pointer select-none outline-none focus-visible:ring-2 focus-visible:ring-[#C69440] focus-visible:ring-offset-4 focus-visible:ring-offset-[#070709] rounded-3xl"
      >
        {/* Warm ambient radial glow (pure opacity & scale — GPU-only) */}
        <div
          aria-hidden="true"
          className="absolute inset-x-[-10px] top-6 bottom-[-10px] rounded-[36px] pointer-events-none z-0 transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            background:
              'radial-gradient(ellipse at 50% 62%, rgba(198, 148, 64, 0.34) 0%, rgba(154, 104, 28, 0.13) 45%, transparent 72%)',
            opacity: liftActive ? 1 : 0.38,
            transform: liftActive ? 'scale(1.04)' : 'scale(0.95)',
          }}
        />

        {/* LAYER 1: Compact Matte Obsidian Backplate Sleeve */}
        <div
          className="absolute inset-x-[4%] bottom-1.5 h-[236px] sm:h-[246px] rounded-[24px] z-10 border border-[#C69440]/35 bg-gradient-to-b from-[#1d1914] via-[#111116] to-[#0a0a0e] shadow-[0_24px_56px_rgba(0,0,0,0.72)] transition-[transform,border-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-[#F5D791]/50"
          style={{
            transform: liftActive ? 'translate3d(0, -4px, 0)' : 'translate3d(0, 0, 0)',
          }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-[23px] pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 50% 6%, rgba(245, 215, 145, 0.15), transparent 56%)',
            }}
          />
        </div>

        {/* LAYER 2: 5 Fanned Sample Prints — clearly emerged at rest & lifting higher on hover */}
        <div className="absolute inset-0 z-20 pointer-events-none">
          {samples.slice(0, 5).map((sample, slotIdx) => {
            const slot = FAN_SLOTS[slotIdx] || FAN_SLOTS[2];
            return (
              <div
                key={sample.id || slotIdx}
                className="absolute left-1/2 bottom-[84px] sm:bottom-[90px] w-[116px] sm:w-[126px] h-[168px] sm:h-[182px] -ml-[58px] sm:-ml-[63px] rounded-xl overflow-hidden bg-[#0e0e13] border border-[#FDFBF7]/30 shadow-[0_14px_28px_rgba(0,0,0,0.62)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-[#F5D791]/55"
                style={{
                  zIndex: slot.z,
                  transformOrigin: '50% 92%',
                  transform: liftActive ? slot.hover : slot.rest,
                  transitionDelay: prefersReducedMotion ? '0ms' : slot.delay,
                  willChange: 'transform',
                }}
              >
                <img
                  src={sample.image}
                  alt=""
                  loading={index < 3 ? 'eager' : 'lazy'}
                  decoding="async"
                  draggable="false"
                  className="w-full h-full object-cover select-none pointer-events-none"
                />
                {/* Soft studio print specular wash */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(135deg, rgba(255, 248, 232, 0.16) 0%, transparent 44%, rgba(0, 0, 0, 0.24) 100%)',
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* LAYER 3: Translucent, Heavily-Blurred Smoked Frosted Front Pocket (pure 2D transform so backdrop-filter stays live) */}
        <div
          className="absolute inset-x-0 bottom-0 h-[212px] sm:h-[222px] z-30 flex flex-col justify-between px-4 sm:px-5 pt-2.5 pb-3.5 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            clipPath: `url(#${clipId})`,
            WebkitClipPath: `url(#${clipId})`,
            background:
              'linear-gradient(180deg, rgba(28, 23, 17, 0.34) 0%, rgba(20, 17, 13, 0.48) 36%, rgba(12, 12, 16, 0.78) 68%, rgba(8, 8, 12, 0.90) 100%)',
            backdropFilter: 'blur(26px) saturate(165%)',
            WebkitBackdropFilter: 'blur(26px) saturate(165%)',
            transform: liftActive ? 'translate3d(0, 6px, 0)' : 'translate3d(0, 0, 0)',
            willChange: 'transform',
          }}
        >
          {/* Subtle warm frosted glass specular sheen */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(130deg, rgba(255, 244, 218, 0.15) 0%, rgba(198, 148, 64, 0.06) 28%, transparent 56%)',
            }}
          />

          {/* Top-left folder tab label */}
          <div className="relative z-10 flex items-center gap-1.5 pt-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C69440] shrink-0" />
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#F5D791]">
              {dossierNum} · {sampleCount} Samples
            </span>
          </div>

          {/* Translucent frosted window band where softly blurred sample glow bleeds through */}
          <div className="h-5" aria-hidden="true" />

          {/* Clean, high-contrast pocket content */}
          <div className="relative z-10 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#C69440] font-mono truncate">
                {displayCategory}
              </span>
              {project.isConcept && (
                <span className="text-[9.5px] font-semibold px-2 py-0.5 rounded-full bg-[#C69440]/18 text-[#F5D791] border border-[#C69440]/35 shrink-0">
                  Concept
                </span>
              )}
            </div>

            <h3 className="text-lg font-display font-extrabold text-[#FDFBF7] group-hover:text-[#C69440] transition-colors duration-300 tracking-tight leading-tight line-clamp-1">
              {displayTitle}
            </h3>

            <ul className="space-y-1">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-[11.5px] text-gray-100 leading-snug"
                >
                  <span className="w-3.5 h-3.5 rounded-full border border-[#C69440]/65 bg-[#C69440]/12 text-[#F5D791] inline-flex items-center justify-center shrink-0">
                    <ChevronRight className="w-2.5 h-2.5" />
                  </span>
                  <span className="truncate">{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2 mt-1 border-t border-white/[0.12] flex items-center justify-between gap-2">
              {/* Mini 5-swatch palette indicator */}
              <div className="flex items-center gap-1" aria-hidden="true">
                {swatches.slice(0, 5).map((hex, i) => (
                  <span
                    key={`${hex}-${i}`}
                    className="w-3 h-3 rounded-[3.5px] border border-white/25 transition-transform duration-300"
                    style={{
                      backgroundColor: hex,
                      transform: liftActive && i % 2 === 0 ? 'translateY(-2px)' : 'translateY(0)',
                    }}
                  />
                ))}
              </div>

              <span className="inline-flex items-center gap-1 text-[11.5px] font-bold text-[#F5D791] group-hover:text-[#C69440] transition-colors shrink-0">
                <span>Open Folder</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </div>
          </div>
        </div>

        {/* Razor-sharp hairline gold specular rim SVG (moves in lockstep with pocket) */}
        <svg
          className="absolute inset-x-0 bottom-0 w-full h-[212px] sm:h-[222px] z-[35] pointer-events-none transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transform: liftActive ? 'translate3d(0, 6px, 0)' : 'translate3d(0, 0, 0)',
          }}
          viewBox="0 0 360 250"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={rimGradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF2D6" stopOpacity="0.72" />
              <stop offset="28%" stopColor="#C69440" stopOpacity="0.58" />
              <stop offset="68%" stopColor="#C69440" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#F5D791" stopOpacity="0.38" />
            </linearGradient>
          </defs>
          <path
            d={FOLDER_RIM_PATH}
            fill="none"
            stroke={`url(#${rimGradId})`}
            strokeWidth="1.4"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
    </div>
  );
}
