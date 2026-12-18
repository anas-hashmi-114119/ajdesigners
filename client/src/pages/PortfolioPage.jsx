import React, { useCallback, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  ArrowUpRight,
  X,
} from 'lucide-react';
import ProjectCard from '../components/common/ProjectCard';
import PortfolioFolderCard from '../components/portfolio/PortfolioFolderCard';
import PortfolioShowcaseModal from '../components/portfolio/PortfolioShowcaseModal';
import BookingCalendarWidget from '../components/common/BookingCalendarWidget';

const SIX_SERVICE_CREATIVES = [
  {
    _id: 'creative-06',
    title: 'Aurelia Botanics — AI Product Shoots & Brand Identity',
    category: 'Product Photography & Branding',
    industry: 'Luxury Fragrance & Skincare',
    coverImage:
      '/showcase/portfolio/01-product-branding.jpg',
    summary:
      'Studio-grade AI product photography scenes paired with custom logo architecture, typography, and complete visual identity.',
    fullDescription:
      'Combined a bespoke luxury wordmark, gold-and-obsidian color system, and typography guidelines with photorealistic AI product photography across studio pedestal and lifestyle environments from a single product reference.',
    servicesProvided: ['AI Product Shoots', 'Logo & Wordmark', 'Color & Typography', 'Brand Guidelines'],
    shortTitle: 'Aurelia Botanics',
    shortCategory: 'Photography & Branding',
    highlights: ['AI Product Shoots', 'Logo & Brand Identity', 'Packaging & Guidelines'],
    swatches: ['#0A0A0E', '#C69440', '#F5D791', '#EAE0CE', '#6B4A22'],
    samples: [
      {
        id: 'aurelia-01',
        num: '01',
        tag: 'AI Product Photo',
        title: 'Hero Product & Brand Suite',
        note: 'Studio-lit AI product photography paired with the cohesive luxury brand kit.',
        image: '/showcase/portfolio/01-product-branding.jpg',
      },
      {
        id: 'aurelia-02',
        num: '02',
        tag: 'Brand Identity',
        title: 'Signature Visual Direction',
        note: 'Elevated framing and warm obsidian-gold styling built for flagship launches.',
        image: '/showcase/tunnel/04.jpg',
      },
      {
        id: 'aurelia-03',
        num: '03',
        tag: 'Flagship Shot',
        title: 'Studio Packaging Showcase',
        note: 'Realistic studio pedestal composition matching packaging details from a single reference.',
        image: '/showcase/tunnel/01-product-branding.jpg',
      },
      {
        id: 'aurelia-04',
        num: '04',
        tag: 'Campaign Visual',
        title: 'Editorial Hero Presentation',
        note: 'High-contrast digital campaign hero crafted for instant scroll-stopping clarity.',
        image: '/showcase/lumen/slide-1-hero.jpg',
      },
      {
        id: 'aurelia-05',
        num: '05',
        tag: 'Collection',
        title: 'Curated Lineup & System',
        note: 'Consistent lighting, color palette, and art direction across the product lineup.',
        image: '/showcase/lumen/slide-2-collection.jpg',
      },
    ],
    isConcept: true,
  },
  {
    _id: 'creative-02',
    title: 'Kinetix Audio — AI-Assisted Campaign Visuals',
    category: 'AI Content Creation',
    industry: 'Consumer Tech & Audio',
    coverImage:
      '/showcase/portfolio/02-ai-content.jpg',
    summary:
      'Futuristic AI-assisted campaign key visuals, branded social carousels, and launch graphics refined with senior art direction.',
    fullDescription:
      'Produced a cohesive monthly drop of AI-assisted launch visuals and promotional social creatives for Kinetix Audio, blending generative lighting environments with crisp typography and product-accurate compositing.',
    servicesProvided: ['AI Branded Visuals', 'Social Carousels', 'Campaign Graphics', 'Art Direction'],
    shortTitle: 'Kinetix Audio',
    shortCategory: 'AI Content Creation',
    highlights: ['AI Branded Visuals', 'Social Carousels', 'Campaign Graphics'],
    swatches: ['#0A0A0E', '#C69440', '#E5C67E', '#2A2520', '#9A681C'],
    samples: [
      {
        id: 'kinetix-01',
        num: '01',
        tag: 'AI Branded Visual',
        title: 'Campaign Key Visual',
        note: 'High-contrast AI-assisted launch key visual crafted around brand tone and lighting.',
        image: '/showcase/portfolio/02-ai-content.jpg',
      },
      {
        id: 'kinetix-02',
        num: '02',
        tag: 'Social Creative',
        title: 'Editorial Content Drop',
        note: 'Cohesive monthly visual asset built for consistent social feed recognition.',
        image: '/showcase/tunnel/03-ai-content-creation.jpg',
      },
      {
        id: 'kinetix-03',
        num: '03',
        tag: 'Art Direction',
        title: 'Flagship Feed Direction',
        note: 'Senior-refined generative imagery styled for seamless multi-platform campaigns.',
        image: '/showcase/tunnel/01.jpg',
      },
      {
        id: 'kinetix-04',
        num: '04',
        tag: 'Campaign Graphics',
        title: 'Launch Hero Frame',
        note: 'Promotional hero composition pairing crisp typography with tailored visual mood.',
        image: '/showcase/kineta/slide-1-hero.jpg',
      },
      {
        id: 'kinetix-05',
        num: '05',
        tag: 'Visual System',
        title: 'Studio Moodboard Series',
        note: 'Platform-ready carousel and promotional frames aligned to a single color language.',
        image: '/showcase/kineta/slide-3-atelier.jpg',
      },
    ],
    isConcept: true,
  },
  {
    _id: 'creative-01',
    title: 'Velora Skincare — AI Presenter & UGC Ad Suite',
    category: 'AI UGC Video Ads',
    industry: 'DTC Beauty & Skincare',
    coverImage:
      '/showcase/portfolio/03-ai-ugc-ads.jpg',
    summary:
      'High-converting AI-generated UGC video ads with multi-hook testing, realistic presenters, and platform-native 9:16 captions built for Meta & TikTok.',
    fullDescription:
      'Engineered a 6-variant AI UGC video ad batch for Velora Skincare featuring 3-second scroll-stopping hooks, realistic AI spokesperson delivery, dynamic product cutaways, and burned-in captions tailored for paid social acquisition.',
    servicesProvided: ['AI Presenters', 'Hook Scripting', '9:16 Paid Social Cuts', 'Captions & SFX'],
    shortTitle: 'Velora Skincare',
    shortCategory: 'AI UGC Video Ads',
    highlights: ['AI Presenters', 'Hook Scripting', '9:16 Paid Social Cuts'],
    swatches: ['#14110E', '#C69440', '#F5D791', '#D8B98E', '#5C4020'],
    samples: [
      {
        id: 'velora-01',
        num: '01',
        tag: 'AI UGC Ads',
        title: 'AI Presenter Ad Suite',
        note: 'Creator-style AI presenter video ad concepts designed for modern social feeds.',
        image: '/showcase/portfolio/03-ai-ugc-ads.jpg',
      },
      {
        id: 'velora-02',
        num: '02',
        tag: 'Hook Concept',
        title: 'Scroll-Stopping Hook',
        note: 'Opening 3-second visual hook paired with benefit-led product storytelling.',
        image: '/showcase/tunnel/02-ai-ugc-ads.jpg',
      },
      {
        id: 'velora-03',
        num: '03',
        tag: 'Flagship Ad',
        title: '9:16 Paid Social Cut',
        note: 'Ad-ready vertical framing with clean pacing and on-screen caption placement.',
        image: '/showcase/tunnel/03.jpg',
      },
      {
        id: 'velora-04',
        num: '04',
        tag: 'Script & Flow',
        title: 'Storytelling Sequence',
        note: 'Structured product-focused storyboard featuring AI-generated presenter delivery.',
        image: '/showcase/lumen/slide-3-search-journal.jpg',
      },
      {
        id: 'velora-05',
        num: '05',
        tag: 'Conversion Frame',
        title: 'Direct-Response Finale',
        note: 'Clear closing frame built for Meta, TikTok, and YouTube Shorts ad placements.',
        image: '/showcase/lumen/slide-4-checkout.jpg',
      },
    ],
    isConcept: true,
  },
  {
    _id: 'creative-03',
    title: 'Solstice Wellness — Full-Stack Social Feed & Calendar',
    category: 'Social Media Management',
    industry: 'Health & Supplements',
    coverImage:
      '/showcase/portfolio/04-social-management.jpg',
    summary:
      'End-to-end monthly content calendar, cohesive Instagram & LinkedIn grid design, scheduling, and performance reporting.',
    fullDescription:
      'Managed complete monthly social operations for Solstice Wellness—covering editorial content calendars, branded static and carousel posts, copywriting, scheduled multi-platform publishing, and monthly analytics.',
    servicesProvided: ['Content Calendar', 'Branded Social Posts', 'Scheduling', 'Monthly Reporting'],
    shortTitle: 'Solstice Wellness',
    shortCategory: 'Social Management',
    highlights: ['Content Calendar', 'Branded Social Posts', 'Monthly Reporting'],
    swatches: ['#0E110E', '#C69440', '#E8D5A8', '#3B4232', '#1B1A16'],
    samples: [
      {
        id: 'solstice-01',
        num: '01',
        tag: 'Feed Design',
        title: 'Full-Stack Social Grid',
        note: 'Cohesive grid direction keeping daily social presence polished and consistent.',
        image: '/showcase/portfolio/04-social-management.jpg',
      },
      {
        id: 'solstice-02',
        num: '02',
        tag: 'Content Calendar',
        title: 'Monthly Content Plan',
        note: 'Structured publishing cadence mapped around launches and brand pillars.',
        image: '/showcase/tunnel/04-social-management.jpg',
      },
      {
        id: 'solstice-03',
        num: '03',
        tag: 'Flagship System',
        title: 'Multi-Platform Publishing',
        note: 'Unified scheduling, captions, and review workflow across Instagram and LinkedIn.',
        image: '/showcase/tunnel/02.jpg',
      },
      {
        id: 'solstice-04',
        num: '04',
        tag: 'Social Posts',
        title: 'Branded Launch Carousel',
        note: 'Educational and promotional carousel posts styled to match brand guidelines.',
        image: '/showcase/verdant/slide-1-hero.jpg',
      },
      {
        id: 'solstice-05',
        num: '05',
        tag: 'Engagement',
        title: 'Retention & Growth Series',
        note: 'Ongoing post templates paired with clear monthly performance reporting.',
        image: '/showcase/verdant/slide-2-subscription.jpg',
      },
    ],
    isConcept: true,
  },
  {
    _id: 'creative-04',
    title: 'Apex Founder Series — High-Retention Reels & Shorts',
    category: 'Short-Form Video Editing',
    industry: 'B2B SaaS & Personal Brands',
    coverImage:
      '/showcase/portfolio/05-short-form-editing.jpg',
    summary:
      'Fast-paced vertical video edits turning raw talking-head footage into high-retention Reels, TikToks, and YouTube Shorts.',
    fullDescription:
      'Transformed raw founder footage into 12 retention-engineered vertical edits with punchy jump cuts, animated hook titles, brand-matched captions, B-roll overlays, and clean sound design.',
    servicesProvided: ['Reels & TikTok Edits', 'Animated Captions', 'Motion Graphics', 'Sound Design'],
    shortTitle: 'Apex Founder Series',
    shortCategory: 'Short-Form Editing',
    highlights: ['Reels & TikTok Edits', 'Animated Captions', 'Motion Graphics'],
    swatches: ['#090A0D', '#C69440', '#F2D086', '#2B2F36', '#7A561E'],
    samples: [
      {
        id: 'apex-01',
        num: '01',
        tag: '9:16 Vertical',
        title: 'High-Retention Reels',
        note: 'Raw talking-head clips transformed into crisp vertical edits for Reels and Shorts.',
        image: '/showcase/portfolio/05-short-form-editing.jpg',
      },
      {
        id: 'apex-02',
        num: '02',
        tag: 'Video Editing',
        title: 'Dynamic Cuts & Pacing',
        note: 'Tight rhythmic editing, B-roll integration, and smooth visual transitions.',
        image: '/showcase/tunnel/05-short-form-editing.jpg',
      },
      {
        id: 'apex-03',
        num: '03',
        tag: 'Flagship Edit',
        title: 'Captioned Founder Clip',
        note: 'Readable animated captions and bold hook typography optimized for mobile screens.',
        image: '/showcase/tunnel/05.jpg',
      },
      {
        id: 'apex-04',
        num: '04',
        tag: 'Motion Graphics',
        title: 'Motion Title Overlays',
        note: 'Clean lower thirds, kinetic callouts, and subtle brand-matched graphic accents.',
        image: '/showcase/kineta/slide-2-projects.jpg',
      },
      {
        id: 'apex-05',
        num: '05',
        tag: 'Sound & Polish',
        title: 'End-Card & CTA Cut',
        note: 'Balanced audio cleanup, subtle SFX, and high-resolution platform-ready exports.',
        image: '/showcase/kineta/slide-4-booking.jpg',
      },
    ],
    isConcept: true,
  },
  {
    _id: 'creative-05',
    title: 'Vanguard Fitness — Paid & Organic Growth Blueprint',
    category: 'Marketing & Strategy',
    industry: 'Fitness & Activewear',
    coverImage:
      '/showcase/portfolio/06-marketing-strategy.jpg',
    summary:
      'Audience research, competitor positioning, campaign architecture, and creative testing roadmap built for measurable growth.',
    fullDescription:
      'Built a comprehensive 90-day social media marketing and creative testing blueprint for Vanguard Fitness—mapping audience personas, hook angles, content pillars, and paid-organic funnel sequencing.',
    servicesProvided: ['Audience Research', 'Campaign Architecture', 'Content Pillars', 'Creative Testing'],
    shortTitle: 'Vanguard Fitness',
    shortCategory: 'Marketing & Strategy',
    highlights: ['Audience Research', 'Campaign Architecture', 'Content Pillars'],
    swatches: ['#0B0A09', '#C69440', '#EED190', '#4A3A24', '#1F1B16'],
    samples: [
      {
        id: 'vanguard-01',
        num: '01',
        tag: 'Strategy Roadmap',
        title: '90-Day Growth Blueprint',
        note: 'Actionable social media marketing roadmap aligned directly with business goals.',
        image: '/showcase/portfolio/06-marketing-strategy.jpg',
      },
      {
        id: 'vanguard-02',
        num: '02',
        tag: 'Research',
        title: 'Audience & Hook Matrix',
        note: 'Deep audience persona mapping paired with competitor insights and messaging gaps.',
        image: '/showcase/tunnel/06-marketing-strategy.jpg',
      },
      {
        id: 'vanguard-03',
        num: '03',
        tag: 'Flagship Plan',
        title: 'Creative Testing System',
        note: 'Structured hook angles, content pillars, and creative testing recommendations.',
        image: '/showcase/tunnel/06.jpg',
      },
      {
        id: 'vanguard-04',
        num: '04',
        tag: 'Positioning',
        title: 'Brand Positioning Deck',
        note: 'Clear category differentiation and value framing for consistent communication.',
        image: '/showcase/solis/slide-1-hero.jpg',
      },
      {
        id: 'vanguard-05',
        num: '05',
        tag: 'Architecture',
        title: 'Campaign Funnel Flow',
        note: 'End-to-end organic and creative campaign architecture with walkthrough docs.',
        image: '/showcase/solis/slide-2-product.jpg',
      },
    ],
    isConcept: true,
  },
];

