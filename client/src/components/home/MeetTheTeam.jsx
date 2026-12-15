import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { X, Mail, ArrowUpRight } from 'lucide-react';
import { InstagramIcon, LinkedinIcon } from '../common/SocialIcons';

const TEAM_MEMBERS = [
  {
    id: 'joshua',
    name: 'JOSHUA',
    designation: 'Founder & Managing Director',
    designationBadge: 'FOUNDER & CEO',
    image: '/joshua-founder.jpg',
    bio:
      'Joshua directs the strategic vision, enterprise accounts, and global market expansion at AJ Designers. With over a decade of hands-on experience in brand architecture, performance creative, and venture scaling, he founded the studio to bridge senior human art direction with modern AI production workflows.\n\nUnder his leadership, AJ Designers partners with ambitious e-commerce, SaaS, and consumer brands across North America, Europe, the Middle East, and Asia-Pacific—transforming fragmented marketing into cohesive brand identities, studio-grade AI product visuals, high-converting UGC video ads, and retention-driven social systems.\n\nEvery engagement is guided by a simple standard: design must do more than look impressive—it has to command attention in crowded feeds, communicate brand authority in seconds, and compound measurable commercial growth month after month.',
    socials: {
      linkedin: 'https://www.linkedin.com/in/joshua-haroon-b51488379/',
      facebook: 'https://www.facebook.com/joshuaharoon.08/',
      instagram: 'https://www.instagram.com/ajdesigners',
      email: 'mailto:contact@ajdesigners.com',
    },
  },
];

