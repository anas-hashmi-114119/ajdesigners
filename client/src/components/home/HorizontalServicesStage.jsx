import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  useScroll,
  useMotionValueEvent,
  useReducedMotion,
} from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  X,
  CheckCircle2,
  Zap,
  Smartphone,
  Layers,
  Palette,
  Share2,
  Target,
  Camera,
} from 'lucide-react';

const SERVICES_DATA = [
  {
    id: '06',
    slug: 'ai-product-photography-brand-identity',
    number: '06',
    categoryLabel: 'SERVICE 06 • AI PRODUCT PHOTOGRAPHY & BRAND IDENTITY',
    title: 'AI Product Photography & Brand Identity',
    shortDescription:
      'Turn your products into premium visuals and build a brand worth remembering.',
    startingPrice: 'From $299 / 5 Images · Logo from $399',
    billingType: 'One-time projects',
    ctaLabel: 'Explore Product & Branding Services',
    image:
      '/showcase/portfolio/01-product-branding.jpg',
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
        tabSubPrice: 'From $299 / 5 images',
        headline: 'One Product, Endless Possibilities.',
        startingPrice: 'From $299 / 5 Images',
        billingType: 'Package',
        icon: Camera,
        summary:
          'Transform your product photos into premium, realistic studio and lifestyle visuals — without a traditional photoshoot.',
        idealFor:
          'Ideal for e-commerce, skincare, beauty, lifestyle & consumer brands.',
        priceDisplay: '$299',
        priceSub: '5 premium images',
        modalCta: 'Start Your Project',
        deliverables: [
          { title: '5 premium AI-powered product images' },
          { title: 'Realistic studio & lifestyle scenes' },
          { title: 'Careful product and packaging matching' },
          { title: 'Professional lighting & color grading' },
          { title: 'High-resolution, ready-to-use images' },
        ],
      },
      {
        key: 'brand-identity',
        tabLabel: 'Logo & Brand Identity',
        tabSubPrice: 'From $399',
        headline: 'Build a Brand Worth Remembering.',
        startingPrice: 'Logo from $399 · Identity from $1,299',
        billingType: 'Project',
        icon: Palette,
        summary:
          'A distinctive visual identity that reflects your business, connects with your audience, and sets you apart.',
        modalCta: 'Build Your Brand',
        packages: [
          {
            name: 'Logo Design',
            price: 'From $399',
            items: [
              'Custom logo design',
              'Logo variations',
              'Professional file formats',
            ],
          },
          {
            name: 'Complete Brand Identity',
            price: 'From $1,299',
            items: [
              'Custom logo system',
              'Brand color palette',
              'Typography system',
              'Visual brand elements',
              'Brand guidelines',
            ],
          },
        ],
        deliverables: [],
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
      ' Creator-style video ads designed to capture attention, showcase your products, and inspire action.',
    startingPrice: 'Starting at $499 / 3 Videos',
    billingType: 'One-time project',
    ctaLabel: 'Explore AI Video Ads',
    image:
      '/showcase/portfolio/03-ai-ugc-ads.jpg',
    overlayType: 'ugc',
    overlayBadge: 'AI Presenter Ads',
    overlaySub: '3-Ad Creative Pack',
    icon: Zap,
    typeBadge: 'Ad Creatives',
    idealFor:
      'Ideal for e-commerce, DTC and consumer brands.',
    modalHeadline: 'Stop the Scroll, Make Your Product the Star.',
    priceDisplay: '$499',
    priceSub: '3 video ads · One-time project',
    modalCta: 'Start Your Project',
    plainSummary:
      'Engaging creator-style video ads featuring realistic AI presenters, compelling hooks, and product-focused storytelling — without a traditional video shoot.',
    disclosure:
      'Videos feature AI-generated presenters, not actual customer testimonials.',
    deliverables: [
      { title: '3 professionally produced AI UGC-style video ads' },
      { title: 'Realistic AI presenters' },
      { title: 'Custom hooks & ad scripts' },
      { title: 'Product-focused storytelling' },
      { title: 'Professional editing & on-screen captions' },
      { title: 'Ad-ready vertical and feed formats' },
    ],
  },
  {
    id: '02',
    slug: 'ai-content-creation',
    number: '02',
    categoryLabel: 'SERVICE 02 • AI CONTENT CREATION',
    title: 'AI Content Creation',
    shortDescription:
      'Fresh, premium visuals that keep your brand consistent, relevant, and impossible to ignore.',
    startingPrice: 'Starting at $399/month',
    billingType: 'Monthly',
    ctaLabel: 'Explore AI Content',
    image:
      '/showcase/portfolio/02-ai-content.jpg',
    overlayType: 'ai-content',
    overlayBadge: 'Brand-Matched AI',
    overlaySub: 'Visual Content Engine',
    icon: Layers,
    typeBadge: 'AI Visuals',
    idealFor:
      'Ideal for growing brands, businesses and marketing agencies needing consistent creative content.',
    modalTitle: 'AI-Powered Content Creation',
    modalHeadline: 'Fresh Content, Stronger Brand Presence.',
    priceDisplay: '$399',
    priceSub: 'Per month',
    modalCta: 'Start Your Project',
    plainSummary:
      'Keep your brand visually consistent with premium AI-powered content, professionally designed around your audience, identity, and marketing goals.',
    deliverables: [
      { title: 'Custom monthly AI-powered visuals' },
      { title: 'Branded social media creatives' },
      { title: 'Promotional & campaign graphics' },
      { title: 'Creative direction tailored to your brand' },
      { title: 'Professional design refinement & retouching' },
      { title: 'High-resolution, platform-ready files' },
    ],
  },
  {
    id: '03',
    slug: 'social-media-management',
    number: '03',
    categoryLabel: 'SERVICE 03 • SOCIAL MEDIA MANAGEMENT',
    title: 'Social Media Management',
    shortDescription:
      'We manage your social media, so you can focus on growing your business.',
    startingPrice: 'Starting at $799/month',
    billingType: 'Monthly',
    ctaLabel: 'Explore Social Management',
    image:
      '/showcase/portfolio/04-social-management.jpg',
    overlayType: 'social-mgmt',
    overlayBadge: 'Consistent Presence',
    overlaySub: 'Planned & Published',
    icon: Share2,
    typeBadge: 'Management',
    idealFor:
      'Ideal for businesses and brands looking for a consistent social media presence without the daily workload.',
    modalHeadline: 'Stay Visible, Stay Consistent, Stay Relevant.',
    priceDisplay: '$799',
    priceSub: 'Per month',
    modalCta: 'Start Your Project',
    plainSummary:
      'From content planning and creative design to publishing and reporting, we keep your social media active, professional, and aligned with your brand.',
    deliverables: [
      { title: 'Monthly content planning & calendar' },
      { title: 'Custom branded social media posts' },
      { title: 'Professional captions & hashtag research' },
      { title: 'Content review & approval' },
      { title: 'Post scheduling & publishing' },
      { title: 'Monthly performance reports' },
    ],
  },
  {
    id: '04',
    slug: 'short-form-video-editing',
    number: '04',
    categoryLabel: 'SERVICE 04 • SHORT-FORM VIDEO EDITING',
    title: 'Short-Form Video Editing',
    shortDescription:
      'Turn raw footage into captivating videos that make every second count.',
    startingPrice: 'Starting at $75/video',
    billingType: 'Per Video / Pack',
    ctaLabel: 'Explore Video Editing',
    image:
      '/showcase/portfolio/05-short-form-editing.jpg',
    overlayType: 'waveform',
    overlayBadge: '9:16 Vertical',
    overlaySub: 'Reels · TikTok · Shorts',
    icon: Smartphone,
    typeBadge: 'Video Editing',
    idealFor:
      'Ideal for content creators, personal brands, businesses and marketing agencies.',
    modalHeadline: 'Your Footage, Our Creative Edge.',
    priceDisplay: '$75',
    priceSub: 'Per video · Monthly packages available',
    modalCta: 'Start Your Project',
    plainSummary:
      'Transform your raw footage into polished, attention-grabbing Reels, TikToks, and YouTube Shorts with professional editing and engaging storytelling.',
    deliverables: [
      { title: 'Professional 9:16 vertical video editing' },
      { title: 'Dynamic cuts & smooth transitions' },
      { title: 'Animated captions & titles' },
      { title: 'Creative B-roll integration' },
      { title: 'Audio cleanup & sound design' },
      { title: 'High-quality, platform-ready exports' },
    ],
  },
  {
    id: '05',
    slug: 'social-media-marketing-strategy',
    number: '05',
    categoryLabel: 'SERVICE 05 • SOCIAL MEDIA MARKETING & STRATEGY',
    title: 'Social Media Marketing & Strategy',
    shortDescription:
      'Stop guessing. Start marketing with a clear strategy built around your brand, audience, and goals.',
    startingPrice: 'Starting at $499/project',
    billingType: 'One-Time / Advisory',
    ctaLabel: 'Explore Marketing Strategy',
    image:
      '/showcase/portfolio/06-marketing-strategy.jpg',
    overlayType: 'strategy',
    overlayBadge: 'Strategic Roadmap',
    overlaySub: 'Research & Content Plan',
    icon: Target,
    typeBadge: 'Strategy',
    idealFor:
      'Ideal for ambitious brands and growing businesses seeking a clear marketing direction.',
    modalHeadline: 'Less Guesswork, Smarter Marketing.',
    priceDisplay: '$499',
    priceSub: 'One-time strategy project',
    modalCta: 'Start Your Project',
    plainSummary:
      'Get a clear, customized marketing roadmap backed by audience research, competitor insights, and creative strategies aligned with your business goals.',
    disclosure:
      'Strategy and consultation only. Ongoing account management and paid ad management are not included.',
    deliverables: [
      { title: 'Social media presence audit' },
      { title: 'Audience & competitor research' },
      { title: 'Brand positioning recommendations' },
      { title: 'Content pillars & creative campaign ideas' },
      { title: 'Actionable content roadmap' },
      { title: 'Strategy documentation & walkthrough session' },
    ],
  },
];

