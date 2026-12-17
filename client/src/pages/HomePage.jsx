import React, { useState, Suspense, lazy } from 'react';
import {
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import ScrollHeroSequence from '../components/home/ScrollHeroSequence';
import HorizontalServicesStage from '../components/home/HorizontalServicesStage';

const TunnelShowcase3D = lazy(() => import('../components/home/TunnelShowcase3D'));
const InteractiveWorkflowPipeline = lazy(() => import('../components/home/InteractiveWorkflowPipeline'));
const ClientReviewsShowcase = lazy(() => import('../components/home/ClientReviewsShowcase'));
const BookingCalendarWidget = lazy(() => import('../components/common/BookingCalendarWidget'));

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
      {/* 2. STUDIO & PROCESS REVEAL (CLEAN WHITE + #C69440 GOLD)   */}
      {/* ========================================================= */}
      <section className="relative z-40 -mt-[8vh] bg-white text-gray-900 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 pt-12 pb-12 sm:pt-16 sm:pb-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start">
            <div className="md:col-span-3 pt-1">
              <span className="text-xs font-mono uppercase tracking-widest text-[#C69440] font-bold">
                The studio
              </span>
            </div>
            <div className="md:col-span-9">
              <h2 className="font-display font-extrabold text-[clamp(2rem,4.6vw,3.75rem)] tracking-[-0.03em] leading-[1.06] text-gray-950">
                <span className='text-[#343434]'>One</span> <span className="text-[#C69440]">Creative</span> <span className='text-[#343434]'> Partner. Endless </span>  <span className="text-[#C69440]">Brand </span> <span className='text-[#343434]'>Possibilities.</span>
              </h2>
              <p className="mt-4 text-base sm:text-xl text-gray-600 font-normal max-w-2xl leading-relaxed">
                We combine creative expertise, AI-powered production, and strategic thinking to help ambitious brands stand out across digital platforms.
              </p>

              {/* Thin Signature Golden Divider (#C69440) */}
              <div className="mt-10 mb-6 h-[1.5px] w-full bg-[#C69440]/80" />

              <div className="text-xs font-semibold text-gray-500 mb-7">
                How a project runs
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                  {
                    num: '1',
                    title: 'Talk',
                    desc: 'A focused call about your brand and goals, followed by a clear scope and quote.',
                  },
                  {
                    num: '2',
                    title: 'Design',
                    desc: 'Visual direction, product scenes, and ad concepts tailored to your brand.',
                  },
                  {
                    num: '3',
                    title: 'Produce',
                    desc: 'Refined 3D visuals, video edits, and social assets delivered ready to publish.',
                  },
                  {
                    num: '4',
                    title: 'Launch & grow',
                    desc: 'Live across your channels, with our team on hand to test and refine.',
                  },
                ].map((step) => (
                  <div key={step.num} className="space-y-2">
                    <span className="text-s font-mono font-bold text-[#C69440] block">
                      {step.num}
                    </span>
                    <h3 className="text-base font-display font-bold text-gray-950">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="py-5 border-y border-[#C69440]/25 bg-[#0b0b0f]">
          <div className="animate-marquee flex items-center gap-10 whitespace-nowrap">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-center gap-10 text-lg sm:text-2xl font-display font-extrabold uppercase tracking-wider text-white">
                <span className="hover:text-[#C69440] transition-colors">AI Product Photography &amp; Brand Identity</span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#C69440] shadow-glow-gold shrink-0" />
                <span className="hover:text-[#F5D791] transition-colors">AI UGC-Style Video Ads</span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#C69440] shadow-glow-gold shrink-0" />
                <span className="hover:text-[#C69440] transition-colors">AI-Powered Content Creation</span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#C69440] shadow-glow-gold shrink-0" />
                <span className="hover:text-[#F5D791] transition-colors">Social Media Management</span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#C69440] shadow-glow-gold shrink-0" />
                <span className="hover:text-[#C69440] transition-colors">Short-Form Video Editing</span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#C69440] shadow-glow-gold shrink-0" />
                <span className="hover:text-[#F5D791] transition-colors">Social Media Marketing &amp; Strategy</span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#C69440] shadow-glow-gold shrink-0" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 3. PINNED BIDIRECTIONAL HORIZONTAL SCROLL SERVICES STAGE  */}
      {/* ========================================================= */}
      <HorizontalServicesStage />

      {/* ========================================================= */}
      {/* 4.5. 3D SCROLL-DRIVEN AI SHOWCASE TUNNEL                  */}
      {/* ========================================================= */}
      <Suspense fallback={<div className="h-[100dvh] bg-[#070709]" />}>
        <TunnelShowcase3D />
      </Suspense>

      {/* ========================================================= */}
      {/* 5. "HOW IT WORKS" (5-STEP HORIZONTAL WORKFLOW PIPELINE)  */}
      {/* ========================================================= */}
      <Suspense fallback={<div className="min-h-[380px] bg-[#09090d]" />}>
        <InteractiveWorkflowPipeline />
      </Suspense>

      {/* ========================================================= */}
      {/* 6. VERIFIED CLIENT REVIEWS & WALL OF PROOF                */}
      {/* ========================================================= */}
      <Suspense fallback={<div className="min-h-[220px] bg-[#070709]" />}>
        <ClientReviewsShowcase />
      </Suspense>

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
                  className={`rounded-2xl bg-[#111116] border transition-all duration-300 overflow-hidden ${isOpen ? 'border-gold-500/40 shadow-glow-gold' : 'border-white/[0.08] hover:border-gold-500/20'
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
      <Suspense fallback={<div className="min-h-[600px] bg-[#070709]" />}>
        <BookingCalendarWidget />
      </Suspense>
    </div>
  );
}
