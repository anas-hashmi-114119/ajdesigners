import React from 'react';
import {
  Sparkles,
  Target,
  Eye,
} from 'lucide-react';
import BookingCalendarWidget from '../components/common/BookingCalendarWidget';
import MeetTheTeam from '../components/home/MeetTheTeam';

export default function AboutPage() {
  return (
    <div className="pt-24 bg-[#070709] min-h-screen text-gray-100">
      {/* 1. HERO SECTION */}
      <section className="py-12 lg:py-16 relative overflow-hidden">
        <div className="absolute top-0 right-1/3 w-[500px] h-[500px] bg-electric-500/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-purple-brand/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="eyebrow-glow inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-electric-400 text-xs font-semibold mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Agency Story & Leadership</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight leading-tight text-white">
              Creative Thinking. Modern Technology. <span className="gradient-text">Human Expertise.</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-gray-300 leading-relaxed">
              AJ Designers is an AI-powered creative and marketing agency built for ambitious brands. We combine human creativity, modern AI technology, and strategic thinking to create distinctive visual experiences across digital platforms.
            </p>
            <p className="mt-4 text-sm sm:text-base text-gray-400 leading-relaxed">
              From product photography and brand identity to video ads and social media content, our focus is on delivering thoughtful, professional creative work tailored to each brand.
            </p>
          </div>
        </div>
      </section>

      {/* 2. THE STORY & LEADERSHIP */}
      <section className="py-12 lg:py-16 bg-[#09090d] border-y border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="eyebrow-glow inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-electric-500/10 border border-electric-500/20 text-electric-400 text-xs font-semibold">
                <span>Founding Vision</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight leading-tight">
                Creativity With Purpose. Strategy With Direction.
              </h2>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                Great creative starts with a clear understanding of your brand and audience. We combine thoughtful strategy with modern creative production to help your business communicate more effectively.
              </p>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                Every visual, ad, and content system we craft is tailored to your brand identity and designed to stand out across modern social and digital channels.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className=" grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Mission Card */}
                <div className="eyebrow-glow p-8 rounded-3xl bg-[#111116] border border-white/[0.08] shadow-2xl">
                  <div className=" w-12 h-12 rounded-2xl bg-electric-500/20 border border-electric-400/30 text-electric-400 flex items-center justify-center mb-5 shadow-glow-blue">
                    <Target className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-display font-bold text-white mb-2">Our Mission</h3>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    To empower businesses through creative digital solutions, strategic marketing, and innovative AI content that builds stronger brands and measurable commercial pipelines.
                  </p>
                </div>

                {/* Vision Card */}
                <div className="eyebrow-glow p-8 rounded-3xl bg-[#111116] border border-white/[0.08] shadow-2xl">
                  <div className="w-12 h-12 rounded-2xl bg-purple-brand/20 border border-purple-brand/30 text-purple-brand flex items-center justify-center mb-5 shadow-glow-purple">
                    <Eye className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-display font-bold text-white mb-2">Our Vision</h3>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    To be a trusted creative and marketing partner known for thoughtful craftsmanship, modern AI-assisted production, and distinctive brand presentation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FOUNDERS & EXECUTIVE TEAM SPOTLIGHT */}
      <MeetTheTeam />

      {/* 4. BOOKING WIDGET */}
      <BookingCalendarWidget />
    </div>
  );
}
