import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Camera,
  Palette,
  Video,
  Sparkles,
  Share2,
  Scissors,
  Target,
  Check,
  ArrowRight,
} from 'lucide-react';

const PRICING_SERVICES = [
  {
    id: 'ai-product-photography',
    tabLabel: 'AI Product Photography',
    icon: Camera,
    volumeLabel: 'YOUR PRODUCT VOLUME',
    sliderLabel: 'Product images per project',
    min: 5,
    max: 20,
    step: 5,
    defaultVal: 10,
    ticks: [5, 10, 20],
    unitSingular: 'image',
    baseUnitPrice: 60,
    toggle1Label: 'Studio & lifestyle scene variations',
    toggle2Label: 'Multi-format e-commerce & ad crops',
    scopeNote:
      'Turn a single clear product photo into realistic studio and lifestyle scenes with label & packaging quality checks.',
    tiers: [
      {
        name: 'Product Starter',
        price: 299,
        unit: '/project',
        units: 5,
        perUnitText: '$59.80 per image · 1 product',
        desc: 'Ideal for testing fresh studio and lifestyle scenes for a hero SKU.',
        features: [
          '5 AI product images (1 product)',
          'Curated studio & lifestyle scenes',
          'Label & packaging preservation',
          'High-res e-commerce exports',
          '2 revision rounds included',
        ],
      },
      {
        name: 'Product Growth',
        price: 499,
        unit: '/project',
        units: 10,
        perUnitText: '$49.90 per image · 17% saved vs starter',
        badge: 'MOST POPULAR',
        fitBadge: 'BEST FIT',
        highlighted: true,
        desc: '10 studio & lifestyle visuals across up to 2 products.',
        features: [
          '10 AI product images (up to 2 products)',
          'Mixed studio & lifestyle environments',
          'Exact label & packaging quality check',
          'E-commerce + paid social ad crops',
          'Cohesive lighting & color grading',
          '2 revision rounds included',
        ],
      },
      {
        name: 'Brand Campaign',
        price: 899,
        unit: '/project',
        units: 20,
        perUnitText: '$44.95 per image · 25% saved vs starter',
        desc: 'Full campaign visual suite for up to 4 products.',
        features: [
          '20 AI product images (up to 4 products)',
          'Custom campaign art direction',
          'Studio, editorial & lifestyle scenes',
          'Multi-aspect ratio ad exports',
          'Priority production turnaround',
          'Dedicated brand consistency review',
        ],
      },
    ],
  },
  {
    id: 'logo-brand-identity',
    tabLabel: 'Logo & Brand Identity',
    icon: Palette,
    volumeLabel: 'YOUR BRAND SCOPE',
    sliderLabel: 'Identity depth level',
    min: 1,
    max: 3,
    step: 1,
    defaultVal: 2,
    ticks: [1, 2, 3],
    unitSingular: 'tier',
    baseUnitPrice: 1299,
    toggle1Label: 'Include social media templates',
    toggle2Label: 'Include real-world branded mockups',
    scopeNote:
      'Complete, tailored identity systems built through a dedicated creative brief—vector master files included.',
    tiers: [
      {
        name: 'Logo Essentials',
        price: 399,
        unit: '/project',
        units: 1,
        perUnitText: 'One-time logo development',
        desc: 'Clean, modern logo creation or redesign with vector deliverables.',
        features: [
          'Brand discovery questionnaire',
          '2 initial logo directions',
          '1 selected logo refined',
          'Primary & secondary versions',
          '2 revision rounds',
          'Final PNG, PDF & vector SVG files',
        ],
      },
      {
        name: 'Brand Identity Essentials',
        price: 1299,
        unit: '/project',
        units: 2,
        perUnitText: 'Core visual identity system',
        badge: 'MOST POPULAR',
        fitBadge: 'BEST FIT',
        highlighted: true,
        desc: 'Logo system, color palette, typography, guidelines, and mockups.',
        features: [
          'Everything in Logo Essentials',
          'Brand color & contrast system',
          'Typography pairing & hierarchy',
          'Supporting visual elements',
          'Basic brand guidelines PDF',
          '3 branded real-world mockups',
        ],
      },
      {
        name: 'Complete Brand Identity',
        price: 2499,
        unit: '/project',
        units: 3,
        perUnitText: 'Extended brand system & kit',
        desc: 'Full brand direction, guidelines, social templates, and 5 mockups.',
        features: [
          'Brand discovery & creative direction',
          'Complete logo & monogram system',
          'Extended brand guidelines',
          'Supporting patterns & visual assets',
          '6 custom social media templates',
          '5 branded mockups · up to 3 revisions',
        ],
      },
    ],
  },
  {
    id: 'ai-ugc-video-ads',
    tabLabel: 'AI UGC Video Ads',
    icon: Video,
    volumeLabel: 'YOUR AD VOLUME',
    sliderLabel: 'AI video ads per batch',
    min: 3,
    max: 12,
    step: 3,
    defaultVal: 6,
    ticks: [3, 6, 12],
    unitSingular: 'video',
    baseUnitPrice: 166,
    toggle1Label: 'Multiple opening hook variations',
    toggle2Label: 'Platform-ready 9:16 + captions',
    scopeNote:
      'Finished AI presenter-led video ads up to 30 seconds each, with scripting, captions, and 2 revision rounds per batch.',
    tiers: [
      {
        name: 'Launch',
        price: 499,
        unit: '/3 videos',
        units: 3,
        perUnitText: '$166.33 per video ad · One-time',
        desc: 'Test fresh AI presenter hooks and product storytelling.',
        features: [
          '3 AI UGC-style video ads (up to 30s)',
          'Hook & script development',
          'AI presenter & product visuals',
          'Animated on-screen captions',
          '2 revision rounds per batch',
        ],
      },
      {
        name: 'Growth',
        price: 899,
        unit: '/6 videos',
        units: 6,
        perUnitText: '$149.83 per video ad · 10% saved',
        badge: 'MOST POPULAR',
        fitBadge: 'BEST FIT',
        highlighted: true,
        desc: '6 AI video ads with hook variations built for paid social testing.',
        features: [
          '6 AI UGC-style video ads (up to 30s)',
          'Multiple hooks tested per concept',
          'Product callouts & pacing edits',
          'Platform-ready 9:16 exports',
          'Captions & sound balancing',
          '2 revision rounds per batch',
        ],
      },
      {
        name: 'Scale',
        price: 1699,
        unit: '/12 videos',
        units: 12,
        perUnitText: '$141.58 per video ad · 15% saved',
        desc: '12 AI video ads for brands scaling creative testing across channels.',
        features: [
          '12 AI UGC-style video ads (up to 30s)',
          'Full creative hook matrix',
          'Multi-angle product storytelling',
          'Priority production turnaround',
          'Meta, TikTok & Shorts ready exports',
          '2 revision rounds per batch',
        ],
      },
    ],
  },
  {
    id: 'ai-content-creation',
    tabLabel: 'AI Content Creation',
    icon: Sparkles,
    volumeLabel: 'YOUR VISUAL OUTPUT',
    sliderLabel: 'Branded visuals per month',
    min: 8,
    max: 22,
    step: 2,
    defaultVal: 14,
    ticks: [8, 14, 22],
    unitSingular: 'visual',
    baseUnitPrice: 50,
    toggle1Label: 'Carousel & promotional graphics',
    toggle2Label: 'Brand palette & typography lock',
    scopeNote:
      'Unique static branded visuals with human art direction and retouching. Social posting and video production are separate.',
    tiers: [
      {
        name: 'Essential',
        price: 399,
        unit: '/month',
        units: 8,
        perUnitText: '$49.88 per branded visual',
        desc: 'Steady monthly stream of art-directed brand visuals.',
        features: [
          '8 unique branded visuals / month',
          'AI-assisted creative direction',
          'Professional design refinement',
          'Brand color & style alignment',
          'Social-ready high-res exports',
        ],
      },
      {
        name: 'Growth',
        price: 599,
        unit: '/month',
        units: 14,
        perUnitText: '$42.79 per visual · 14% saved',
        badge: 'MOST POPULAR',
        fitBadge: 'BEST FIT',
        highlighted: true,
        desc: '14 branded visuals a month for active social and campaign calendars.',
        features: [
          '14 unique branded visuals / month',
          'Promotional & campaign graphics',
          'Carousel & feed-ready layouts',
          'Human art direction & retouching',
          'Consistent brand adaptation',
          'Organized monthly delivery',
        ],
      },
      {
        name: 'Premium',
        price: 899,
        unit: '/month',
        units: 22,
        perUnitText: '$40.86 per visual · 18% saved',
        desc: '22 branded visuals a month for multi-campaign marketing teams.',
        features: [
          '22 unique branded visuals / month',
          'Multi-campaign visual variations',
          'Editorial & promotional creatives',
          'Priority creative turnaround',
          'Dedicated art-direction review',
          'All source & export formats',
        ],
      },
    ],
  },
  {
    id: 'social-media-management',
    tabLabel: 'Social Management',
    icon: Share2,
    volumeLabel: 'YOUR CHANNEL SCALE',
    sliderLabel: 'Total monthly assets',
    min: 10,
    max: 24,
    step: 2,
    defaultVal: 16,
    ticks: [10, 16, 24],
    unitSingular: 'asset',
    baseUnitPrice: 80,
    toggle1Label: 'Monthly strategy & calendar planning',
    toggle2Label: 'Community support & monthly report',
    scopeNote:
      'All quantities refer to unique deliverables, not cross-posting counts. Short-form editing assumes client-provided footage.',
    tiers: [
      {
        name: 'Essential',
        price: 799,
        unit: '/month',
        units: 10,
        perUnitText: '8 static posts + 2 video edits · 1 platform',
        desc: 'For businesses building a consistent, professional social presence.',
        features: [
          '8 custom static social posts',
          '2 short-form video edits',
          '1 social platform managed',
          'Monthly content calendar',
          'Captions, scheduling & report',
          '1 revision round per asset',
        ],
      },
      {
        name: 'Growth',
        price: 1499,
        unit: '/month',
        units: 16,
        perUnitText: '12 static posts + 4 video edits · 2 platforms',
        badge: 'MOST POPULAR',
        fitBadge: 'BEST FIT',
        highlighted: true,
        desc: 'For brands ready for stronger, multi-platform content output.',
        features: [
          '12 custom static social posts',
          '4 short-form video edits',
          'Up to 2 social platforms',
          'Monthly content strategy & calendar',
          '1 monthly strategy call',
          '2 revision rounds per asset',
        ],
      },
      {
        name: 'Scale',
        price: 2499,
        unit: '/month',
        units: 24,
        perUnitText: '16 static posts + 8 video edits · 3 platforms',
        desc: 'For established brands needing high output and community support.',
        features: [
          '16 custom static social posts',
          '8 short-form video edits',
          'Up to 3 social platforms',
          'Up to 5 hrs community support / mo',
          '2 strategy & review calls / mo',
          'Priority production planning',
        ],
      },
    ],
  },
  {
    id: 'short-form-video-editing',
    tabLabel: 'Short-Form Editing',
    icon: Scissors,
    volumeLabel: 'YOUR EDIT VOLUME',
    sliderLabel: 'Edited shorts per month',
    min: 1,
    max: 16,
    step: 1,
    defaultVal: 8,
    ticks: [1, 8, 16],
    unitSingular: 'video',
    baseUnitPrice: 75,
    toggle1Label: 'Animated captions & hook titles',
    toggle2Label: 'Motion graphics & sound design',
    scopeNote:
      'Editing of client-supplied footage up to 60 seconds per finished video, including 2 revision rounds per video.',
    tiers: [
      {
        name: 'Single Video',
        price: 75,
        unit: '/video',
        units: 1,
        perUnitText: '$75 per edited short · One-time',
        desc: 'Order a single crisp vertical edit from your raw footage.',
        features: [
          '1 edited short (up to 60s)',
          '9:16 Reels, TikTok & Shorts format',
          'Animated captions & transitions',
          'Basic motion graphics & audio mix',
          '2 revision rounds included',
        ],
      },
      {
        name: 'Creator Pack',
        price: 499,
        unit: '/month',
        units: 8,
        perUnitText: '$62.38 per video · 17% saved vs single',
        badge: 'MOST POPULAR',
        fitBadge: 'BEST FIT',
        highlighted: true,
        desc: '8 edited shorts a month for consistent vertical reach.',
        features: [
          '8 edited shorts / month (up to 60s)',
          'Dynamic cuts & hook pacing',
          'Brand-matched animated captions',
          'Sound design & SFX balancing',
          '2 revision rounds per video',
        ],
      },
      {
        name: 'Growth Pack',
        price: 899,
        unit: '/month',
        units: 16,
        perUnitText: '$56.19 per video · 25% saved vs single',
        desc: '16 edited shorts a month for high-frequency creators and brands.',
        features: [
          '16 edited shorts / month (up to 60s)',
          'High-retention editing & transitions',
          'Custom motion graphics & titles',
          'Audio cleanup & music mixing',
          'Priority turnaround & 2 revisions',
        ],
      },
    ],
  },
  {
    id: 'social-media-marketing-strategy',
    tabLabel: 'Marketing Strategy',
    icon: Target,
    volumeLabel: 'YOUR STRATEGY SCOPE',
    sliderLabel: 'Strategy engagement depth',
    min: 1,
    max: 3,
    step: 1,
    defaultVal: 1,
    ticks: [1, 2, 3],
    unitSingular: 'plan',
    baseUnitPrice: 499,
    toggle1Label: 'Competitor & audience research',
    toggle2Label: 'Creative testing recommendations',
    scopeNote:
      'Focused on creative strategy and content direction. Paid media buying and ad spend are not included.',
    tiers: [
      {
        name: '30-Day Growth Blueprint',
        price: 499,
        unit: '/project',
        units: 1,
        perUnitText: 'Audit + 30-day roadmap',
        badge: 'MOST POPULAR',
        fitBadge: 'BEST FIT',
        highlighted: true,
        desc: 'Clear channel audit, competitor research, and 30-day action plan.',
        features: [
          'Review of up to 2 social platforms',
          'Research into up to 3 competitors',
          'Audience & content opportunities',
          'Content pillars & 30-day roadmap',
          '1 strategy consultation call',
        ],
      },
      {
        name: '90-Day Creative Roadmap',
        price: 899,
        unit: '/project',
        units: 2,
        perUnitText: 'Extended strategy + campaign plan',
        desc: '90-day content planning, campaign concepts, and testing matrix.',
        features: [
          'Everything in 30-Day Blueprint',
          '90-day multi-month content plan',
          'Campaign directions & concepts',
          'Structured creative-testing plan',
          'Strategy walkthrough & handoff',
        ],
      },
      {
        name: 'Ongoing Strategy Advisory',
        price: 699,
        unit: '/month',
        units: 3,
        perUnitText: 'Monthly optimization & advisory',
        desc: 'Continuous creative direction with 2 monthly strategy calls.',
        features: [
          '2 monthly strategy calls',
          'Ongoing content recommendations',
          'Monthly performance review',
          'Creative testing iteration',
          'Direct async advisory support',
        ],
      },
    ],
  },
];

