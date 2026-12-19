import React, { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  Palette,
  Scissors,
  Share2,
  Sparkles,
  Target,
  Video,
  X,
} from 'lucide-react';

const SERVICE_ICONS = {
  'creative-06': Camera,
  'creative-02': Sparkles,
  'creative-01': Video,
  'creative-03': Share2,
  'creative-04': Scissors,
  'creative-05': Target,
};

const TAB_ICONS = {
  camera: Camera,
  palette: Palette,
};

// Deterministic math helpers ported directly from the reference motion study
const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
const mix = (a, b, p) => a + (b - a) * p;
const smoothstep = (x) => {
  const t = clamp01(x);
  return t * t * (3 - 2 * t);
};
const easeOutCubic = (x) => 1 - Math.pow(1 - clamp01(x), 3);
const easeInOutCubic = (x) => {
  const t = clamp01(x);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};
const range = (t, a, b) => clamp01((t - a) / (b - a));

const DEFAULT_SWATCHES = ['#0A0A0E', '#C69440', '#F5D791', '#EAE0CE', '#6B4A22'];

const FOLDER_CLIP_PATH =
  'M 0,0.096 C 0,0.043 0.03,0 0.067,0 L 0.355,0 C 0.408,0 0.428,0.026 0.452,0.072 L 0.472,0.112 C 0.492,0.152 0.516,0.174 0.562,0.174 L 0.933,0.174 C 0.97,0.174 1,0.217 1,0.27 L 1,0.904 C 1,0.957 0.97,1 0.933,1 L 0.067,1 C 0.03,1 0,0.957 0,0.904 Z';

const FOLDER_RIM_PATH =
  'M 1,24 C 1,11 11,1 24,1 L 128,1 C 147,1 154,7 163,18 L 170,28 C 177,38 186,43.5 202,43.5 L 336,43.5 C 349,43.5 359,54 359,67.5 L 359,226 C 359,239 349,249 336,249 L 24,249 C 11,249 1,239 1,226 Z';

const MINI_FAN_SLOTS = [
  { x: -54, y: -12, rot: -16, scale: 0.86, z: 1 },
  { x: -28, y: -24, rot: -8, scale: 0.92, z: 2 },
  { x: 0, y: -34, rot: 0, scale: 1, z: 3 },
  { x: 28, y: -24, rot: 8, scale: 0.92, z: 2 },
  { x: 54, y: -12, rot: 16, scale: 0.86, z: 1 },
];

// Deterministic timeline durations (seconds) — slow, uniform, physical choreography
const OPEN_DURATION = 2.85;
const CLOSE_DURATION = 1.95;

