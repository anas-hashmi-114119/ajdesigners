import React, { useState, useRef, useEffect } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  X,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Smartphone,
  Layers,
  Palette,
  Share2,
  Target,
  Camera,
  Users,
  Check,
  Info,
} from 'lucide-react';

const SERVICES_DATA = [
  {
    id: '06',
    slug: 'ai-product-photography-brand-identity',
    number: '06',
    categoryLabel: 'SERVICE 06 • AI PRODUCT PHOTOGRAPHY & BRAND IDENTITY',
    title: 'AI Product Photography & Brand Identity',
    shortDescription:
      'Transform a single clear product image into stunning AI-powered visuals, or build a distinctive identity through modern logo design and complete branding.',
    startingPrice: 'From $299 / 5 Images · Logo from $399',
    billingType: 'One-time projects',
    ctaLabel: 'Explore Product & Branding Services',
    image:
      'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=1200&q=80',
    overlayType: 'dual-offer',
    overlayBadge: '2 Core Offers',
    overlaySub: 'Product Photos & Identity',
    icon: Palette,
    typeBadge: 'Visual & Brand',
    isDualOffer: true,
    offers: [
      {
        key: 'product-photo',
        tabLabel: 'AI Product Photography',
        headline: 'One Product Photo. Endless Creative Possibilities.',
        startingPrice: 'From $299 / 5 Images',
        billingType: 'Package',
        icon: Camera,
        summary:
          'Turn one clear product photo into realistic studio-inspired visuals across curated scenes, lighting setups, and lifestyle contexts—while preserving your exact product shape, label, packaging, and branding.',
        idealFor:
          'E-commerce, beauty, skincare, food & beverage, and DTC brands launching or refreshing product catalogs.',
        deliverables: [
          {
            title: 'Single-Photo to Studio Scene Generation',
            desc: 'Transform one clean product image into multiple studio-inspired and lifestyle environments.',
          },
          {
            title: 'Exact Label & Packaging Preservation',
            desc: 'Careful art direction and compositing so your typography, logo, and proportions stay accurate.',
          },
          {
            title: 'Multi-Format E-commerce & Ad Exports',
            desc: 'High-resolution crops sized for product pages, social feeds, and digital ads.',
          },
          {
            title: 'Lighting & Color Consistency',
            desc: 'Cohesive shadows, reflections, and color grading across your entire pack.',
          },
        ],
      },
      {
        key: 'brand-identity',
        tabLabel: 'Logo Design & Brand Identity',
        headline: 'Built to Be Recognized. Designed to Be Remembered.',
        startingPrice: 'Logo from $399 · Identity from $1,299',
        billingType: 'Project',
        icon: Palette,
        summary:
          'A complete, tailored identity engagement kicked off through a dedicated creative brief—covering custom logo design or modernization, color and typography systems, brand guidelines, and real-world mockups.',
        idealFor:
          'New brands launching with authority and established businesses ready for a cohesive visual refresh.',
        deliverables: [
          {
            title: 'Dedicated Creative Brief & Direction',
            desc: 'Structured brand discovery brief to align on positioning, audience, and visual tone.',
          },
          {
            title: 'Custom Logo Design or Modernization',
            desc: 'Primary mark, secondary lockups, and icon/monogram variations delivered in vector formats.',
          },
          {
            title: 'Visual System & Brand Guidelines',
            desc: 'Defined color palette, typography hierarchy, and clear usage rules for consistency.',
          },
          {
            title: 'Brand Mockups & Launch Kit',
            desc: 'Realistic packaging, social, and collateral mockups plus clean master files.',
          },
        ],
      },
    ],
    idealFor:
      'Product-led e-commerce, beauty, lifestyle, and growing businesses building a standout visual presence.',
    plainSummary:
      'Service 06 brings together two distinct creative offers: AI Product Photography (turning a single product photo into studio-inspired visuals) and Logo Design & Brand Identity (custom logos, visual systems, guidelines, and mockups).',
    deliverables: [],
  },
  {
    id: '01',
    slug: 'ai-ugc-video-ads',
    number: '01',
    categoryLabel: 'SERVICE 01 • AI UGC-STYLE VIDEO ADS',
    title: 'AI UGC-Style Video Ads',
    shortDescription:
      'Scroll-stopping AI-powered video ads with compelling hooks, realistic presenters, and creative storytelling built for modern social platforms.',
    startingPrice: 'Starting at $499 / 3 Videos',
    billingType: 'One-time project',
    ctaLabel: 'Explore AI Video Ads',
    image:
      'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80',
    overlayType: 'ugc',
    overlayBadge: 'AI Presenter Ads',
    overlaySub: '3-Ad Creative Pack',
    icon: Zap,
    typeBadge: 'Ad Creatives',
    idealFor:
      'E-commerce, DTC, and consumer brands testing fresh paid social video concepts.',
    plainSummary:
      'We script, generate, and edit AI presenter-led video ads built for social feeds. Every creative is structured around clear opening hooks, product storytelling, and clean captions—explicitly framed as AI presenters/creatives and never represented as genuine customer testimonials.',
    disclosure:
      'Clearly framed as AI presenters and AI-assisted creatives; never represented as genuine customer testimonials.',
    deliverables: [
      {
        title: '3 Ad-Ready AI UGC-Style Video Creatives',
        desc: 'Vertical 9:16 (and feed-ready) edits featuring AI presenters, product callouts, and clear calls to action.',
      },
      {
        title: 'Hook & Script Development',
        desc: 'Structured opening hooks and benefit-focused scripts tailored to your target audience.',
      },
      {
        title: 'On-Screen Captions & Pacing',
        desc: 'Readable, brand-matched captions and rhythmic editing suited for sound-on and sound-off viewing.',
      },
      {
        title: 'Ad-Ready Exports',
        desc: 'Delivered in platform-ready formats for Meta, TikTok, and YouTube Shorts.',
      },
    ],
  },
  {
    id: '02',
    slug: 'ai-content-creation',
    number: '02',
    categoryLabel: 'SERVICE 02 • AI CONTENT CREATION',
    title: 'AI Content Creation',
    shortDescription:
      'Premium AI-assisted visuals, branded social content, and digital creatives designed to make your business instantly recognizable.',
    startingPrice: 'Starting at $399/month',
    billingType: 'Monthly',
    ctaLabel: 'Explore AI Content',
    image:
      'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1200&q=80',
    overlayType: 'ai-content',
    overlayBadge: 'Brand-Matched AI',
    overlaySub: 'Visual Content Engine',
    icon: Layers,
    typeBadge: 'AI Visuals',
    idealFor:
      'Brands and marketing teams needing a steady stream of on-brand social visuals and campaign imagery.',
    plainSummary:
      'We combine generative AI workflows with human art direction to produce cohesive, distinctive visuals tailored to your brand palette, tone, and audience—keeping your feeds and campaigns visually consistent every month.',
    deliverables: [
      {
        title: 'Custom Monthly Visual Asset Pack',
        desc: 'Art-directed AI imagery, editorial scenes, and branded graphics aligned with your visual style.',
      },
      {
        title: 'Carousel & Feed Visuals',
        desc: 'Multi-slide graphics and standalone visuals sized for Instagram, LinkedIn, and Facebook.',
      },
      {
        title: 'Human Art Direction & Retouching',
        desc: 'Every asset is reviewed, refined, and color-balanced so it feels cohesive and intentional.',
      },
      {
        title: 'Platform-Ready File Exports',
        desc: 'Clean, high-resolution exports organized for immediate publishing.',
      },
    ],
  },
  {
    id: '03',
    slug: 'social-media-management',
    number: '03',
    categoryLabel: 'SERVICE 03 • SOCIAL MEDIA MANAGEMENT',
    title: 'Social Media Management',
    shortDescription:
      'From content planning to publishing and performance reporting, we manage your social presence while you focus on your business.',
    startingPrice: 'Starting at $799/month',
    billingType: 'Monthly',
    ctaLabel: 'Explore Social Management',
    image:
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    overlayType: 'social-mgmt',
    overlayBadge: 'Consistent Presence',
    overlaySub: 'Planned & Published',
    icon: Share2,
    typeBadge: 'Management',
    idealFor:
      'Growing businesses and product brands wanting reliable, consistent social publishing without daily manual work.',
    plainSummary:
      'We manage your ongoing organic social presence end-to-end—from monthly content calendars and copywriting to visual design and scheduled publishing—so your brand shows up consistently with a unified voice.',
    deliverables: [
      {
        title: 'Monthly Content Calendar & Planning',
        desc: 'Organized publishing schedule mapped to your launches, seasonal moments, and brand pillars.',
      },
      {
        title: 'Branded Posts, Captions & Scheduling',
        desc: 'Platform-appropriate copy, hashtags, and visuals scheduled cleanly across your core channels.',
      },
      {
        title: 'Simple Review & Approval Workflow',
        desc: 'Preview upcoming content batches in advance with straightforward feedback and revisions.',
      },
      {
        title: 'Monthly Summary & Content Review',
        desc: 'Clear monthly recap of published content, engagement trends, and next-month adjustments.',
      },
    ],
  },
  {
    id: '04',
    slug: 'short-form-video-editing',
    number: '04',
    categoryLabel: 'SERVICE 04 • SHORT-FORM VIDEO EDITING',
    title: 'Short-Form Video Editing',
    shortDescription:
      'Turn your footage into attention-grabbing Reels, TikToks, and YouTube Shorts with engaging edits, captions, and motion graphics.',
    startingPrice: 'Starting at $75/video',
    billingType: 'Per Video / Pack',
    ctaLabel: 'Explore Video Editing',
    image:
      'https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=1200&q=80',
    overlayType: 'waveform',
    overlayBadge: '9:16 Vertical',
    overlaySub: 'Reels · TikTok · Shorts',
    icon: Smartphone,
    typeBadge: 'Video Editing',
    idealFor:
      'Founders, creators, and brands with raw footage who want crisp, engaging vertical edits.',
    plainSummary:
      'Send us your raw clips and we turn them into clean, engaging 9:16 vertical videos built for Instagram Reels, TikTok, and YouTube Shorts—complete with tight pacing, dynamic captions, and balanced audio.',
    deliverables: [
      {
        title: '9:16 Vertical Video Editing',
        desc: 'Clean cuts, rhythmic pacing, B-roll integration, and smooth visual transitions.',
      },
      {
        title: 'Animated Captions & Titles',
        desc: 'Custom-styled subtitles and hook text overlays designed for mobile readability.',
      },
      {
        title: 'Audio Cleanup & Sound Design',
        desc: 'Voice clarity balancing, background music mixing, and subtle SFX accents.',
      },
      {
        title: 'Flexible Per-Video or Retainer Delivery',
        desc: 'Order single edits or set up a recurring monthly cadence for steady output.',
      },
    ],
  },
  {
    id: '05',
    slug: 'social-media-marketing-strategy',
    number: '05',
    categoryLabel: 'SERVICE 05 • SOCIAL MEDIA MARKETING & STRATEGY',
    title: 'Social Media Marketing & Strategy',
    shortDescription:
      'Audience-focused strategies, content research, and campaign ideas designed to give your brand a clearer path forward.',
    startingPrice: 'Starting at $499/project',
    billingType: 'One-Time / Advisory',
    ctaLabel: 'Explore Marketing Strategy',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    overlayType: 'strategy',
    overlayBadge: 'Strategic Roadmap',
    overlaySub: 'Research & Content Plan',
    icon: Target,
    typeBadge: 'Strategy',
    idealFor:
      'Brands and growing businesses seeking clear creative direction before scaling content production.',
    plainSummary:
      'We audit your current channels, research your target audience and category positioning, and deliver an actionable creative strategy and content roadmap tailored to your business goals.',
    disclosure:
      'One-time strategy engagement; does not automatically include ongoing paid ad campaign management.',
    deliverables: [
      {
        title: 'Audience & Channel Positioning Audit',
        desc: 'Review of your current social presence, messaging clarity, and competitor landscape.',
      },
      {
        title: 'Core Content Pillars & Creative Angles',
        desc: 'Repeatable content themes, hook frameworks, and format recommendations for your niche.',
      },
      {
        title: 'Actionable 30-to-90 Day Content Plan',
        desc: 'Structured publishing cadence and topic ideas your team or ours can execute immediately.',
      },
      {
        title: 'Strategy Walkthrough & Handoff',
        desc: 'Clear documentation and a walkthrough session to align on priorities.',
      },
    ],
  },
];