export default function HorizontalServicesStage() {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const progressBarRef = useRef(null);
  const progressPctRef = useRef(null);
  const counterNumRef = useRef(null);
  const counterTitleRef = useRef(null);
  const prevBtnRef = useRef(null);
  const nextBtnRef = useRef(null);
  const activeIndexRef = useRef(0);
  const touchStartXRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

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

  const cardWidth = windowWidth < 640 ? 300 : windowWidth < 1024 ? 350 : 388;
  const cardGap = windowWidth < 640 ? 16 : 28;
  const cardPitch = cardWidth + cardGap;
  const totalTrackTravel = (SERVICES_DATA.length - 1) * cardPitch;

  // Apply continuous 60fps GPU transforms directly on DOM refs (zero React re-renders during scroll)
  const applyScrollProgress = useCallback(
    (latest) => {
      const total = SERVICES_DATA.length;
      const p = Math.min(1, Math.max(0, latest));
      const floatIndex = p * (total - 1);

      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${(-p * totalTrackTravel).toFixed(2)}px, 0, 0)`;
      }

      if (progressBarRef.current) {
        const barScale = 1 / total + p * (1 - 1 / total);
        progressBarRef.current.style.transform = `scaleX(${barScale.toFixed(4)})`;
      }

      for (let idx = 0; idx < total; idx++) {
        const el = cardRefs.current[idx];
        if (!el) continue;

        const d = idx - floatIndex;
        const absD = Math.abs(d);
        const clampedD = Math.max(-2, Math.min(2, d));

        if (prefersReducedMotion) {
          const scale = absD < 0.5 ? 1 : 0.95;
          const opacity = absD < 0.5 ? 1 : 0.6;
          el.style.transform = `scale(${scale})`;
          el.style.opacity = String(opacity);
          el.style.zIndex = absD < 0.5 ? '20' : '10';
        } else {
          const rotate = clampedD * 6;
          const scale =
            absD <= 1
              ? 1.05 - absD * 0.09
              : Math.max(0.85, 0.96 - (absD - 1) * 0.11);
          const opacity =
            absD <= 1
              ? 1 - absD * 0.3
              : Math.max(0.2, 0.7 - (absD - 1) * 0.5);

          el.style.transform = `translate3d(0, 0, 0) rotate(${rotate.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
          el.style.opacity = opacity.toFixed(3);
          el.style.zIndex = absD < 0.5 ? '20' : absD < 1.5 ? '10' : '0';
          el.style.pointerEvents = absD < 1.5 ? 'auto' : 'none';
        }
      }

      const safeIndex = Math.min(total - 1, Math.max(0, Math.round(floatIndex)));
      if (safeIndex !== activeIndexRef.current) {
        activeIndexRef.current = safeIndex;
        const current = SERVICES_DATA[safeIndex];
        if (progressPctRef.current) {
          progressPctRef.current.textContent = `${Math.round(((safeIndex + 1) / total) * 100)}%`;
        }
        if (counterNumRef.current) {
          counterNumRef.current.textContent = String(safeIndex + 1).padStart(2, '0');
        }
        if (counterTitleRef.current) {
          counterTitleRef.current.textContent = current.title;
        }
        if (prevBtnRef.current) {
          const isFirst = safeIndex === 0;
          prevBtnRef.current.disabled = isFirst;
          prevBtnRef.current.className = `p-2.5 rounded-full border transition-colors ${
            isFirst
              ? 'border-white/5 text-gray-600 cursor-not-allowed'
              : 'border-white/10 text-gray-300 hover:text-white hover:bg-white/10 hover:border-white/20 active:scale-95'
          }`;
        }
        if (nextBtnRef.current) {
          const isLast = safeIndex === total - 1;
          nextBtnRef.current.disabled = isLast;
          nextBtnRef.current.className = `p-2.5 rounded-full border transition-colors ${
            isLast
              ? 'border-white/5 text-gray-600 cursor-not-allowed'
              : 'border-white/10 text-gray-300 hover:text-white hover:bg-white/10 hover:border-white/20 active:scale-95'
          }`;
        }
      }
    },
    [prefersReducedMotion, totalTrackTravel]
  );

  useEffect(() => {
    applyScrollProgress(scrollYProgress.get());
  }, [applyScrollProgress, scrollYProgress]);

  useMotionValueEvent(scrollYProgress, 'change', applyScrollProgress);

  const jumpToCard = (index) => {
    const maxIdx = SERVICES_DATA.length - 1;
    const targetIndex = Math.min(maxIdx, Math.max(0, index));
    if (!containerRef.current) return;
    const containerTop = containerRef.current.offsetTop;
    const containerHeight = containerRef.current.offsetHeight;
    const viewportHeight = window.innerHeight;
    const availableScroll = containerHeight - viewportHeight;
    const targetScrollY = containerTop + (targetIndex / maxIdx) * availableScroll;

    if (window.__lenis) {
      window.__lenis.scrollTo(targetScrollY, { immediate: !!prefersReducedMotion });
    } else {
      window.scrollTo({
        top: targetScrollY,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  };

  const handleNext = () => jumpToCard(activeIndexRef.current + 1);
  const handlePrev = () => jumpToCard(activeIndexRef.current - 1);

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
          <div
            ref={trackRef}
            style={{
              paddingLeft: `calc(50vw - ${cardWidth / 2}px)`,
              paddingRight: `calc(50vw - ${cardWidth / 2}px)`,
              willChange: 'transform',
            }}
            className="flex items-center"
          >
            {SERVICES_DATA.map((service, idx) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  onClick={() => openServiceModal(service)}
                  style={{
                    width: `${cardWidth}px`,
                    marginRight: `${cardGap}px`,
                    transformOrigin: 'bottom center',
                    contain: 'layout style paint',
                    willChange: 'transform, opacity',
                  }}
                  className="shrink-0 h-[430px] sm:h-[495px] rounded-3xl bg-[#111116] border border-white/[0.1] hover:border-gold-500/60 transition-colors duration-200 cursor-pointer overflow-hidden flex flex-col justify-between group relative select-none"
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
                      <h3 className="mt-1 text-lg sm:text-xl font-display font-bold text-white group-hover:text-[#C69440] transition-colors leading-snug line-clamp-2">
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
          </div>
        </div>

        {/* 3. Bottom Controls: Progress Bar, Step Counter & Jump Navigation */}
        <div className="max-w-7xl mx-auto w-full flex flex-col sm:flex-row items-center justify-between gap-4 z-20 pt-2 border-t border-white/[0.08]">
          {/* Left: Progress Bar (GPU scaleX, zero layout width changes) */}
          <div className="flex items-center gap-3 w-full sm:w-72">
            <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden relative">
              <div
                ref={progressBarRef}
                className="w-full h-full bg-gradient-to-r from-[#8A5D20] via-[#C69440] to-[#F5D791] rounded-full"
                style={{
                  transformOrigin: 'left center',
                  transform: `scaleX(${(1 / SERVICES_DATA.length).toFixed(4)})`,
                  willChange: 'transform',
                }}
              />
            </div>
            <span
              ref={progressPctRef}
              className="text-xs font-mono text-gray-400 whitespace-nowrap tabular-nums"
            >
              {Math.round((1 / SERVICES_DATA.length) * 100)}%
            </span>
          </div>

          {/* Center: Step Counter */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-white shadow-sm">
              <span ref={counterNumRef} className="text-gold-400">
                01
              </span>{' '}
              / {SERVICES_DATA.length}
            </span>
            <span
              ref={counterTitleRef}
              className="text-xs text-gray-300 font-semibold truncate max-w-[200px] sm:max-w-xs"
            >
              {SERVICES_DATA[0].title}
            </span>
          </div>

          {/* Right: Quick-Jump Navigation Arrows */}
          <div className="flex items-center gap-2">
            <button
              ref={prevBtnRef}
              type="button"
              onClick={handlePrev}
              disabled
              className="p-2.5 rounded-full border transition-colors border-white/5 text-gray-600 cursor-not-allowed"
              aria-label="Previous Service"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              ref={nextBtnRef}
              type="button"
              onClick={handleNext}
              className="p-2.5 rounded-full border transition-colors border-white/10 text-gray-300 hover:text-white hover:bg-white/10 hover:border-white/20 active:scale-95"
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
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setSelectedService(null)}
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            onWheel={(e) => e.stopPropagation()}
            onTouchMove={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-[#121216] border border-white/[0.12] rounded-3xl shadow-[0_24px_80px_rgba(0,0,0,0.85)] flex flex-col max-h-[88vh] overflow-hidden overscroll-contain"
          >
            {/* Top Subtle Gold Accent Line */}
            <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#C69440] to-transparent opacity-80 shrink-0" />

            {/* Clean Header */}
            <div className="px-6 sm:px-8 pt-6 pb-4 flex items-center justify-between gap-4 shrink-0">
              <h3 className="text-xl sm:text-2xl font-display font-bold text-[#FDFBF7] tracking-tight">
                {selectedService.modalTitle || selectedService.title}
              </h3>

              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="p-2 rounded-full bg-white/[0.04] border border-white/[0.1] text-gray-300 hover:text-white hover:border-[#C69440]/50 hover:bg-[#C69440]/10 transition-colors shrink-0"
                aria-label="Close Modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div
              data-lenis-prevent
              className="overflow-y-auto overscroll-contain flex-1 px-6 sm:px-8 pb-6 sm:pb-8 space-y-6"
            >
              {/* Dual-Offer Selector for Service 01 (AI Product Photography & Brand Identity) */}
              {selectedService.isDualOffer && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedService.offers.map((offer) => {
                    const isSelected = offer.key === activeOffer?.key;
                    return (
                      <button
                        key={offer.key}
                        type="button"
                        onClick={() => setActiveOfferKey(offer.key)}
                        className={`px-4 py-3.5 rounded-xl text-left transition-colors border ${isSelected
                          ? 'bg-[#C69440]/[0.08] border-[#C69440] shadow-[0_0_24px_rgba(198,148,64,0.14)]'
                          : 'bg-white/[0.02] border-white/[0.1] hover:border-white/[0.22]'
                          }`}
                      >
                        <span className="block text-sm font-bold text-[#FDFBF7]">
                          {offer.tabLabel}
                        </span>
                        <span
                          className={`block mt-1 text-xs font-medium ${isSelected ? 'text-[#DDA74F]' : 'text-gray-400'
                            }`}
                        >
                          {offer.tabSubPrice}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Catchy Headline + Crisp Description */}
              <div className="space-y-2.5">
                <h4 className="text-lg sm:text-xl font-display font-bold text-[#FDFBF7] leading-snug">
                  {activeOffer ? activeOffer.headline : selectedService.modalHeadline}
                </h4>
                <p className="text-sm sm:text-[15px] text-gray-200 leading-relaxed font-normal">
                  {activeOffer ? activeOffer.summary : selectedService.plainSummary}
                </p>
              </div>

              <div className="border-t border-white/[0.08]" />

              {/* Either Two Tier Packages (Logo & Brand Identity) OR What's Included List */}
              {activeOffer?.packages ? (
                <div className="space-y-6">
                  {activeOffer.packages.map((pkg, pkgIdx) => (
                    <React.Fragment key={pkg.name}>
                      {pkgIdx > 0 && <div className="border-t border-white/[0.08]" />}
                      <div className="space-y-3">
                        <h5 className="text-base font-display font-bold text-[#FDFBF7]">
                          {pkg.name}
                        </h5>
                        <p className="text-sm font-semibold text-[#C69440]">
                          {pkg.price}
                        </p>
                        <ul className="space-y-2 pl-1">
                          {pkg.items.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-center gap-2.5 text-sm sm:text-[15px] text-gray-200"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-[#C69440] shrink-0" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
              ) : (
                <div className="space-y-3.5">
                  <h5 className="text-sm font-semibold text-[#FDFBF7] tracking-wide">
                    What&apos;s Included
                  </h5>
                  <ul className="space-y-3">
                    {(activeOffer ? activeOffer.deliverables : selectedService.deliverables).map(
                      (item) => (
                        <li
                          key={item.title}
                          className="flex items-center gap-3 text-sm sm:text-[15px] text-gray-100"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#C69440] shrink-0" />
                          <span>{item.title}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>
              )}

              {/* Ideal For + Optional Disclosure + Footer CTA */}
              {activeOffer?.packages ? (
                <>
                  <div className="border-t border-white/[0.08]" />
                  <button
                    type="button"
                    onClick={scrollToBooking}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#C69440] hover:bg-[#d19f4b] text-white font-bold text-sm sm:text-base transition-all shadow-[0_10px_28px_rgba(198,148,64,0.28)] hover:scale-[1.01]"
                  >
                    <span>{activeOffer.modalCta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </>
              ) : (
                <>
                  <div className="border-t border-white/[0.08]" />

                  <div className="space-y-4">
                    <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                      {activeOffer ? activeOffer.idealFor : selectedService.idealFor}
                    </p>

                    {!activeOffer && selectedService.disclosure && (
                      <div className="px-4 py-2.5 rounded-xl bg-[#C69440]/[0.07] border border-[#C69440]/25 text-xs sm:text-sm text-gray-300">
                        {selectedService.disclosure}
                      </div>
                    )}

                    <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <span className="block text-xs text-gray-400">Starting from</span>
                        <span className="block text-2xl sm:text-3xl font-display font-extrabold text-[#C69440] leading-tight mt-0.5">
                          {activeOffer ? activeOffer.priceDisplay : selectedService.priceDisplay}
                        </span>
                        <span className="block text-xs text-gray-400 mt-0.5">
                          {activeOffer ? activeOffer.priceSub : selectedService.priceSub}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={scrollToBooking}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#C69440] hover:bg-[#d19f4b] text-white font-bold text-sm transition-all shadow-[0_10px_28px_rgba(198,148,64,0.28)] hover:scale-[1.02]"
                      >
                        <span>{activeOffer ? activeOffer.modalCta : selectedService.modalCta}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