export default function PortfolioShowcaseModal({ project, dossierIndex = 0, onClose }) {
  const rawId = useId().replace(/:/g, '');
  const clipId = `aj-modal-folder-clip-${rawId}`;
  const rimId = `aj-modal-folder-rim-${rawId}`;

  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState(() => (prefersReducedMotion ? 'open' : 'opening'));
  const [activeTabId, setActiveTabId] = useState(() => project?.tabs?.[0]?.id || null);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Refs driven directly inside a single rAF loop (0 React re-renders per frame)
  const backdropRef = useRef(null);
  const spotlightRef = useRef(null);
  const topBarRef = useRef(null);
  const bottomBarRef = useRef(null);
  const cardSlotRefs = useRef([]);
  const folderRearAnchorRef = useRef(null);
  const folderFrontAnchorRef = useRef(null);
  const folderRearRef = useRef(null);
  const folderFanRef = useRef(null);
  const folderFrontRef = useRef(null);
  const folderSheenRef = useRef(null);
  const folderRimRef = useRef(null);

  const metricsRef = useRef({
    folderCx: 0,
    folderMouthY: 0,
    folderStartDrop: -160,
    slots: [],
  });
  const rafRef = useRef(null);
  const isClosingRef = useRef(false);
  const touchStartXRef = useRef(null);

  const hasTabs = Boolean(project?.tabs?.length);
  const activeTab = hasTabs
    ? project.tabs.find((tab) => tab.id === activeTabId) || project.tabs[0]
    : null;
  const samples = activeTab?.samples || project?.samples || [];
  const total = samples.length;
  const cols = 3;
  const rows = Math.max(1, Math.ceil(total / cols));
  const activeSample = lightboxIndex !== null ? samples[lightboxIndex] : null;
  const dossierNum = String(dossierIndex + 1).padStart(2, '0');
  const displayTitle = project.shortTitle || project.title.split('—')[0].trim();
  const displayCategory = project.shortCategory || project.category;
  const highlights = (project.highlights || project.servicesProvided || []).slice(0, 3);
  const swatches = project.swatches || DEFAULT_SWATCHES;
  const ServiceIcon = SERVICE_ICONS[project?._id] || Camera;

  // Measure resting 3x3 tile slots & bottom folder anchor once (no layout reads inside rAF)
  const measureGeometry = useCallback(() => {
    const folderEl = folderFrontAnchorRef.current;
    const viewportH = window.innerHeight || 800;
    const viewportW = window.innerWidth || 1200;

    let folderCx = viewportW / 2;
    let folderMouthY = viewportH - 118;

    if (folderEl) {
      const prevTransform = folderEl.style.transform;
      folderEl.style.transform = 'none';
      const fRect = folderEl.getBoundingClientRect();
      folderEl.style.transform = prevTransform;
      folderCx = fRect.left + fRect.width / 2;
      // Anchor emerging tiles inside the open folder pocket cavity (safely above bottom edge)
      folderMouthY = fRect.top + fRect.height * 0.54;
    }

    const folderStartDrop = Math.max(-280, Math.min(-100, viewportH * 0.45 - folderMouthY));

    const slots = [];
    for (let idx = 0; idx < total; idx++) {
      const el = cardSlotRefs.current[idx];
      if (!el) {
        slots.push({ cx: folderCx, cy: viewportH * 0.46 });
        continue;
      }
      const prevTransform = el.style.transform;
      el.style.transform = 'none';
      const r = el.getBoundingClientRect();
      el.style.transform = prevTransform;
      slots.push({
        cx: r.left + r.width / 2,
        cy: r.top + r.height / 2,
      });
    }

    metricsRef.current = {
      folderCx,
      folderMouthY,
      folderStartDrop,
      slots,
    };
  }, [total]);

  // Apply one deterministic frame for the opening timeline (t: 0 -> OPEN_DURATION)
  const paintOpenFrame = useCallback(
    (t) => {
      const { folderCx, folderMouthY, folderStartDrop, slots } = metricsRef.current;

      // Backdrop & ambient spotlight
      const bgAlpha = smoothstep(range(t, 0, 0.32));
      if (backdropRef.current) {
        backdropRef.current.style.opacity = bgAlpha.toFixed(4);
      }
      if (spotlightRef.current) {
        const sp = easeOutCubic(range(t, 0.1, 1.15));
        spotlightRef.current.style.opacity = sp.toFixed(4);
        spotlightRef.current.style.transform = `scale(${mix(0.84, 1, sp).toFixed(4)})`;
      }

      // 1. Folder arrives centered, hinges open, and gradually/uniformly glides down completely
      //    below the bottom row before the last row settles
      const folderAppear = smoothstep(range(t, 0.0, 0.22));
      const folderDrop = easeInOutCubic(range(t, 0.14, 1.85));
      const hinge = easeOutCubic(range(t, 0.14, 0.88));
      const folderDisappear = smoothstep(range(t, 1.72, 2.38));
      const folderOpacity = folderAppear * (1 - folderDisappear);

      // Descends cleanly past the bottom row so the top tab never overlaps settled Row 2 tiles
      const folderDropY = mix(folderStartDrop, 210, folderDrop);
      const folderY = folderDropY + folderDisappear * 80;
      const folderScale = mix(1.02, 0.88, folderDrop) * mix(1, 0.84, folderDisappear);
      const folderAnchorTransform = `translate3d(0, ${folderY.toFixed(2)}px, 0) scale(${folderScale.toFixed(4)})`;
      const folderOpStr = folderOpacity.toFixed(4);

      if (folderRearAnchorRef.current) {
        folderRearAnchorRef.current.style.opacity = folderOpStr;
        folderRearAnchorRef.current.style.transform = folderAnchorTransform;
      }
      if (folderFrontAnchorRef.current) {
        folderFrontAnchorRef.current.style.opacity = folderOpStr;
        folderFrontAnchorRef.current.style.transform = folderAnchorTransform;
      }

      // Rear inner wall rises slightly & tilts back gently so edges stay aligned with front flap
      if (folderRearRef.current) {
        const rearRotX = 5 * hinge;
        const rearLift = -10 * hinge;
        folderRearRef.current.style.opacity = (0.9 + 0.1 * hinge).toFixed(4);
        folderRearRef.current.style.transform = `perspective(1200px) translate3d(0, ${rearLift.toFixed(2)}px, 0) rotateX(${rearRotX.toFixed(2)}deg)`;
      }

      // Resting 5-print fan retracts cleanly down into the pocket as the 9 grid tiles launch
      const fanVis = 1 - smoothstep(range(t, 0.24, 0.65));
      if (folderFanRef.current) {
        folderFanRef.current.style.opacity = fanVis.toFixed(4);
        folderFanRef.current.style.transform = `translate3d(0, ${(36 * (1 - fanVis)).toFixed(2)}px, 0)`;
      }

      // Front frosted flap hinges forward gently in 3D without tearing corners
      const frontRotX = -16 * hinge;
      const frontScaleX = mix(1, 0.985, hinge);
      const frontY = 4 * hinge;
      const frontTransform = `perspective(1200px) translate3d(0, ${frontY.toFixed(2)}px, 0) rotateX(${frontRotX.toFixed(2)}deg) scaleX(${frontScaleX.toFixed(4)})`;

      if (folderFrontRef.current) {
        folderFrontRef.current.style.transform = frontTransform;
      }
      if (folderRimRef.current) {
        folderRimRef.current.style.transform = frontTransform;
        folderRimRef.current.style.opacity = (0.72 + 0.28 * hinge).toFixed(4);
      }
      if (folderSheenRef.current) {
        folderSheenRef.current.style.opacity = (hinge * 0.2).toFixed(4);
      }

      // 2. Nine tiles emerge uniformly row-by-row as the folder descends:
      //    Row 0 (top) leads, Row 1 (middle) follows, Row 2 (bottom/last) waits until the folder nears the bottom line
      for (let i = 0; i < total; i++) {
        const el = cardSlotRefs.current[i];
        const slot = slots[i];
        if (!el || !slot) continue;

        const row = Math.floor(i / cols);
        const col = i % cols;
        const delay = row * 0.34 + col * 0.065;
        const p = easeOutCubic(range(t, 0.42 + delay, 1.88 + delay));
        const vis = smoothstep(range(t, 0.38 + delay, 0.62 + delay));

        // Anchor directly to the live descending folder pocket mouth
        const startX = folderCx + (col - 1) * 20;
        const startY = folderMouthY + folderY - 10 + row * 6;

        const dx = (startX - slot.cx) * (1 - p);
        const dy = (startY - slot.cy) * (1 - p);
        const size = mix(0.36, 1, p);
        const angle =
          (col - 1) * 16 * Math.sin(Math.PI * p) +
          (row - 1) * 2 * Math.sin(Math.PI * p);

        el.style.opacity = vis.toFixed(4);
        el.style.transform =
          p >= 0.9999
            ? 'none'
            : `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) rotate(${angle.toFixed(2)}deg) scale(${size.toFixed(4)})`;
      }

      // 3. Top header & bottom bar glide smoothly in as the last row finishes settling
      const chromeP = smoothstep(range(t, 1.85, 2.65));
      if (topBarRef.current) {
        topBarRef.current.style.opacity = chromeP.toFixed(4);
        topBarRef.current.style.transform = `translate3d(0, ${mix(-16, 0, chromeP).toFixed(2)}px, 0)`;
      }
      if (bottomBarRef.current) {
        bottomBarRef.current.style.opacity = chromeP.toFixed(4);
        bottomBarRef.current.style.transform = `translate3d(0, ${mix(16, 0, chromeP).toFixed(2)}px, 0)`;
      }
    },
    [cols, total]
  );

  // Apply one deterministic frame for the return/closing timeline (t: 0 -> CLOSE_DURATION)
  const paintCloseFrame = useCallback(
    (t) => {
      const { folderCx, folderMouthY, slots } = metricsRef.current;

      // Top & bottom bars fade swiftly out
      const chromeOut = 1 - smoothstep(range(t, 0, 0.22));
      if (topBarRef.current) {
        topBarRef.current.style.opacity = chromeOut.toFixed(4);
        topBarRef.current.style.transform = `translate3d(0, ${mix(-14, 0, chromeOut).toFixed(2)}px, 0)`;
      }
      if (bottomBarRef.current) {
        bottomBarRef.current.style.opacity = chromeOut.toFixed(4);
        bottomBarRef.current.style.transform = `translate3d(0, ${mix(14, 0, chromeOut).toFixed(2)}px, 0)`;
      }

      // 1. Open folder glides smoothly up from below the red line, catching all 9 returning tiles, then closes shut
      const folderReturnIn = smoothstep(range(t, 0.0, 0.42));
      const folderRise = easeInOutCubic(range(t, 0.16, 1.48));
      const hinge = 1 - smoothstep(range(t, 1.32, 1.74));
      const folderFadeEnd = 1 - smoothstep(range(t, 1.68, 1.95));

      const folderY = mix(176, -34, folderRise);
      const folderScale = mix(0.86, 0.98, folderRise);
      const folderAnchorTransform = `translate3d(0, ${folderY.toFixed(2)}px, 0) scale(${folderScale.toFixed(4)})`;
      const folderOpStr = (folderReturnIn * folderFadeEnd).toFixed(4);

      if (folderRearAnchorRef.current) {
        folderRearAnchorRef.current.style.opacity = folderOpStr;
        folderRearAnchorRef.current.style.transform = folderAnchorTransform;
      }
      if (folderFrontAnchorRef.current) {
        folderFrontAnchorRef.current.style.opacity = folderOpStr;
        folderFrontAnchorRef.current.style.transform = folderAnchorTransform;
      }

      if (folderRearRef.current) {
        const rearRotX = 5 * hinge;
        const rearLift = -10 * hinge;
        folderRearRef.current.style.opacity = (0.9 + 0.1 * hinge).toFixed(4);
        folderRearRef.current.style.transform = `perspective(1200px) translate3d(0, ${rearLift.toFixed(2)}px, 0) rotateX(${rearRotX.toFixed(2)}deg)`;
      }

      // Resting 5-print fan glides softly back up inside pocket as the last tiles tuck home
      const fanBack = smoothstep(range(t, 1.24, 1.64));
      if (folderFanRef.current) {
        folderFanRef.current.style.opacity = fanBack.toFixed(4);
        folderFanRef.current.style.transform = `translate3d(0, ${(36 * (1 - fanBack)).toFixed(2)}px, 0)`;
      }

      const frontRotX = -16 * hinge;
      const frontScaleX = mix(1, 0.985, hinge);
      const frontY = 4 * hinge;
      const frontTransform = `perspective(1200px) translate3d(0, ${frontY.toFixed(2)}px, 0) rotateX(${frontRotX.toFixed(2)}deg) scaleX(${frontScaleX.toFixed(4)})`;

      if (folderFrontRef.current) {
        folderFrontRef.current.style.transform = frontTransform;
      }
      if (folderRimRef.current) {
        folderRimRef.current.style.transform = frontTransform;
        folderRimRef.current.style.opacity = (0.72 + 0.28 * hinge).toFixed(4);
      }
      if (folderSheenRef.current) {
        folderSheenRef.current.style.opacity = (hinge * 0.2).toFixed(4);
      }

      // 2. All 9 tiles return in reverse order (bottom row tucks first, middle next, top row last)
      for (let i = 0; i < total; i++) {
        const el = cardSlotRefs.current[i];
        const slot = slots[i];
        if (!el || !slot) continue;

        const row = Math.floor(i / cols);
        const col = i % cols;
        const delay = (rows - 1 - row) * 0.14 + col * 0.045;
        const ret = smoothstep(range(t, 0.12 + delay, 1.12 + delay));
        const p = 1 - ret; // 1 (settled grid) -> 0 (tucked inside folder)
        const vis = 1 - smoothstep(range(t, 0.96 + delay, 1.18 + delay));

        const startX = folderCx + (col - 1) * 20;
        const startY = folderMouthY + folderY - 10 + row * 6;

        const dx = (startX - slot.cx) * (1 - p);
        const dy = (startY - slot.cy) * (1 - p);
        const size = mix(0.36, 1, p);
        const angle =
          (col - 1) * 16 * Math.sin(Math.PI * p) +
          (row - 1) * 2 * Math.sin(Math.PI * p);

        el.style.opacity = vis.toFixed(4);
        el.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) rotate(${angle.toFixed(2)}deg) scale(${size.toFixed(4)})`;
      }

      // 3. Backdrop dissolves cleanly after the folder closes shut
      const bgFade = 1 - smoothstep(range(t, 1.58, 1.95));
      if (backdropRef.current) {
        backdropRef.current.style.opacity = bgFade.toFixed(4);
      }
      if (spotlightRef.current) {
        spotlightRef.current.style.opacity = (bgFade * 0.85).toFixed(4);
      }
    },
    [cols, rows, total]
  );

  // Trigger the realistic return-to-folder close sequence
  const requestClose = useCallback(
    (afterClose) => {
      if (isClosingRef.current) return;
      isClosingRef.current = true;
      setLightboxIndex(null);

      if (prefersReducedMotion) {
        onClose();
        if (afterClose) afterClose();
        return;
      }

      if (rafRef.current) cancelAnimationFrame(rafRef.current);

      // Measure live 3x3 tile positions right before returning (handles resize)
      measureGeometry();
      setPhase('closing');

      const startTime = performance.now();
      const step = (now) => {
        const elapsed = (now - startTime) / 1000;
        const t = Math.min(CLOSE_DURATION, elapsed);
        paintCloseFrame(t);
        if (t < CLOSE_DURATION) {
          rafRef.current = requestAnimationFrame(step);
        } else {
          rafRef.current = null;
          onClose();
          if (afterClose) afterClose();
        }
      };

      paintCloseFrame(0);
      rafRef.current = requestAnimationFrame(step);
    },
    [measureGeometry, onClose, paintCloseFrame, prefersReducedMotion]
  );

  // Run opening sequence immediately after first layout paint (zero flash)
  useLayoutEffect(() => {
    if (prefersReducedMotion) {
      if (backdropRef.current) backdropRef.current.style.opacity = '1';
      if (spotlightRef.current) spotlightRef.current.style.opacity = '1';
      if (topBarRef.current) topBarRef.current.style.opacity = '1';
      if (bottomBarRef.current) bottomBarRef.current.style.opacity = '1';
      if (folderRearAnchorRef.current) folderRearAnchorRef.current.style.opacity = '0';
      if (folderFrontAnchorRef.current) folderFrontAnchorRef.current.style.opacity = '0';
      cardSlotRefs.current.forEach((el) => {
        if (!el) return;
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      return undefined;
    }

    measureGeometry();
    paintOpenFrame(0);

    const startTime = performance.now();
    const step = (now) => {
      const elapsed = (now - startTime) / 1000;
      const t = Math.min(OPEN_DURATION, elapsed);
      paintOpenFrame(t);
      if (t < OPEN_DURATION) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        rafRef.current = null;
        cardSlotRefs.current.forEach((el) => {
          if (!el) return;
          el.style.opacity = '1';
          el.style.transform = 'none';
        });
        setPhase('open');
      }
    };

    rafRef.current = requestAnimationFrame(step);

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [measureGeometry, paintOpenFrame, prefersReducedMotion]);

  // Re-measure on viewport resize when open
  useEffect(() => {
    const handleResize = () => {
      if (phase === 'open') measureGeometry();
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [measureGeometry, phase]);

  // Lock page scroll & Lenis while modal is open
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

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (lightboxIndex !== null) {
          setLightboxIndex(null);
        } else {
          requestClose();
        }
      } else if (lightboxIndex !== null && e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % total);
      } else if (lightboxIndex !== null && e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + total) % total);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, requestClose, total]);

  const handleInquireClick = (e) => {
    e.preventDefault();
    requestClose(() => {
      setTimeout(() => {
        const el = document.getElementById('booking-calendar');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    });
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

  const isInteractive = phase === 'open';
  const settledOpacity =
    phase === 'closing' ? undefined : prefersReducedMotion || phase === 'open' ? 1 : 0;

  return (
    <div
      ref={backdropRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${displayTitle} sample showcase`}
      data-lenis-prevent
      onClick={() => {
        if (lightboxIndex !== null) setLightboxIndex(null);
        else requestClose();
      }}
      onWheel={(e) => e.stopPropagation()}
      style={{ opacity: settledOpacity }}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#050508]/95 text-[#FDFBF7] overflow-hidden overscroll-contain"
    >
      {/* Hidden responsive clipPath for the modal folder's frosted front flap */}
      <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d={FOLDER_CLIP_PATH} />
          </clipPath>
        </defs>
      </svg>

      {/* Static full-bleed soft-focus service-relevant backdrop matching reference depth */}
      {project.coverImage && (
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
          <img
            src={project.coverImage}
            alt=""
            decoding="async"
            className="w-full h-full object-cover scale-[1.07] blur-[8px] brightness-[0.54] saturate-[1.08]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 85% 75% at 50% 48%, rgba(14, 11, 8, 0.24) 0%, rgba(6, 6, 8, 0.68) 100%)',
            }}
          />
        </div>
      )}

      {/* Warm gold studio spotlight behind the 3x3 showcase */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        style={{
          opacity: settledOpacity,
          background:
            'radial-gradient(760px circle at 50% 48%, rgba(198, 148, 64, 0.17) 0%, rgba(154, 104, 28, 0.06) 44%, transparent 72%)',
        }}
        className="absolute inset-0 pointer-events-none"
      />

      {/* TOP FLOATING HEADER — aligned pixel-for-pixel with the 3x3 grid below */}
      <div
        ref={topBarRef}
        onClick={(e) => e.stopPropagation()}
        style={{
          opacity: settledOpacity,
          width: 'min(740px, 92vw, calc((100dvh - 154px) * 0.94))',
        }}
        className="relative z-40 mx-auto pt-4 sm:pt-5 pb-3 sm:pb-4 flex items-center justify-between gap-3 shrink-0"
      >
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
          {hasTabs ? (
            <div
              role="tablist"
              aria-label="Service showcase categories"
              className="flex items-center gap-2 min-w-0 overflow-x-auto scrollbar-none py-0.5"
            >
              {project.tabs.map((tab) => {
                const TabIcon = TAB_ICONS[tab.iconKey] || Camera;
                const isSelected = tab.id === activeTab?.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setActiveTabId(tab.id);
                      setLightboxIndex(null);
                    }}
                    className={`inline-flex items-center gap-2 pl-1.5 pr-3 sm:pr-3.5 py-1 rounded-full border transition-colors shrink-0 ${
                      isSelected
                        ? 'bg-[#C69440]/18 border-[#C69440] text-[#FDFBF7] shadow-[0_0_20px_rgba(198,148,64,0.18)]'
                        : 'bg-[#121218]/90 border-white/15 text-gray-300 hover:border-[#C69440]/55 hover:text-white'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-[#C69440] text-white'
                          : 'bg-[#1a1a22] border border-white/10 text-[#F5D791]'
                      }`}
                    >
                      <TabIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </span>
                    <span className="text-[11px] sm:text-xs font-display font-bold tracking-tight whitespace-nowrap">
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <>
              <div
                aria-hidden="true"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#121218]/95 border border-[#C69440]/55 shadow-[0_0_24px_rgba(198,148,64,0.2)] flex items-center justify-center shrink-0"
              >
                <ServiceIcon className="w-4 h-4 sm:w-5 sm:h-5 text-[#F5D791]" />
              </div>

              <h2 className="text-[clamp(0.88rem,1.35vw,1.15rem)] font-display font-extrabold text-[#FDFBF7] tracking-tight truncate leading-tight">
                {project.title}
              </h2>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => requestClose()}
          aria-label="Close showcase modal"
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#121218] border border-white/15 text-gray-300 hover:text-white hover:border-[#C69440] hover:bg-[#C69440]/10 inline-flex items-center justify-center transition-colors shrink-0"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* CENTER STAGE: TRUE SIBLING STACKING ORDER (REAR FOLDER z-10 -> 3x3 GRID z-20 -> FRONT FROSTED FLAP z-30) */}
      <div className="relative flex-1 min-h-0 w-full flex items-center justify-center px-4 sm:px-6 py-2">
        {/* LAYER 1 (z-10): COMPACT REAR FOLDER INNER WALL + RETREATING MINI FAN */}
        {!prefersReducedMotion && (
          <div
            ref={folderRearAnchorRef}
            aria-hidden="true"
            style={{
              opacity: 0,
              willChange: isInteractive ? 'auto' : 'transform, opacity',
            }}
            className="pointer-events-none absolute left-1/2 bottom-2 sm:bottom-3 -ml-[138px] sm:-ml-[152px] w-[276px] sm:w-[304px] h-[196px] sm:h-[210px] z-10"
          >
            <div
              ref={folderRearRef}
              style={{
                transformOrigin: '50% 100%',
                background:
                  'linear-gradient(160deg, rgba(160, 129, 79, 0.52) 0%, rgba(56, 44, 28, 0.88) 42%, rgba(16, 15, 14, 0.98) 100%)',
                willChange: isInteractive ? 'auto' : 'transform, opacity',
              }}
              className="absolute inset-x-[2.5%] bottom-1 h-[202px] sm:h-[216px] rounded-[22px] border-[1.5px] border-[#E4BE75]/60 shadow-[0_24px_60px_rgba(0,0,0,0.82)]"
            >
              <div className="absolute inset-[5px] rounded-[18px] border border-[#FFECC6]/15 pointer-events-none" />
            </div>

            <div
              ref={folderFanRef}
              style={{ willChange: isInteractive ? 'auto' : 'transform, opacity' }}
              className="absolute inset-0 pointer-events-none"
            >
              {samples.slice(0, 5).map((sample, slotIdx) => {
                const slot = MINI_FAN_SLOTS[slotIdx] || MINI_FAN_SLOTS[2];
                return (
                  <div
                    key={sample.id || slotIdx}
                    style={{
                      zIndex: slot.z,
                      transformOrigin: '50% 92%',
                      transform: `translate3d(${slot.x}px, ${slot.y}px, 0) rotate(${slot.rot}deg) scale(${slot.scale})`,
                    }}
                    className="absolute left-1/2 bottom-[74px] sm:bottom-[80px] w-[96px] sm:w-[106px] h-[134px] sm:h-[148px] -ml-[48px] sm:-ml-[53px] rounded-lg overflow-hidden bg-[#0e0e13] border border-[#FDFBF7]/30 shadow-[0_12px_26px_rgba(0,0,0,0.65)]"
                  >
                    <img
                      src={sample.image}
                      alt=""
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* LAYER 2 (z-20): BALANCED SLIGHTLY-PORTRAIT 3x3 GRID */}
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            width: 'min(740px, 92vw, calc((100dvh - 154px) * 0.94))',
          }}
          className={`relative z-20 mx-auto grid grid-cols-3 gap-2.5 sm:gap-2 ${isInteractive ? '' : 'pointer-events-none'
            }`}
        >
          {samples.map((sample, idx) => {
            const row = Math.floor(idx / cols);
            const col = idx % cols;
            // Lower rows sit behind higher rows while soaring out, matching reference animation.js
            const tileZ = (rows - row) * 4 + col;
            return (
              <div
                key={sample.id || idx}
                ref={(el) => {
                  cardSlotRefs.current[idx] = el;
                }}
                style={{
                  opacity: settledOpacity,
                  zIndex: tileZ,
                  willChange: isInteractive ? 'auto' : 'transform, opacity',
                }}
                className="relative"
              >
                <button
                  type="button"
                  disabled={!isInteractive}
                  onClick={() => isInteractive && setLightboxIndex(idx)}
                  aria-label={`View ${sample.title} full screen`}
                  className="group relative block w-full aspect-[10/10.8] rounded-none overflow-hidden bg-[#111116] border border-[#F7E5BE]/25 hover:border-[#C69440] transition-[transform,border-color] duration-300 ease-out hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C69440] shadow-[0_16px_40px_rgba(0,0,0,0.68)]"
                >
                  <img
                    src={sample.image}
                    alt={sample.title}
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </button>
              </div>
            );
          })}
        </div>

        {/* LAYER 3 (z-30): COMPACT FRONT FROSTED GLASS FLAP + SPECULAR RIM */}
        {!prefersReducedMotion && (
          <div
            ref={folderFrontAnchorRef}
            aria-hidden="true"
            style={{
              opacity: 0,
              willChange: isInteractive ? 'auto' : 'transform, opacity',
            }}
            className="pointer-events-none absolute left-1/2 bottom-2 sm:bottom-3 -ml-[138px] sm:-ml-[152px] w-[276px] sm:w-[304px] h-[196px] sm:h-[210px] z-30"
          >
            <div
              ref={folderFrontRef}
              style={{
                transformOrigin: '50% 100%',
                clipPath: `url(#${clipId})`,
                WebkitClipPath: `url(#${clipId})`,
                background:
                  'linear-gradient(180deg, rgba(24, 20, 15, 0.72) 0%, rgba(16, 14, 12, 0.86) 36%, rgba(10, 10, 14, 0.95) 68%, rgba(7, 7, 10, 0.99) 100%)',
                backdropFilter: 'blur(26px) saturate(150%)',
                WebkitBackdropFilter: 'blur(26px) saturate(150%)',
                willChange: isInteractive ? 'auto' : 'transform',
              }}
              className="absolute inset-x-0 bottom-0 h-[188px] sm:h-[200px] flex flex-col justify-between px-4 sm:px-5 pt-2.5 pb-3"
            >
              {/* Diagonal glass opening light sweep */}
              <div
                ref={folderSheenRef}
                style={{
                  opacity: 0,
                  background:
                    'linear-gradient(132deg, #F2D7A0 0%, #79623D 30%, rgba(0, 0, 0, 0) 56%, #BD9548 100%)',
                }}
                className="absolute inset-0 pointer-events-none"
              />

              <div className="relative z-10 flex items-center gap-1.5 pt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C69440] shrink-0" />
                <span className="text-[9.5px] font-mono font-bold uppercase tracking-wider text-[#F5D791]">
                  {dossierNum} · {total} Samples
                </span>
              </div>

              <div className="h-3" />

              <div className="relative z-10 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[9.5px] font-bold uppercase tracking-wider text-[#C69440] font-mono truncate">
                    {displayCategory}
                  </span>
                  {project.isConcept && (
                    <span className="text-[9px] font-semibold px-2 py-0.5 rounded-full bg-[#C69440]/18 text-[#F5D791] border border-[#C69440]/35 shrink-0">
                      Concept
                    </span>
                  )}
                </div>

                <div className="text-base sm:text-lg font-display font-extrabold text-[#FDFBF7] tracking-tight leading-tight truncate">
                  {displayTitle}
                </div>

                <ul className="space-y-0.5">
                  {highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-1.5 text-[11px] text-gray-100 leading-snug"
                    >
                      <span className="w-3.5 h-3.5 rounded-full border border-[#C69440]/65 bg-[#C69440]/12 text-[#F5D791] inline-flex items-center justify-center shrink-0">
                        <ChevronRight className="w-2.5 h-2.5" />
                      </span>
                      <span className="truncate">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-1.5 mt-1 border-t border-white/[0.12] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1">
                    {swatches.slice(0, 5).map((hex, i) => (
                      <span
                        key={`${hex}-${i}`}
                        className="w-2.5 h-2.5 rounded-[3px] border border-white/25"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#F5D791] shrink-0">
                    <span>Open Folder</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </div>

            <svg
              ref={folderRimRef}
              style={{
                transformOrigin: '50% 100%',
                willChange: isInteractive ? 'auto' : 'transform, opacity',
              }}
              className="absolute inset-x-0 bottom-0 w-full h-[188px] sm:h-[200px] pointer-events-none"
              viewBox="0 0 360 250"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id={rimId} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFF2D6" stopOpacity="0.82" />
                  <stop offset="30%" stopColor="#D9B36B" stopOpacity="0.68" />
                  <stop offset="70%" stopColor="#C69440" stopOpacity="0.34" />
                  <stop offset="100%" stopColor="#F5D791" stopOpacity="0.52" />
                </linearGradient>
              </defs>
              <path
                d={FOLDER_RIM_PATH}
                fill="none"
                stroke={`url(#${rimId})`}
                strokeWidth="1.6"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>
        )}
      </div>

      {/* BOTTOM FLOATING BAR */}
      <div
        ref={bottomBarRef}
        onClick={(e) => e.stopPropagation()}
        style={{ opacity: settledOpacity }}
        className="relative z-40 w-full max-w-[1040px] mx-auto px-4 sm:px-8 pt-2 pb-4 sm:pb-5 flex items-center justify-end shrink-0"
      >
        <a
          href="#booking-calendar"
          onClick={handleInquireClick}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-extrabold text-white bg-[#C69440] hover:bg-[#d19f4b] transition-[transform,background-color] duration-200 hover:scale-[1.02] active:scale-[0.98]"
        >
          <span>Inquire About Similar Project</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-white" />
        </a>
      </div>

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
            className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center p-4 sm:p-8"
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
                        : {
                          opacity: 1,
                          scale: 1,
                          transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1] },
                        }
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
    </div>
  );
}
