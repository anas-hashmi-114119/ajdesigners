import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Globe2, ArrowUpRight } from 'lucide-react';
import { InstagramIcon, LinkedinIcon, FacebookIcon } from '../common/SocialIcons';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#070709] text-gray-300 border-t border-white/[0.08] relative overflow-hidden">
      {/* Background ambient lighting (zero-cost radial gradient) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 40% 40% at 35% 15%, rgba(198, 147, 65, 0.09) 0%, transparent 70%), radial-gradient(ellipse 40% 40% at 72% 85%, rgba(138, 93, 32, 0.08) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-16 border-b border-white/[0.08]">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" data-cursor-text="HOME" className="inline-flex items-center gap-1.5 group">
              <div className="relative w-11 h-11 -ml-1.5 flex items-center justify-center shrink-0">
                <img
                  src="/logo.png?v=3"
                  alt="AJ Designers Logo"
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-2xl tracking-tight text-white group-hover:text-[#C69440] transition-colors leading-none">
                  Designers
                </span>
                <span className="text-[9px] tracking-[0.12em] uppercase text-gray-400 font-semibold mt-1">
                  AI-Powered Creative &amp; Marketing Agency
                </span>
              </div>
            </Link>

            <p className="text-sm text-gray-400 max-w-sm leading-relaxed">
              AJ Designers is an AI-powered creative and marketing agency specializing in product photography, brand identity, video ads, short-form content, and social media solutions for ambitious businesses.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                data-cursor-text="INSTAGRAM"
                className="w-10 h-10 rounded-xl bg-[#111116] border border-white/[0.08] flex items-center justify-center text-gray-400 hover:text-white hover:border-gold-500/50 hover:bg-gold-500/10 transition-all"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                data-cursor-text="LINKEDIN"
                className="w-10 h-10 rounded-xl bg-[#111116] border border-white/[0.08] flex items-center justify-center text-gray-400 hover:text-white hover:border-gold-500/50 hover:bg-gold-500/10 transition-all"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                data-cursor-text="FACEBOOK"
                className="w-10 h-10 rounded-xl bg-[#111116] border border-white/[0.08] flex items-center justify-center text-gray-400 hover:text-white hover:border-gold-500/50 hover:bg-gold-500/10 transition-all"
                aria-label="Facebook"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
            </div>

            <div className="pt-2 text-xs text-gray-400 flex items-center gap-2">
              <Globe2 className="w-4 h-4 text-gold-400 shrink-0" />
              <span>Global Remote Operations • Serving US, UK, Canada, Australia, UAE & Europe</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold tracking-widest uppercase text-white font-mono">Navigation</h4>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li>
                <Link to="/" className="hover:text-white transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">Services</Link>
              </li>
              <li>
                <Link to="/portfolio" className="hover:text-white transition-colors">Work</Link>
              </li>
              <li>
                <Link to="/industries" className="hover:text-white transition-colors">Industries</Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-white transition-colors">Pricing</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">About</Link>
              </li>
            </ul>
          </div>

          {/* Contact & Remote Operations */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold tracking-widest uppercase text-white font-mono">Inquiries</h4>
            <div className="space-y-3 text-xs text-gray-400">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold-400 shrink-0" />
                <a href="mailto:contact@ajdesigners.com" className="text-white hover:text-gold-400 transition-colors font-medium">
                  contact@ajdesigners.com
                </a>
              </div>
              <div className="p-3.5 rounded-xl bg-[#111116] border border-white/[0.08]">
                <span className="text-[11px] font-bold text-gray-200 block mb-1">
                  Global Remote Operations
                </span>
                <span className="text-[11px] text-gray-400 leading-relaxed block">
                  Collaborating with international clients worldwide across all global time zones (UTC-10 to UTC+12).
                </span>
              </div>
              <div>
                <a
                  href="#booking-calendar"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-gold-400 hover:text-gold-300"
                >
                  <span>Book Free Strategy Call</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Policy Links */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>© {currentYear} AJ Designers. All rights reserved. Founded by Joshua.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms & Conditions
            </Link>
            <Link to="/admin" className="hover:text-white transition-colors">
              Staff Portal
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Signature: Continuous Kinetic Brandmark Marquee */}
      <div className="w-full overflow-hidden select-none pointer-events-none border-t border-white/[0.04] pt-4 pb-2 relative z-10">
        <div className="animate-marquee flex items-center gap-8 sm:gap-14 whitespace-nowrap will-change-transform">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center shrink-0 pr-8 sm:pr-14">
              <span className="text-[13vw] sm:text-[14vw] lg:text-[15vw] font-display font-black leading-none tracking-tighter uppercase bg-gradient-to-b from-white/20 via-white/[0.05] to-transparent bg-clip-text text-transparent transform translate-y-2">
                AJDESIGNERS
              </span>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
