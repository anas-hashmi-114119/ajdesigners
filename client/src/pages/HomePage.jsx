import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import AuthorityGuides from '../components/home/AuthorityGuides';
import BookingCalendarWidget from '../components/common/BookingCalendarWidget';
import ScrollHeroSequence from '../components/home/ScrollHeroSequence';
import TargetClientSolutions from '../components/home/TargetClientSolutions';
import HorizontalServicesStage from '../components/home/HorizontalServicesStage';
import InteractiveWorkflowPipeline from '../components/home/InteractiveWorkflowPipeline';
import MeetTheTeam from '../components/home/MeetTheTeam';
import ClientReviewsShowcase from '../components/home/ClientReviewsShowcase';

export default function HomePage() {
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const handleScrollToCalendar = (e) => {
    e.preventDefault();
    const el = document.getElementById('booking-calendar');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToServices = (e) => {
    e.preventDefault();
    const el = document.getElementById('services-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // International Client FAQs
  const homepageFaqs = [
    {
      q: 'What is your typical turnaround time?',
      a: 'Most creative sprint assets, AI UGC video ads, and static designs are delivered within 48 to 72 hours through our dedicated Slack & Notion portals. Priority sprint tiers include 24-hour delivery.',
    },
    {
      q: 'How do we collaborate across international time zones?',
      a: 'We operate with ambitious brands worldwide across North America, South America, Europe, Africa, the Middle East, Asia-Pacific, and Oceania. Using our asynchronous sprint infrastructure (dedicated Slack channels & Notion portals) alongside flexible live strategy sessions spanning all global time zones (UTC-10 to UTC+12), you receive daily progress, rapid deliverables, and seamless communication with zero time zone friction.',
    },
    {
      q: 'Who owns the creative assets?',
      a: 'You retain 100% full commercial intellectual property ownership of all final designs, AI video outputs, copy scripts, and editable source files from day one.',
    },
    {
      q: 'Do you offer custom monthly retainers?',
      a: 'Yes. Beyond our pre-built Starter, Growth, and Scale plans, we build custom dedicated sprint retainers for high-velocity brands needing high-volume creative output.',
    },
  ];

  return (
    <div className="bg-[#070709] text-gray-100 min-h-screen">
      {/* ========================================================= */}
      {/* 1. MULTI-STAGE SCROLL-SCRUBBED HERO CHOREOGRAPHY          */}
      {/* ========================================================= */}
      <ScrollHeroSequence
        onScrollToCalendar={handleScrollToCalendar}
        onScrollToServices={handleScrollToServices}
      />

      {/* ========================================================= */}
      {/* 2. LIGHT-THEMED PORTAL UNVEIL & KINETIC SERVICE MARQUEE   */}
      {/* ========================================================= */}
      <section className="relative bg-[#FDFBF7] text-[#070709] border-t border-[#C69341]/25 overflow-hidden">
        {/* Unveiled Light-Theme Value Transition Strip */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#070709]/5 border border-[#C69341]/30 text-[#9E6F24] text-[11px] font-mono font-bold uppercase tracking-widest">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C69341]" />
                Full-Stack Growth Architecture
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold tracking-tight text-[#070709] leading-tight">
                Creative Velocity Engineered for{' '}
                <span className="bg-gradient-to-r from-[#9E6F24] via-[#C69341] to-[#DDA74F] bg-clip-text text-transparent">
                  Category Leaders.
                </span>
              </h2>
            </div>
            <p className="text-sm text-[#334155] max-w-md leading-relaxed font-medium">
              From AI UGC ad sprints to full-funnel brand flagships, every deliverable is built to convert global attention into measurable revenue.
            </p>
          </div>
        </div>

        {/* Light-Themed Kinetic Service Marquee */}
        <div className="py-6 border-y border-[#C69341]/25 bg-[#F9F3E5]/70 overflow-hidden">
          <div className="animate-marquee flex items-center gap-10 whitespace-nowrap">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-center gap-10 text-lg sm:text-2xl font-display font-extrabold uppercase tracking-wider text-[#070709]">
                <span className="hover:text-[#C69341] transition-colors">AI UGC Ads</span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#C69341] shadow-glow-gold shrink-0" />
                <span className="hover:text-[#9E6F24] transition-colors">Social Media Management</span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#DDA74F] shadow-glow-gold shrink-0" />
                <span className="hover:text-[#C69341] transition-colors">Content Creation</span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#C69341] shadow-glow-gold shrink-0" />
                <span className="hover:text-[#9E6F24] transition-colors">Paid Campaigns</span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#DDA74F] shadow-glow-gold shrink-0" />
                <span className="hover:text-[#C69341] transition-colors">Graphic Design & Branding</span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#C69341] shadow-glow-gold shrink-0" />
                <span className="hover:text-[#9E6F24] transition-colors">Web & Landing Pages</span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#DDA74F] shadow-glow-gold shrink-0" />
              </div>
            ))}
          </div>
        </div>

        {/* Smooth Transition Bridge into Dark Obsidian TargetClientSolutions */}
        <div className="h-16 bg-gradient-to-b from-[#FDFBF7] to-[#070709]" />
      </section>

      {/* ========================================================= */}
      {/* 3. TARGET CLIENT SOLUTIONS (SPLIT-CARD SCROLL ENGINE)    */}
      {/* ========================================================= */}
      <TargetClientSolutions onScrollToCalendar={handleScrollToCalendar} />

      {/* ========================================================= */}
      {/* 4. PINNED BIDIRECTIONAL HORIZONTAL SCROLL SERVICES STAGE  */}
      {/* ========================================================= */}
      <HorizontalServicesStage />

      {/* ========================================================= */}
      {/* 5. "HOW IT WORKS" (5-STEP HORIZONTAL WORKFLOW PIPELINE)  */}
      {/* ========================================================= */}
      <div className="cv-auto">
        <InteractiveWorkflowPipeline />
      </div>

      {/* ========================================================= */}
      {/* 6. "LEARN BEFORE YOU BUY" (AUTHORITY GUIDES)              */}
      {/* ========================================================= */}
      <div className="cv-auto">
        <AuthorityGuides />
      </div>

      {/* ========================================================= */}
      {/* 7. INTERACTIVE "MEET THE TEAM" SECTION                    */}
      {/* ========================================================= */}
      <div className="cv-auto">
        <MeetTheTeam />
      </div>

      {/* ========================================================= */}
      {/* 8. VERIFIED CLIENT REVIEWS & WALL OF PROOF                */}
      {/* ========================================================= */}
      <div className="cv-auto">
        <ClientReviewsShowcase />
      </div>

      {/* ========================================================= */}
      {/* 8. FREQUENTLY ASKED QUESTIONS                            */}
      {/* ========================================================= */}
      <section className="py-28 bg-[#070709] relative cv-auto">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-extrabold text-white">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-gray-400">
              Key answers for international founders and enterprise teams.
            </p>
          </div>

          <div className="space-y-4">
            {homepageFaqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl bg-[#111116] border transition-all duration-300 overflow-hidden ${
                    isOpen ? 'border-gold-500/40 shadow-glow-gold' : 'border-white/[0.08] hover:border-gold-500/20'
                  }`}
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                  >
                    <span className="text-sm sm:text-base font-semibold text-white">
                      {faq.q}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-gold-400 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-gray-500 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 text-xs sm:text-sm text-gray-300 leading-relaxed border-t border-white/[0.05] pt-4">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 9. EMBEDDED STRATEGY CALL CALENDAR (CRUCIAL CONVERSION)   */}
      {/* ========================================================= */}
      <div className="cv-auto">
        <BookingCalendarWidget />
      </div>
    </div>
  );
}