const CATEGORIES = [
  'All',
  'Product Photography & Branding',
  'AI Content Creation',
  'AI UGC Video Ads',
  'Social Media Management',
  'Short-Form Video Editing',
  'Marketing & Strategy',
];

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const handleCloseModal = useCallback(() => setSelectedProject(null), []);

  const visibleProjects =
    activeCategory === 'All'
      ? SIX_SERVICE_CREATIVES
      : SIX_SERVICE_CREATIVES.filter((p) => p.category === activeCategory);

  return (
    <div className="pt-24 bg-[#070709] min-h-screen text-gray-100">
      {/* ========================================================= */}
      {/* 1. HERO SECTION                                           */}
      {/* ========================================================= */}
      <section className="py-12 lg:py-16 relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-gold-500/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-gold-700/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="eyebrow-glow inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#C69440]/10 border border-[#C69440]/25 text-[#C69440] text-xs font-semibold mb-6">
            <Sparkles className="w-3.5 h-3.5 text-[#C69440]" />
            <span>Creative Showcase &amp; Service Explorations</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight leading-tight text-white">
            Creative Work That <span className="text-[#C69440]">Speaks for Itself.</span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-gray-300 leading-relaxed max-w-2xl mx-auto font-light">
            Explore distinctive brand identities, premium product visuals, video ads, and digital content crafted with creative purpose.
          </p>

          <div className="mt-4 text-xs text-gray-400 max-w-xl mx-auto italic font-normal">
            * Note: To uphold client confidentiality and international NDA agreements, select work represents concept explorations and aesthetic benchmarks engineered by Joshua.
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 2. CATEGORY FILTER TABS & 6-CREATIVE PORTFOLIO GRID       */}
      {/* ========================================================= */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[50vh]">
        {/* Filter Pills */}
        <div className="flex items-center justify-start lg:justify-center gap-2 overflow-x-auto pb-4 mb-7 sm:mb-8 scrollbar-none border-b border-white/[0.06]">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#C69440] text-white font-extrabold shadow-[0_0_20px_rgba(198,148,64,0.3)] border border-[#C69440]'
                    : 'bg-[#111116] text-gray-300 hover:text-white hover:bg-white/[0.06] border border-white/[0.08]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* 6 Creatives Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 sm:gap-y-12">
          {visibleProjects.map((proj) =>
            proj.samples?.length ? (
              <PortfolioFolderCard
                key={proj._id}
                project={proj}
                index={SIX_SERVICE_CREATIVES.indexOf(proj)}
                onSelect={setSelectedProject}
              />
            ) : (
              <ProjectCard key={proj._id} project={proj} onSelect={setSelectedProject} />
            )
          )}
        </div>
      </section>

      {/* ========================================================= */}
      {/* 3. PROJECT DETAIL MODAL                                   */}
      {/* ========================================================= */}
      <AnimatePresence>
        {selectedProject?.samples?.length > 0 && (
          <PortfolioShowcaseModal
            key={selectedProject._id}
            project={selectedProject}
            onClose={handleCloseModal}
          />
        )}
      </AnimatePresence>

      {selectedProject && !selectedProject.samples?.length && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200">
          <div className="bg-[#111116] rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 relative shadow-2xl border border-white/[0.12]">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/[0.06] text-gray-300 hover:text-white hover:bg-white/10 flex items-center justify-center text-sm font-bold transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Main Cover Image */}
            <div className="aspect-[16/9] rounded-2xl overflow-hidden mb-6 bg-black">
              <img
                src={selectedProject.coverImage}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Header info */}
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#C69440]/15 border border-[#C69440]/30 text-[#C69440] font-mono">
                {selectedProject.category}
              </span>
              <span className="text-xs text-gray-400 font-mono">
                {selectedProject.industry}
              </span>
            </div>

            <h3 className="text-2xl font-display font-extrabold text-white mb-3">
              {selectedProject.title}
            </h3>

            <p className="text-sm text-gray-300 leading-relaxed mb-6 font-normal">
              {selectedProject.fullDescription || selectedProject.summary}
            </p>

            {/* Scope of execution */}
            {selectedProject.servicesProvided && selectedProject.servicesProvided.length > 0 && (
              <div className="mb-6 p-4 rounded-xl bg-[#181820] border border-white/[0.06]">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-2 font-mono">
                  Scope of Execution:
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.servicesProvided.map((s, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-3 py-1 rounded-lg bg-[#111116] text-gray-200 border border-white/[0.08]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between">
              <span className="text-xs text-gray-400 font-mono">
                Creative Direction: Joshua
              </span>
              <a
                href="#booking-calendar"
                onClick={() => setSelectedProject(null)}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-extrabold text-white bg-[#C69440] hover:bg-[#d19f4b] shadow-glow-gold hover:scale-[1.02] transition-all"
              >
                <span>Inquire About Similar Project</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-white" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 4. EMBEDDED STRATEGY CALL CALENDAR                        */}
      {/* ========================================================= */}
      <BookingCalendarWidget />
    </div>
  );
}