export default function MeetTheTeam() {
  const [expandedId, setExpandedId] = useState('joshua');
  const [hoveredId, setHoveredId] = useState(null);
  const containerRef = useRef(null);

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="team" className="py-16 lg:py-24 bg-[#070709] relative overflow-hidden border-t border-white/[0.06]">
      {/* Subtle Ambient Radial Gold Glow (zero-cost radial gradient) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none -z-10"
        style={{
          background:
            'radial-gradient(ellipse 50% 45% at 50% 50%, rgba(198, 147, 65, 0.1) 0%, transparent 72%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-left max-w-2xl space-y-2.5 mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-electric-500/10 border border-electric-500/20 text-electric-400 text-xs font-semibold eyebrow-glow">Executive Leadership</div>


          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold tracking-tight text-white leading-tight">
            Meet <span className="text-[#C69440]">The Founder.</span>
          </h2>
        </div>

        {/* Interactive Founder Spotlight */}
        <div
          ref={containerRef}
          className="flex items-center justify-start"
        >
          {TEAM_MEMBERS.map((member) => {
            const isExpanded = expandedId === member.id;
            const isHovered = hoveredId === member.id;

            return (
              <motion.div
                key={member.id}
                layout
                transition={{
                  duration: 0.4,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => {
                  if (!isExpanded) toggleExpand(member.id);
                }}
                onMouseEnter={() => setHoveredId(member.id)}
                onMouseLeave={() => setHoveredId(null)}
                data-cursor-text={isExpanded ? '' : 'VIEW'}
                className={`relative rounded-2xl overflow-hidden transition-all duration-300 transform-gpu shrink-0 ${isExpanded
                  ? 'w-full min-h-[380px] lg:min-h-[420px] bg-[#111116] border border-[#C69440]/40 shadow-[0_0_40px_rgba(198,148,64,0.18)] z-30 cursor-default'
                  : 'w-full max-w-[280px] sm:w-[270px] h-[340px] border border-white/[0.1] hover:border-[#C69440]/50 shadow-2xl cursor-pointer z-10 hover:-translate-y-1'
                  }`}
                style={{
                  borderRadius: '20px',
                }}
              >
                {/* ---------------------------------------------------------------- */}
                {/* EXPANDED STATE (IN-PLACE HORIZONTAL EXPANSION)                   */}
                {/* ---------------------------------------------------------------- */}
                {isExpanded ? (
                  <div className="flex flex-col md:flex-row h-full w-full">
                    {/* Left: Member Portrait Frame */}
                    <div className="w-full md:w-[320px] lg:w-[370px] h-[300px] md:h-auto shrink-0 relative bg-black overflow-hidden">
                      <img
                        src={member.image}
                        alt={`${member.name} - ${member.designation}`}
                        className="w-full h-full object-cover object-top grayscale-0"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#111116] via-transparent to-transparent opacity-60 md:opacity-0" />
                    </div>

                    {/* Right: Designation, Name, Bio, and Platform Links */}
                    <div className="flex-1 p-7 sm:p-9 lg:p-10 flex flex-col justify-between relative bg-[#111116]">
                      {/* Close Button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedId(null);
                        }}
                        aria-label="Close details"
                        className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/[0.08] hover:bg-[#C69440]/20 text-gray-400 hover:text-white border border-white/10 hover:border-[#C69440]/40 flex items-center justify-center transition-colors focus:outline-none"
                      >
                        <X className="w-4 h-4" />
                      </button>

                      {/* Header: Designation & Name */}
                      <div className="pr-10">
                        <div className="text-xs font-mono font-bold tracking-wider uppercase text-[#C69440]">
                          {member.designation}
                        </div>
                        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-white tracking-tight mt-1">
                          {member.name}
                        </h3>
                      </div>

                      {/* Bio Paragraph */}
                      <div className="text-xs sm:text-sm text-gray-300 leading-relaxed font-normal my-5 space-y-3 whitespace-pre-line">
                        {member.bio}
                      </div>

                      {/* Platforms Links */}
                      <div className="pt-3 border-t border-white/[0.08] flex items-center gap-2.5">
                        <a
                          href={member.socials.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="w-9 h-9 rounded-lg bg-[#181820] border border-white/[0.1] hover:border-[#C69440]/50 hover:bg-[#C69440]/10 text-gray-300 hover:text-white flex items-center justify-center transition-all"
                          aria-label={`${member.name} LinkedIn`}
                          title="LinkedIn"
                        >
                          <LinkedinIcon className="w-4 h-4 text-[#C69440]" />
                        </a>

                        <a
                          href={member.socials.facebook}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="w-9 h-9 rounded-lg bg-[#181820] border border-white/[0.1] hover:border-[#C69440]/50 hover:bg-[#C69440]/10 text-gray-300 hover:text-white flex items-center justify-center transition-all"
                          aria-label={`${member.name} Facebook`}
                          title="Facebook"
                        >
                          <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-[#C69440]" aria-hidden="true">
                            <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                          </svg>
                        </a>

                        <a
                          href={member.socials.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="w-9 h-9 rounded-lg bg-[#181820] border border-white/[0.1] hover:border-[#C69440]/50 hover:bg-[#C69440]/10 text-gray-300 hover:text-white flex items-center justify-center transition-all"
                          aria-label={`${member.name} Instagram`}
                          title="Instagram"
                        >
                          <InstagramIcon className="w-4 h-4 text-[#C69440]" />
                        </a>
                        <a
                          href={member.socials.email}
                          onClick={(e) => e.stopPropagation()}
                          className="w-9 h-9 rounded-lg bg-[#181820] border border-white/[0.1] hover:border-[#C69440]/50 hover:bg-[#C69440]/10 text-gray-300 hover:text-white flex items-center justify-center transition-all"
                          aria-label={`Email ${member.name}`}
                          title="Email"
                        >
                          <Mail className="w-4 h-4 text-[#C69440]" />
                        </a>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* ---------------------------------------------------------------- */
                  /* DEFAULT / COMPACT CARD STATE                                    */
                  /* ---------------------------------------------------------------- */
                  <div className="relative w-full h-full bg-[#111116] flex flex-col justify-end group">
                    {/* Profile Photo: Grayscale by default, color on hover */}
                    <div className="absolute inset-0 w-full h-full overflow-hidden">
                      <img
                        src={member.image}
                        alt={`${member.name} - ${member.designation}`}
                        className={`w-full h-full object-cover object-top transition-all duration-500 ease-out transform-gpu ${isHovered
                          ? 'grayscale-0 scale-105 contrast-100 brightness-100'
                          : 'grayscale contrast-[1.08] brightness-90'
                          }`}
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/45 to-transparent opacity-95" />
                    </div>

                    {/* Bottom Overlay */}
                    <div className="relative z-10 p-5 flex items-end justify-between gap-2">
                      <div>
                        <div className="text-[11px] font-mono font-bold tracking-widest uppercase text-[#C69440]">
                          {member.designationBadge}
                        </div>
                        <div className="text-lg font-display font-extrabold text-white tracking-tight mt-0.5">
                          {member.name}
                        </div>
                      </div>
                      <span className="w-8 h-8 rounded-full bg-white/[0.08] border border-white/15 flex items-center justify-center text-white/80 group-hover:bg-[#C69440] group-hover:text-white group-hover:border-[#C69440] transition-colors">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