export default function PricingPage() {
  const navigate = useNavigate();
  const [activeServiceId, setActiveServiceId] = useState(PRICING_SERVICES[0].id);

  const activeService = useMemo(
    () => PRICING_SERVICES.find((s) => s.id === activeServiceId) || PRICING_SERVICES[0],
    [activeServiceId]
  );

  const [sliderValue, setSliderValue] = useState(PRICING_SERVICES[0].defaultVal);
  const [toggle1, setToggle1] = useState(true);
  const [toggle2, setToggle2] = useState(false);

  const handleSelectService = (svc) => {
    setActiveServiceId(svc.id);
    setSliderValue(svc.defaultVal);
  };

  // Pick the recommended tier based on sliderValue
  const recommendedTier = useMemo(() => {
    const tiers = activeService.tiers;
    if (sliderValue <= tiers[0].units) return tiers[0];
    if (sliderValue <= tiers[1].units) return tiers[1];
    return tiers[2];
  }, [activeService, sliderValue]);

  const effectivePerUnit = (recommendedTier.price / recommendedTier.units).toFixed(
    recommendedTier.price % recommendedTier.units === 0 ? 0 : 2
  );
  const baseTotal = activeService.baseUnitPrice * recommendedTier.units;
  const savedPct =
    baseTotal > recommendedTier.price
      ? Math.round(((baseTotal - recommendedTier.price) / baseTotal) * 100)
      : 0;

  const sliderPercent =
    ((sliderValue - activeService.min) /
      Math.max(1, activeService.max - activeService.min)) *
    100;

  const handleBookOrSelect = (tier) => {
    const params = new URLSearchParams();
    params.set('service', activeService.tabLabel);
    params.set('budget', `$${tier.price.toLocaleString()}${tier.unit} (${tier.name})`);
    params.set(
      'notes',
      `Selected ${activeService.tabLabel} — ${tier.name} ($${tier.price.toLocaleString()}${tier.unit}).\nOptions: ${toggle1 ? activeService.toggle1Label : 'Standard scope'
      }${toggle2 ? `, ${activeService.toggle2Label}` : ''}.`
    );
    navigate(`/contact?${params.toString()}`);
  };

  return (
    <div className="pt-28 pb-24 bg-[#070709] min-h-screen text-gray-100 relative overflow-hidden">
      {/* Subtle Golden Ambient Glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(198, 148, 64, 0.14) 0%, rgba(7, 7, 9, 0) 70%)',
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* MAIN HEADING */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-electric-500/10 border border-electric-500/20 text-electric-400 text-xs font-semibold eyebrow-glow">Transparent USD Pricing</div>


          <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-white">
            Clear Pricing, <span className="block bg-gradient-to-br from-[#FFF6DC] via-[#DFB05A] to-[#9A681C] bg-clip-text text-transparent">Exceptional Creative.</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Explore individual services, choose the creative support you need, <span className='block'> and get a clear understanding of what&apos;s included.</span>
          </p>
        </div>

        {/* 1. SERVICE TABS (PILL SWITCHER LIKE REFERENCE IMAGE 1) */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex flex-wrap lg:flex-nowrap items-center justify-center gap-0.5 xl:gap-1 p-1.5 rounded-3xl lg:rounded-full bg-[#111116] border border-white/[0.08] shadow-xl">
            {PRICING_SERVICES.map((svc) => {
              const Icon = svc.icon;
              const isActive = svc.id === activeService.id;
              return (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => handleSelectService(svc)}
                  className={`inline-flex items-center gap-1 xl:gap-1.5 px-2 xl:px-2.5 py-2 rounded-full text-[10.5px] xl:text-[11px] font-bold whitespace-nowrap transition-all duration-200 ${isActive
                    ? 'bg-[#C69440] text-white shadow-[0_0_20px_rgba(198,148,64,0.35)]'
                    : 'text-gray-300 hover:text-white hover:bg-white/[0.05]'
                    }`}
                >
                  <Icon className={`w-3 h-3 xl:w-3.5 xl:h-3.5 shrink-0 ${isActive ? 'text-white' : 'text-[#C69440]'}`} />
                  <span>{svc.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. INTERACTIVE VOLUME SLIDER + WE RECOMMEND CARD (REFERENCE IMAGE 2) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-12">
          {/* Left Panel: Slider & Toggles */}
          <div className="eyebrow-glow lg:col-span-6 rounded-3xl bg-[#0e0e13] border border-white/[0.08] p-7 sm:p-9 flex flex-col justify-between shadow-2xl">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#C69440] font-bold">
                {activeService.volumeLabel}
              </span>

              <div className="mt-5 flex items-baseline justify-between gap-4">
                <span className="text-sm sm:text-base font-bold text-white">
                  {activeService.sliderLabel}
                </span>
                <span className="text-3xl sm:text-4xl font-display font-extrabold text-[#C69440]">
                  {sliderValue}
                </span>
              </div>

              {/* Range Slider */}
              <div className="mt-4">
                <input
                  type="range"
                  min={activeService.min}
                  max={activeService.max}
                  step={activeService.step}
                  value={sliderValue}
                  onChange={(e) => setSliderValue(Number(e.target.value))}
                  aria-label={activeService.sliderLabel}
                  className="w-full h-1.5 rounded-full appearance-none cursor-pointer accent-[#C69440]"
                  style={{
                    background: `linear-gradient(to right, #C69440 ${sliderPercent}%, rgba(255,255,255,0.12) ${sliderPercent}%)`,
                  }}
                />
                <div className="mt-2 flex items-center justify-between text-[11px] font-mono text-gray-500">
                  {activeService.ticks.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>

              {/* Two Clean Toggle Switches */}
              <div className="mt-7 pt-6 border-t border-white/[0.08] space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs sm:text-sm font-medium text-gray-200">
                    {activeService.toggle1Label}
                  </span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={toggle1}
                    onClick={() => setToggle1((v) => !v)}
                    className={`w-11 h-6 rounded-full p-0.5 transition-colors shrink-0 ${toggle1 ? 'bg-[#C69440]' : 'bg-white/15'
                      }`}
                  >
                    <span
                      className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${toggle1 ? 'translate-x-5' : 'translate-x-0'
                        }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between gap-4 pt-4 border-t border-white/[0.06]">
                  <span className="text-xs sm:text-sm font-medium text-gray-200">
                    {activeService.toggle2Label}
                  </span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={toggle2}
                    onClick={() => setToggle2((v) => !v)}
                    className={`w-11 h-6 rounded-full p-0.5 transition-colors shrink-0 ${toggle2 ? 'bg-[#C69440]' : 'bg-white/15'
                      }`}
                  >
                    <span
                      className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${toggle2 ? 'translate-x-5' : 'translate-x-0'
                        }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            <p className="mt-6 pt-4 border-t border-white/[0.06] text-xs text-gray-400 leading-relaxed">
              {activeService.scopeNote}
            </p>
          </div>

          {/* Right Panel: WE RECOMMEND */}
          <div className="eyebrow-glow lg:col-span-6 rounded-3xl bg-[#111116] border border-[#C69440]/35 p-7 sm:p-9 flex flex-col justify-between shadow-2xl">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#C69440] font-bold">
                WE RECOMMEND
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-display font-extrabold text-white">
                {recommendedTier.name}
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-gray-300 leading-relaxed">
                {recommendedTier.desc}
              </p>

              <div className="mt-6 flex items-baseline gap-1.5">
                <span className="text-5xl sm:text-6xl font-display font-extrabold text-white tracking-tight">
                  ${recommendedTier.price.toLocaleString()}
                </span>
                <span className="text-sm sm:text-base text-gray-400 font-medium">
                  {recommendedTier.unit}
                </span>
              </div>

              {/* 2 Stat Cards */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="p-4 rounded-2xl bg-[#070709] border border-white/[0.08]">
                  <div className="text-xl sm:text-2xl font-display font-extrabold text-white">
                    ${effectivePerUnit}
                  </div>
                  <div className="text-[11px] text-gray-400 mt-1">
                    Effective cost per {activeService.unitSingular}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#070709] border border-white/[0.08]">
                  <div className="text-xl sm:text-2xl font-display font-extrabold text-[#C69440]">
                    {savedPct > 0 ? `${savedPct}%` : 'Standard'}
                  </div>
                  <div className="text-[11px] text-gray-400 mt-1">
                    {savedPct > 0 ? 'Saved vs base rate' : 'Transparent flat rate'}
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleBookOrSelect(recommendedTier)}
              className="mt-7 w-full py-3.5 px-6 rounded-full bg-[#C69440] hover:bg-[#d19f4b] text-white text-xs sm:text-sm font-extrabold shadow-[0_0_24px_rgba(198,148,64,0.3)] transition-all inline-flex items-center justify-center gap-2"
            >
              <span>Book My 15 Minute Call</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 3. 3-TIER COMPARISON CARDS (REFERENCE IMAGE 3) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {activeService.tiers.map((tier) => (
            <div
              key={tier.name}
              className={`eyebrow-glow rounded-3xl p-7 sm:p-8 flex flex-col justify-between border transition-all ${tier.highlighted
                ? 'bg-[#141319] border-[#C69440]/70 shadow-[0_0_32px_rgba(198,148,64,0.14)]'
                : 'bg-[#0e0e13] border-white/[0.08]'
                }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 min-h-[24px] mb-2">
                  {tier.badge ? (
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#C69440]">
                      {tier.badge}
                    </span>
                  ) : (
                    <span />
                  )}
                  {tier.fitBadge && (
                    <span className="px-2.5 py-0.5 rounded-full bg-[#C69440] text-white text-[10px] font-mono font-extrabold uppercase tracking-wider">
                      {tier.fitBadge}
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-display font-extrabold text-white">
                  {tier.name}
                </h3>

                <div className="mt-4 flex items-baseline gap-1.5">
                  <span className="text-4xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
                    ${tier.price.toLocaleString()}
                  </span>
                  <span className="text-xs sm:text-sm text-gray-400">
                    {tier.unit}
                  </span>
                </div>

                <p className="mt-2 text-xs font-medium text-[#C69440]">
                  {tier.perUnitText}
                </p>

                <p className="mt-3 text-xs text-gray-300 leading-relaxed">
                  {tier.desc}
                </p>

                <ul className="mt-6 divide-y divide-white/[0.06] border-t border-white/[0.06]">
                  {tier.features.map((feat) => (
                    <li
                      key={feat}
                      className="py-3 flex items-start gap-2.5 text-xs text-gray-200"
                    >
                      <span className="w-4 h-4 rounded-full bg-[#C69440]/15 text-[#C69440] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 stroke-[2.5]" />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => handleBookOrSelect(tier)}
                className={`mt-7 w-full py-3 px-5 rounded-full text-xs font-extrabold transition-all inline-flex items-center justify-center gap-2 ${tier.highlighted
                  ? 'bg-[#C69440] hover:bg-[#d19f4b] text-white shadow-[0_0_20px_rgba(198,148,64,0.3)]'
                  : 'bg-[#070709] hover:bg-[#191510] text-white hover:text-[#F5D791] border border-white/[0.14] hover:border-[#C69440] hover:shadow-[0_0_20px_rgba(198,148,64,0.3)]'
                  }`}
              >
                <span>Choose {tier.name}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
