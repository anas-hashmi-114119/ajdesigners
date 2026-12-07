import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  Search,
  CheckCircle2,
  Camera,
  Palette,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import {
  PRIMARY_SERVICES,
  SERVICES_SECTION_HEADER,
} from '../data/servicesAndPricing';
import BookingCalendarWidget from '../components/common/BookingCalendarWidget';

export default function ServicesPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = PRIMARY_SERVICES.filter((srv) => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase();
    const matchMain =
      srv.title.toLowerCase().includes(query) ||
      srv.headline.toLowerCase().includes(query) ||
      srv.shortDescription.toLowerCase().includes(query) ||
      (srv.included && srv.included.some((d) => d.toLowerCase().includes(query)));

    const matchSub =
      srv.subServices &&
      (srv.subServices.productPhotography.title.toLowerCase().includes(query) ||
        srv.subServices.brandIdentity.title.toLowerCase().includes(query) ||
        srv.subServices.productPhotography.included.some((d) =>
          d.toLowerCase().includes(query)
        ) ||
        srv.subServices.brandIdentity.included.some((d) =>
          d.toLowerCase().includes(query)
        ));

    return matchMain || Boolean(matchSub);
  });

  return (
    <div className="pt-24 bg-[#070709] min-h-screen text-gray-100">
      {/* 1. HERO SECTION */}
      <section className="py-16 lg:py-24 relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#C69440]/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-[#F5D791]/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="eyebrow-glow inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-gold-400 text-xs font-semibold mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI-Powered Creative &amp; Marketing Agency</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight leading-tight text-white">
            {SERVICES_SECTION_HEADER.heading}
          </h1>

          <p className="mt-6 text-base sm:text-lg text-gray-300 leading-relaxed max-w-2xl mx-auto">
            {SERVICES_SECTION_HEADER.description}
          </p>

          {/* Search bar */}
          <div className="mt-8 max-w-md mx-auto relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search services (e.g. UGC, reels, branding, product photo)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-full bg-[#111116] border border-white/[0.1] text-white placeholder-gray-500 text-xs focus:outline-none focus:border-gold-400 transition-colors shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* 2. EXACTLY 6 PRIMARY SERVICE CARDS */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-4 border-b border-white/[0.08]">
          <div>
            <h2 className="text-2xl font-display font-extrabold text-white">
              Our 6 Core Services
            </h2>
            <p className="text-xs text-gray-400 mt-1">
              Showing {filteredServices.length} of {PRIMARY_SERVICES.length} primary services · All prices in USD
            </p>
          </div>

          <Link
            to="/pricing"
            className="text-xs font-bold text-gold-400 hover:text-white inline-flex items-center gap-1.5 transition-colors"
          >
            <span>Compare Individual &amp; Monthly Pricing</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {filteredServices.length === 0 ? (
          <div className="text-center py-20 bg-[#111116] rounded-3xl border border-white/[0.08] p-8">
            <p className="text-sm font-semibold text-gray-300">
              No services matched your search query &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="mt-3 text-xs text-gold-400 font-bold hover:underline"
            >
              Clear Search Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredServices.map((srv, idx) => {
              const isCard06 = Boolean(srv.subServices);
              const serial = String(idx + 1).padStart(2, '0');

              return (
                <div
                  key={srv.id}
                  className={`rounded-3xl bg-[#111116] border border-white/[0.08] hover:border-gold-500/40 transition-all duration-300 overflow-hidden flex flex-col justify-between shadow-2xl ${
                    isCard06 ? 'md:col-span-2 lg:col-span-3' : ''
                  }`}
                >
                  {/* Card Header / Image */}
                  <div className="relative h-48 w-full overflow-hidden bg-black">
                    <img
                      src={srv.image}
                      alt={srv.title}
                      loading="lazy"
                      className="w-full h-full object-cover opacity-75"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111116] via-[#111116]/35 to-transparent" />
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-full bg-[#070709]/85 border border-gold-500/30 text-[10px] font-mono font-bold text-gold-400">
                        SERVICE {serial}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-[#070709]/85 border border-white/10 text-[10px] font-mono text-gray-200">
                        {srv.billingNote}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-display font-extrabold text-white">
                        {srv.title}
                      </h3>
                      <p className="mt-1.5 text-sm font-semibold text-gold-400">
                        {srv.headline}
                      </p>
                      <p className="mt-3 text-sm text-gray-300 leading-relaxed">
                        {srv.shortDescription}
                      </p>

                      {/* Standard Cards 01 - 05 */}
                      {!isCard06 && srv.included && (
                        <div className="mt-5 pt-5 border-t border-white/[0.06]">
                          <div className="text-[11px] font-mono uppercase tracking-wider text-gray-400 mb-3">
                            What&apos;s Included
                          </div>
                          <ul className="space-y-2">
                            {srv.included.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-xs text-gray-200"
                              >
                                <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Card 06: Two Distinct Sub-Services + Separate Visual Showcases */}
                      {isCard06 && (
                        <div className="mt-6 pt-6 border-t border-white/[0.08] space-y-6">
                          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {/* 6A: AI Product Photography */}
                            <div className="p-5 sm:p-6 rounded-2xl bg-[#0b0b0f] border border-white/[0.08] flex flex-col justify-between">
                              <div>
                                <div className="flex items-center justify-between gap-2 mb-2">
                                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-gold-400">
                                    <Camera className="w-4 h-4" />
                                    <span>A — {srv.subServices.productPhotography.title}</span>
                                  </span>
                                  <span className="text-xs font-mono font-bold text-white bg-white/[0.06] px-2.5 py-1 rounded-full">
                                    {srv.subServices.productPhotography.startingPrice}
                                  </span>
                                </div>
                                <p className="text-xs italic text-gray-300 mb-4">
                                  {srv.subServices.productPhotography.tagline}
                                </p>
                                <ul className="space-y-2 mb-5">
                                  {srv.subServices.productPhotography.included.map((item) => (
                                    <li
                                      key={item}
                                      className="flex items-start gap-2 text-xs text-gray-200"
                                    >
                                      <CheckCircle2 className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-0.5" />
                                      <span>{item}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              {/* Before / After AI Product Transformation Showcase */}
                              <div className="rounded-xl bg-[#111116] border border-gold-500/25 p-3">
                                <div className="text-[10px] font-mono uppercase tracking-wider text-gold-400 mb-2">
                                  Before / After AI Product Transformation
                                </div>
                                <div className="grid grid-cols-2 gap-2.5">
                                  <div className="relative rounded-lg overflow-hidden bg-black aspect-[4/3] border border-white/10">
                                    <img
                                      src="https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=80"
                                      alt="Raw product reference photo before AI scene"
                                      loading="lazy"
                                      className="w-full h-full object-cover grayscale opacity-75"
                                    />
                                    <span className="absolute bottom-1.5 left-1.5 px-2 py-0.5 rounded bg-black/80 text-[10px] font-mono text-gray-200">
                                      Before: Single Photo
                                    </span>
                                  </div>
                                  <div className="relative rounded-lg overflow-hidden bg-black aspect-[4/3] border border-gold-500/40">
                                    <img
                                      src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80"
                                      alt="AI-enhanced studio lifestyle product scene"
                                      loading="lazy"
                                      className="w-full h-full object-cover"
                                    />
                                    <span className="absolute bottom-1.5 left-1.5 px-2 py-0.5 rounded bg-[#070709]/85 border border-gold-500/40 text-[10px] font-mono text-gold-300">
                                      After: Studio Scene
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* 6B: Logo Design & Brand Identity */}
                            <div className="p-5 sm:p-6 rounded-2xl bg-[#0b0b0f] border border-white/[0.08] flex flex-col justify-between">
                              <div>
                                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-gold-400">
                                    <Palette className="w-4 h-4" />
                                    <span>B — {srv.subServices.brandIdentity.title}</span>
                                  </span>
                                  <span className="text-[11px] font-mono font-bold text-white bg-white/[0.06] px-2.5 py-1 rounded-full">
                                    Logo $399 · Identity $1,299
                                  </span>
                                </div>
                                <p className="text-xs italic text-gray-300 mb-4">
                                  {srv.subServices.brandIdentity.tagline}
                                </p>
                                <ul className="space-y-2 mb-5">
                                  {srv.subServices.brandIdentity.included.map((item) => (
                                    <li
                                      key={item}
                                      className="flex items-start gap-2 text-xs text-gray-200"
                                    >
                                      <CheckCircle2 className="w-3.5 h-3.5 text-gold-400 shrink-0 mt-0.5" />
                                      <span>{item}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              {/* Separate Logo-to-Brand-Identity Showcase */}
                              <div className="rounded-xl bg-[#111116] border border-white/[0.1] p-3">
                                <div className="text-[10px] font-mono uppercase tracking-wider text-gold-400 mb-2 flex items-center gap-1.5">
                                  <Layers className="w-3 h-3" />
                                  <span>Separate Logo-to-Brand-Identity Showcase</span>
                                </div>
                                <div className="grid grid-cols-2 gap-2.5">
                                  <div className="rounded-lg bg-[#070709] border border-white/10 p-3 flex flex-col justify-between aspect-[4/3]">
                                    <span className="text-[10px] font-mono text-gray-400">
                                      Step 1 · Logo System
                                    </span>
                                    <div className="my-auto text-center font-display font-extrabold text-xl tracking-tight text-white">
                                      MARK <span className="text-gold-400">01</span>
                                    </div>
                                    <span className="text-[10px] text-gray-400">
                                      Primary + Vector SVG
                                    </span>
                                  </div>
                                  <div className="rounded-lg bg-[#070709] border border-gold-500/35 p-3 flex flex-col justify-between aspect-[4/3]">
                                    <span className="text-[10px] font-mono text-gold-400">
                                      Step 2 · Full Identity
                                    </span>
                                    <div className="flex items-center gap-1.5 my-auto">
                                      <span className="w-4 h-4 rounded-full bg-[#070709] border border-white/30" />
                                      <span className="w-4 h-4 rounded-full bg-[#F5D791]" />
                                      <span className="w-4 h-4 rounded-full bg-[#C69440]" />
                                      <span className="w-4 h-4 rounded-full bg-[#FDFBF7]" />
                                    </div>
                                    <span className="text-[10px] text-gray-300">
                                      Colors, Type &amp; Guidelines
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-start gap-2.5 px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs text-gray-300">
                            <ShieldCheck className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                            <span>{srv.visualNote}</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Card Footer: Starting Price + CTA Button */}
                    <div className="mt-6 pt-5 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <div className="text-sm font-mono font-extrabold text-[#FFF1D2]">
                          {srv.startingPrice}
                        </div>
                        <div className="text-[11px] text-gray-400">
                          {srv.billingNote}
                        </div>
                      </div>

                      <Link
                        to={`/pricing#${srv.slug}`}
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-extrabold text-white bg-[#C69440] hover:bg-[#d19f4b] hover:shadow-glow-gold transition-all shrink-0"
                      >
                        <span>{srv.ctaLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* 3. CUSTOM RETAINER CALLOUT */}
      <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-[#111116] border border-white/[0.08] shadow-2xl relative overflow-hidden text-center">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#C69440]/10 rounded-full blur-3xl pointer-events-none" />
          <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-white mb-3">
            Need a Custom Creative Plan?
          </h3>
          <p className="text-sm text-gray-300 max-w-xl mx-auto mb-8 leading-relaxed">
            Combine one-time projects like AI UGC ads or brand identity with recurring monthly creative production—built around your exact goals.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/pricing"
              className="px-7 py-3.5 rounded-full bg-[#C69440] hover:bg-[#d19f4b] text-white text-xs font-extrabold shadow-glow-gold transition-all inline-flex items-center gap-2"
            >
              <span>Build Your Custom Plan</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="px-7 py-3.5 rounded-full bg-[#070709] hover:bg-[#191510] hover:text-[#F5D791] border border-white/[0.14] hover:border-[#C69440] hover:shadow-[0_0_24px_rgba(198,148,64,0.38)] text-white text-xs font-bold transition-all"
            >
              Contact Strategy Team
            </Link>
          </div>
        </div>
      </section>

      {/* 4. BOOKING WIDGET */}
      <BookingCalendarWidget />
    </div>
  );
}
