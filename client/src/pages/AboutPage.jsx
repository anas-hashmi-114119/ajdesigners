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

              <span>Agency Story & Leadership</span>
            </div>

            <h1 className="font-display font-extrabold tracking-tight leading-[1.1] space-y-1 sm:space-y-1 text-white">
              <span className="text-3xl sm:text-4xl lg:text-5xl block">Creative Thinking</span>
              <span className="text-3xl sm:text-4xl lg:text-5xl block">Modern Technology</span>
              <span className="text-left  sm:text-5xl lg:text-6xl block bg-gradient-to-br from-[#FFF6DC] via-[#DFB05A] to-[#9A681C] bg-clip-text text-transparent">
                Human Expertise.
              </span>
            </h1>


            <p className="mt-6 text-base sm:text-lg text-gray-300 leading-relaxed">
              <span className="tracking-tight block">AJ Designers blends human creativity with AI innovation to build</span> bold, unforgettable brand experiences.

            </p>
            <p className="mt-4 text-sm sm:text-base tracking-tight text-gray-400 leading-relaxed">
              <span className='block'>From stunning visuals to powerful ads, we turn creative ideas into</span> content that makes brands stand out.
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
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
                <span className='block'><span className='bg-gradient-to-br from-[#FFF6DC] via-[#DFB05A] to-[#9A681C] bg-clip-text text-transparent'>Creativity</span> With Purpose,</span> <span className="bg-gradient-to-br from-[#FFF6DC] via-[#DFB05A] to-[#9A681C] bg-clip-text text-transparent">Strategy</span> With Direction.
              </h2>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                <span className='block'>AJ Designers blends human creativity, modern AI, and</span> <span className='block'>strategic thinking to create distinctive brand</span> experiences that capture attention.              </p>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                <span className='block'> From product photos to video ads, we create visuals</span> that bring your brand to life.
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
