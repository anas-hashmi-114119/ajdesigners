import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  X,
} from 'lucide-react';
import ProjectCard from '../components/common/ProjectCard';
import PortfolioFolderCard from '../components/portfolio/PortfolioFolderCard';
import PortfolioShowcaseModal from '../components/portfolio/PortfolioShowcaseModal';
import BookingCalendarWidget from '../components/common/BookingCalendarWidget';
import { SIX_SERVICE_CREATIVES, CATEGORIES, mergePortfolioShowcase } from '../data/portfolioShowcaseData';
import { settingsAPI } from '../services/api';

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [showcaseOverrides, setShowcaseOverrides] = useState({});
  const handleCloseModal = useCallback(() => setSelectedProject(null), []);

  useEffect(() => {
    let active = true;
    settingsAPI
      .get()
      .then((res) => {
        if (active && res.data?.success && res.data.settings?.portfolioShowcase) {
          setShowcaseOverrides(res.data.settings.portfolioShowcase);
        }
      })
      .catch((err) => console.error('Error loading portfolio showcase overrides:', err));
    return () => {
      active = false;
    };
  }, []);

  const services = useMemo(
    () => mergePortfolioShowcase(SIX_SERVICE_CREATIVES, showcaseOverrides),
    [showcaseOverrides]
  );

  const visibleProjects =
    activeCategory === 'All'
      ? services
      : services.filter((p) => p.category === activeCategory);

  return (
    <div className="pt-24 bg-[#070709] min-h-screen text-gray-100">
      {/* ========================================================= */}
      {/* 1. HERO SECTION                                           */}
      {/* ========================================================= */}
      <section className="py-12 lg:py-16 relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-gold-500/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-gold-700/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center text-center">
          <div className="eyebrow-glow inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#C69440]/10 border border-[#C69440]/25 text-[#C69440] text-xs font-semibold mb-6">

            <span>Creative Showcase &amp; Service Explorations</span>
          </div>

          <div className="flex flex-col items-center w-fit max-w-full">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight leading-tight text-white">
              Creative Work That <span className="bg-gradient-to-br from-[#FFF6DC] via-[#DFB05A] to-[#9A681C] bg-clip-text text-transparent block">Speaks for Itself.</span>
            </h1>

            <p className="mt-5 w-0 min-w-[85%] text-sm sm:text-base lg:text-lg text-gray-300 leading-relaxed text-center text-balance font-light">
              <span className='block'> Brand identities, AI product visuals, video ads,</span> and social content crafted with purpose.
            </p>

            <div className="mt-4 w-0 min-w-[78%] text-xs text-gray-400 text-center text-balance italic font-normal leading-relaxed">
              Selected showcase items are original studio concept projects.
            </div>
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
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap shrink-0 ${isActive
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
                index={services.indexOf(proj)}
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
      {selectedProject?.samples?.length > 0 && (
        <PortfolioShowcaseModal
          key={selectedProject._id}
          project={selectedProject}
          dossierIndex={services.indexOf(selectedProject)}
          onClose={handleCloseModal}
        />
      )}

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
