import React, { useState } from 'react';
import {
  Sparkles,
  ArrowUpRight,
  X,
} from 'lucide-react';
import ProjectCard from '../components/common/ProjectCard';
import BookingCalendarWidget from '../components/common/BookingCalendarWidget';

const SIX_SERVICE_CREATIVES = [
  {
    _id: 'creative-06',
    title: 'Aurelia Botanics — AI Product Shoots & Brand Identity',
    category: 'Product Photography & Branding',
    industry: 'Luxury Fragrance & Skincare',
    coverImage:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80',
    summary:
      'Studio-grade AI product photography scenes paired with custom logo architecture, typography, and complete visual identity.',
    fullDescription:
      'Combined a bespoke luxury wordmark, gold-and-obsidian color system, and typography guidelines with photorealistic AI product photography across studio pedestal and lifestyle environments from a single product reference.',
    servicesProvided: ['AI Product Shoots', 'Logo & Wordmark', 'Color & Typography', 'Brand Guidelines'],
    isConcept: true,
  },
  {
    _id: 'creative-02',
    title: 'Kinetix Audio — AI-Assisted Campaign Visuals',
    category: 'AI Content Creation',
    industry: 'Consumer Tech & Audio',
    coverImage:
      'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1200&q=80',
    summary:
      'Futuristic AI-assisted campaign key visuals, branded social carousels, and launch graphics refined with senior art direction.',
    fullDescription:
      'Produced a cohesive monthly drop of AI-assisted launch visuals and promotional social creatives for Kinetix Audio, blending generative lighting environments with crisp typography and product-accurate compositing.',
    servicesProvided: ['AI Branded Visuals', 'Social Carousels', 'Campaign Graphics', 'Art Direction'],
    isConcept: true,
  },
  {
    _id: 'creative-01',
    title: 'Velora Skincare — AI Presenter & UGC Ad Suite',
    category: 'AI UGC Video Ads',
    industry: 'DTC Beauty & Skincare',
    coverImage:
      'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80',
    summary:
      'High-converting AI-generated UGC video ads with multi-hook testing, realistic presenters, and platform-native 9:16 captions built for Meta & TikTok.',
    fullDescription:
      'Engineered a 6-variant AI UGC video ad batch for Velora Skincare featuring 3-second scroll-stopping hooks, realistic AI spokesperson delivery, dynamic product cutaways, and burned-in captions tailored for paid social acquisition.',
    servicesProvided: ['AI Presenters', 'Hook Scripting', '9:16 Paid Social Cuts', 'Captions & SFX'],
    isConcept: true,
  },
  {
    _id: 'creative-03',
    title: 'Solstice Wellness — Full-Stack Social Feed & Calendar',
    category: 'Social Media Management',
    industry: 'Health & Supplements',
    coverImage:
      'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1200&q=80',
    summary:
      'End-to-end monthly content calendar, cohesive Instagram & LinkedIn grid design, scheduling, and performance reporting.',
    fullDescription:
      'Managed complete monthly social operations for Solstice Wellness—covering editorial content calendars, branded static and carousel posts, copywriting, scheduled multi-platform publishing, and monthly analytics.',
    servicesProvided: ['Content Calendar', 'Branded Social Posts', 'Scheduling', 'Monthly Reporting'],
    isConcept: true,
  },
  {
    _id: 'creative-04',
    title: 'Apex Founder Series — High-Retention Reels & Shorts',
    category: 'Short-Form Video Editing',
    industry: 'B2B SaaS & Personal Brands',
    coverImage:
      'https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=1200&q=80',
    summary:
      'Fast-paced vertical video edits turning raw talking-head footage into high-retention Reels, TikToks, and YouTube Shorts.',
    fullDescription:
      'Transformed raw founder footage into 12 retention-engineered vertical edits with punchy jump cuts, animated hook titles, brand-matched captions, B-roll overlays, and clean sound design.',
    servicesProvided: ['Reels & TikTok Edits', 'Animated Captions', 'Motion Graphics', 'Sound Design'],
    isConcept: true,
  },
  {
    _id: 'creative-05',
    title: 'Vanguard Fitness — Paid & Organic Growth Blueprint',
    category: 'Marketing & Strategy',
    industry: 'Fitness & Activewear',
    coverImage:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    summary:
      'Audience research, competitor positioning, campaign architecture, and creative testing roadmap built for measurable growth.',
    fullDescription:
      'Built a comprehensive 90-day social media marketing and creative testing blueprint for Vanguard Fitness—mapping audience personas, hook angles, content pillars, and paid-organic funnel sequencing.',
    servicesProvided: ['Audience Research', 'Campaign Architecture', 'Content Pillars', 'Creative Testing'],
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

  const visibleProjects =
    activeCategory === 'All'
      ? SIX_SERVICE_CREATIVES
      : SIX_SERVICE_CREATIVES.filter((p) => p.category === activeCategory);

  return (
    <div className="pt-24 bg-[#070709] min-h-screen text-gray-100">
      {/* ========================================================= */}
      {/* 1. HERO SECTION                                           */}
      {/* ========================================================= */}
      <section className="py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-gold-500/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-gold-700/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="eyebrow-glow inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#C69440]/10 border border-[#C69440]/25 text-[#C69440] text-xs font-semibold mb-6">
            <Sparkles className="w-3.5 h-3.5 text-[#C69440]" />
            <span>Creative Showcase &amp; Service Explorations</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight leading-tight text-white">
            Our Work &amp; <span className="text-[#C69440]">Service Creatives.</span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-gray-300 leading-relaxed max-w-2xl mx-auto font-light">
            Explore six signature creatives—one crafted for each of our core services, from AI UGC video ads and generative content to social management, short-form editing, strategy, and product branding.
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
        <div className="flex items-center justify-start lg:justify-center gap-2 overflow-x-auto pb-4 mb-12 scrollbar-none border-b border-white/[0.06]">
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleProjects.map((proj) => (
            <ProjectCard key={proj._id} project={proj} onSelect={setSelectedProject} />
          ))}
        </div>
      </section>

      {/* ========================================================= */}
      {/* 3. PROJECT DETAIL MODAL                                   */}
      {/* ========================================================= */}
      {selectedProject && (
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