export default function HorizontalServicesStage() {
  const containerRef = useRef(null);
  const touchStartXRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [selectedService, setSelectedService] = useState(null);
  const [activeOfferKey, setActiveOfferKey] = useState('product-photo');
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1200
  );

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedService(null);
    };

    if (selectedService) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      if (window.__lenis) {
        window.__lenis.stop();
      }
      window.addEventListener('keydown', handleKeyDown);

      return () => {
        document.body.style.overflow = originalOverflow;
        if (window.__lenis) {
          window.__lenis.start();
        }
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [selectedService]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const clampedProgress = Math.min(1, Math.max(0, latest));
    const rawIndex = Math.round(clampedProgress * (SERVICES_DATA.length - 1));
    const safeIndex = Math.min(SERVICES_DATA.length - 1, Math.max(0, rawIndex));
    setActiveCardIndex((prev) => (prev === safeIndex ? prev : safeIndex));
  });

  const cardWidth = windowWidth < 640 ? 300 : windowWidth < 1024 ? 350 : 388;
  const cardGap = windowWidth < 640 ? 16 : 28;
  const cardPitch = cardWidth + cardGap;
  const totalTrackTravel = (SERVICES_DATA.length - 1) * cardPitch;

  const trackX = useTransform(scrollYProgress, [0, 1], [0, -totalTrackTravel]);

  const jumpToCard = (index) => {
    const maxIdx = SERVICES_DATA.length - 1;
    const targetIndex = Math.min(maxIdx, Math.max(0, index));
    if (!containerRef.current) return;
    const containerTop = containerRef.current.offsetTop;
    const containerHeight = containerRef.current.offsetHeight;
    const viewportHeight = window.innerHeight;
    const availableScroll = containerHeight - viewportHeight;
    const targetScrollY = containerTop + (targetIndex / maxIdx) * availableScroll;

    window.scrollTo({
      top: targetScrollY,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const handleNext = () => jumpToCard(activeCardIndex + 1);
  const handlePrev = () => jumpToCard(activeCardIndex - 1);

  const openServiceModal = (service, initialOfferKey = 'product-photo') => {
    setActiveOfferKey(initialOfferKey);
    setSelectedService(service);
  };

  const handleTrackKeyDown = (e) => {
    if (selectedService) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    }
  };

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const diff = touchStartXRef.current - endX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
    touchStartXRef.current = null;
  };

  const scrollToBooking = () => {
    setSelectedService(null);
    setTimeout(() => {
      const el = document.getElementById('booking-calendar');
      if (el) {
        el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
    }, 80);
  };

  const activeOffer =
    selectedService?.isDualOffer
      ? selectedService.offers.find((o) => o.key === activeOfferKey) ||
        selectedService.offers[0]
      : null;

  return (
    <section
      id="services-section"
      ref={containerRef}
      tabIndex={0}
      onKeyDown={handleTrackKeyDown}
      aria-label="Our Services Carousel"
      className="relative h-[230vh] sm:h-[260vh] bg-[#070709] border-y border-white/[0.08] focus:outline-none"
    >
      {/* Sticky Viewport Stage (Locked in view while scrolling through 01 to 06) */}
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden flex flex-col justify-between py-4 sm:py-8 px-4 sm:px-8 select-none">
        {/* Ambient Stage Lighting (zero-cost radial gradient) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none -z-10"
          style={{
            background:
              'radial-gradient(ellipse 40% 35% at 35% 30%, rgba(198, 147, 65, 0.09) 0%, transparent 70%), radial-gradient(ellipse 40% 35% at 65% 75%, rgba(138, 93, 32, 0.08) 0%, transparent 70%)',
          }}
        />

        {/* 1. Section Header */}
        <div className="max-w-xl mx-auto w-full text-center z-20 mb-2">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-extrabold text-white tracking-tight">
            Our Services
          </h2>
        </div>

        {/* 2. Pinned Horizontal Track Canvas with 3-Card Fanned Orientation */}
        <div
          className="relative w-full my-auto overflow-hidden py-6 z-10"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <motion.div
            style={{
              x: trackX,
              paddingLeft: `calc(50vw - ${cardWidth / 2}px)`,
              paddingRight: `calc(50vw - ${cardWidth / 2}px)`,
            }}
            className="flex items-center will-change-transform"
          >
            {SERVICES_DATA.map((service, idx) => {
              const Icon = service.icon;
              const isCenter = idx === activeCardIndex;
              const isLeftAdjacent = idx === activeCardIndex - 1;
              const isRightAdjacent = idx === activeCardIndex + 1;

              let cardFannedStyle = 'rotate-0 scale-90 opacity-25 z-0';
              if (prefersReducedMotion) {
                cardFannedStyle = isCenter
                  ? 'scale-100 opacity-100 z-20 border-gold-500/60 shadow-glow-gold'
                  : 'scale-95 opacity-60 z-10';
              } else if (isCenter) {
                cardFannedStyle =
                  'rotate-0 scale-105 opacity-100 z-20 border-gold-500/60 shadow-glow-gold hover:scale-[1.08]';
              } else if (isLeftAdjacent) {
                cardFannedStyle =
                  '-rotate-6 hover:rotate-0 scale-[0.96] opacity-70 hover:opacity-100 z-10 hover:scale-105 hover:z-30 hover:border-gold-500/50 hover:shadow-glow-gold';
              } else if (isRightAdjacent) {
                cardFannedStyle =
                  'rotate-6 hover:rotate-0 scale-[0.96] opacity-70 hover:opacity-100 z-10 hover:scale-105 hover:z-30 hover:border-gold-500/50 hover:shadow-glow-gold';
              } else if (idx < activeCardIndex) {
                cardFannedStyle = '-rotate-12 scale-[0.85] opacity-20 z-0 pointer-events-none';
              } else {
                cardFannedStyle = 'rotate-12 scale-[0.85] opacity-20 z-0 pointer-events-none';
              }

              return (
                <div
                  key={service.id}
                  onClick={() => openServiceModal(service)}
                  style={{
                    width: `${cardWidth}px`,
                    marginRight: `${cardGap}px`,
                    transformOrigin: 'bottom center',
                    contain: 'layout style paint',
                  }}
                  className={`shrink-0 h-[430px] sm:h-[495px] rounded-3xl bg-[#111116] border border-white/[0.08] transition-[transform,opacity] duration-300 ease-out cursor-pointer overflow-hidden flex flex-col justify-between group relative select-none transform ${cardFannedStyle}`}
                  data-cursor-text="EXPLORE"
                >
                  {/* TOP VISUAL SHOWCASE CANVAS */}
                  <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-black shrink-0">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="eager"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 opacity-80 group-hover:opacity-95"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111116] via-[#111116]/25 to-transparent" />

                    {/* Top Left: Type Badge */}
                    <div className="absolute top-3.5 left-3.5 z-10 px-3 py-1 rounded-full bg-[#070709]/85 border border-white/10 text-[10px] font-bold uppercase tracking-wider text-white flex items-center gap-1.5 shadow-md">
                      <Icon className="w-3 h-3 text-gold-400" />
                      <span>{service.typeBadge}</span>
                    </div>

                    {/* Top Right: Number Badge (sequential 01..06) */}
                    <div className="absolute top-3.5 right-3.5 z-10">
                      <span className="px-2.5 py-1 rounded-full bg-[#070709]/88 border border-gold-500/30 text-[11px] font-mono font-bold text-gold-400 shadow-md">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    {/* Bottom Visual Pill */}
                    <div className="absolute bottom-3.5 left-3.5 right-3.5 z-10 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#070709]/88 border border-gold-500/30 text-xs shadow-lg">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
                        <span className="font-semibold text-[#FDFBF7] font-mono text-[11px]">
                          {service.overlayBadge}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-gray-300 bg-[#070709]/85 px-2.5 py-1 rounded-lg border border-white/10">
                        {service.billingType}
                      </span>
                    </div>
                  </div>

                  {/* BOTTOM CONTENT BODY */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between bg-[#111116] border-t border-white/[0.06]">
                    <div>
                      <span className="text-[10px] font-semibold text-gold-400 tracking-wider uppercase block font-mono">
                        SERVICE {String(idx + 1).padStart(2, '0')} • {service.typeBadge.toUpperCase()}
                      </span>
                      <h3 className="mt-1 text-lg sm:text-xl font-display font-bold text-white group-hover:text-gold-300 transition-colors leading-snug line-clamp-2">
                        {service.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-gray-300 leading-relaxed line-clamp-2">
                        {service.shortDescription}
                      </p>

                      {/* Service 06 Distinct 2-Offer Quick Selectors */}
                      {service.isDualOffer && (
                        <div className="mt-3 grid grid-cols-2 gap-1.5">
                          {service.offers.map((offer) => (
                            <button
                              key={offer.key}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                openServiceModal(service, offer.key);
                              }}
                              className="text-left px-2.5 py-1.5 rounded-lg bg-[#17161C] hover:bg-gold-500/15 border border-gold-500/25 hover:border-gold-500/60 transition-colors"
                            >
                              <span className="block text-[10px] font-bold text-[#FDFBF7] truncate">
                                {offer.tabLabel}
                              </span>
                              <span className="block text-[9px] font-mono text-gold-400 truncate">
                                {offer.key === 'product-photo' ? 'From $299 / 5 Images' : 'Logo $399 · Brand $1,299'}
                              </span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="pt-3.5 mt-3 border-t border-white/[0.08] flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono text-[11px] font-bold text-[#FDFBF7] truncate">
                        {service.startingPrice}
                      </span>
                      <span className="inline-flex items-center gap-1 text-gold-400 font-semibold group-hover:translate-x-1 transition-transform shrink-0">
                        <span>{service.ctaLabel || 'Explore Service'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* 3. Bottom Controls: Progress Bar, Step Counter & Jump Navigation */}
        <div className="max-w-7xl mx-auto w-full flex flex-col sm:flex-row items-center justify-between gap-4 z-20 pt-2 border-t border-white/[0.08]">
          {/* Left: Progress Bar */}
          <div className="flex items-center gap-3 w-full sm:w-72">
            <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden relative">
              <div
                className="h-full bg-gradient-to-r from-[#8A5D20] via-[#C69440] to-[#F5D791] rounded-full transition-all duration-200"
                style={{
                  width: `${((activeCardIndex + 1) / SERVICES_DATA.length) * 100}%`,
                }}
              />
            </div>
            <span className="text-xs font-mono text-gray-400 whitespace-nowrap">
              {Math.round(((activeCardIndex + 1) / SERVICES_DATA.length) * 100)}%
            </span>
          </div>

          {/* Center: Step Counter */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-white shadow-sm">
              <span className="text-gold-400">{SERVICES_DATA[activeCardIndex].number}</span> /{' '}
              {SERVICES_DATA.length}
            </span>
            <span className="text-xs text-gray-300 font-semibold truncate max-w-[200px] sm:max-w-xs">
              {SERVICES_DATA[activeCardIndex].title}
            </span>
          </div>

          {/* Right: Quick-Jump Navigation Arrows */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              disabled={activeCardIndex === 0}
              className={`p-2.5 rounded-full border transition-all ${
                activeCardIndex === 0
                  ? 'border-white/5 text-gray-600 cursor-not-allowed'
                  : 'border-white/10 text-gray-300 hover:text-white hover:bg-white/10 hover:border-white/20 active:scale-95'
              }`}
              aria-label="Previous Service"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              disabled={activeCardIndex === SERVICES_DATA.length - 1}
              className={`p-2.5 rounded-full border transition-all ${
                activeCardIndex === SERVICES_DATA.length - 1
                  ? 'border-white/5 text-gray-600 cursor-not-allowed'
                  : 'border-white/10 text-gray-300 hover:text-white hover:bg-white/10 hover:border-white/20 active:scale-95'
              }`}
              aria-label="Next Service"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* 4. DETAIL MODAL                                           */}
      {/* ========================================================= */}
      {selectedService && (
        <div
          data-lenis-prevent
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200"
          onClick={() => setSelectedService(null)}
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            onWheel={(e) => e.stopPropagation()}
            onTouchMove={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-[#111116] border border-white/[0.12] rounded-3xl shadow-2xl flex flex-col max-h-[88vh] overflow-hidden overscroll-contain"
          >
            {/* Header Banner */}
            <div className="relative h-40 sm:h-48 w-full overflow-hidden bg-black shrink-0">
              <img
                src={selectedService.image}
                alt={selectedService.title}
                className="w-full h-full object-cover opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111116] via-[#111116]/55 to-black/40" />

              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/70 border border-white/20 text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close Modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-4 left-5 right-5">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-[10px] font-mono font-bold tracking-wider text-gold-400 bg-gold-500/10 px-2.5 py-0.5 rounded-full border border-gold-500/30">
                    {selectedService.categoryLabel}
                  </span>
                  <span className="text-[10px] font-mono text-[#FDFBF7] bg-white/[0.08] px-2.5 py-0.5 rounded-full border border-white/15">
                    {activeOffer ? activeOffer.startingPrice : selectedService.startingPrice}
                  </span>
                  <span className="text-[10px] font-mono text-gray-300 bg-white/[0.06] px-2.5 py-0.5 rounded-full border border-white/10">
                    {activeOffer ? activeOffer.billingType : selectedService.billingType}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-display font-extrabold text-white leading-tight">
                  {selectedService.title}
                </h3>
              </div>
            </div>

            {/* Scrollable Body */}
            <div
              data-lenis-prevent
              className="overflow-y-auto overscroll-contain flex-1 p-5 sm:p-7 space-y-5"
            >
              {/* Dual-Offer Selector for Service 06 */}
              {selectedService.isDualOffer && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-1.5 rounded-2xl bg-[#0B0B0F] border border-white/[0.08]">
                  {selectedService.offers.map((offer) => {
                    const OfferIcon = offer.icon;
                    const isSelected = offer.key === activeOffer?.key;
                    return (
                      <button
                        key={offer.key}
                        type="button"
                        onClick={() => setActiveOfferKey(offer.key)}
                        className={`p-3 rounded-xl text-left transition-all border ${
                          isSelected
                            ? 'bg-[#19171E] border-gold-500/60 shadow-glow-gold'
                            : 'bg-transparent border-transparent hover:bg-white/[0.03]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white">
                            <OfferIcon
                              className={`w-3.5 h-3.5 ${
                                isSelected ? 'text-gold-400' : 'text-gray-400'
                              }`}
                            />
                            {offer.tabLabel}
                          </span>
                          <span className="text-[10px] font-mono text-gold-400 font-semibold">
                            {offer.billingType}
                          </span>
                        </div>
                        <span className="block mt-1 text-[11px] font-mono text-gray-300">
                          {offer.startingPrice}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* What This Service Does For You */}
              <div className="p-4 sm:p-5 rounded-2xl bg-[#181820] border border-white/[0.08]">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-gold-400 mb-2 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-gold-400" />
                  <span>What This Service Does For You</span>
                </h4>

                {activeOffer && (
                  <p className="text-sm sm:text-base font-display font-bold text-[#FDFBF7] mb-1.5">
                    {activeOffer.headline}
                  </p>
                )}

                <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">
                  {activeOffer ? activeOffer.summary : selectedService.plainSummary}
                </p>

                <div className="mt-3 pt-3 border-t border-white/[0.06] flex items-start gap-2 text-[11px] text-gray-300">
                  <Users className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Ideal For:</strong>{' '}
                    {activeOffer ? activeOffer.idealFor : selectedService.idealFor}
                  </span>
                </div>
              </div>

              {/* Service Disclosure (when applicable: e.g., AI UGC / Strategy) */}
              {selectedService.disclosure && (
                <div className="p-3.5 rounded-xl bg-gold-500/10 border border-gold-500/25 flex items-start gap-2.5 text-xs text-gray-200">
                  <Info className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                  <span>{selectedService.disclosure}</span>
                </div>
              )}

              {/* Deliverables & What You Receive */}
              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-300 mb-3 flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-gold-400" />
                  <span>Deliverables &amp; What You Receive</span>
                </h4>
                <div className="grid grid-cols-1 gap-2.5">
                  {(activeOffer ? activeOffer.deliverables : selectedService.deliverables).map(
                    (item, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-start gap-3"
                      >
                        <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                        <div>
                          <h5 className="text-xs sm:text-sm font-bold text-white leading-snug">
                            {item.title}
                          </h5>
                          <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>

            {/* Modal Fixed Footer CTA */}
            <div className="p-4 sm:p-5 border-t border-white/[0.08] bg-[#0E0E14] flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
              <div className="text-[11px] text-gray-400 flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <span>
                  Final deliverables are assigned or licensed per client agreement, subject to AI-generated asset terms and applicable third-party stock/font/audio licenses.
                </span>
              </div>

              <button
                type="button"
                onClick={scrollToBooking}
                className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#C69440] hover:bg-[#d19f4b] text-white font-extrabold text-xs sm:text-sm shadow-glow-gold hover:scale-[1.02] transition-transform"
              >
                <span>Book a Free 30-Minute Creative Call</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
