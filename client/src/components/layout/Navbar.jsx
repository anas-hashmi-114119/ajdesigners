import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, ArrowUpRight, Calendar } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const updateActiveSection = () => {
      setScrolled(window.scrollY > 15);
      if (location.pathname !== '/') return;

      const triggerY = window.innerHeight * 0.38;
      const tunnelEl = document.getElementById('showcase-tunnel');
      const servicesEl = document.getElementById('services-section');

      if (tunnelEl) {
        const rect = tunnelEl.getBoundingClientRect();
        if (rect.top <= triggerY && rect.bottom >= triggerY) {
          setActiveSection('showcase-tunnel');
          return;
        }
      }

      if (servicesEl) {
        const rect = servicesEl.getBoundingClientRect();
        if (rect.top <= triggerY && rect.bottom >= triggerY) {
          setActiveSection('services-section');
          return;
        }
      }

      setActiveSection('home');
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, [location.pathname]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/#hero-top', sectionId: 'home' },
    { name: 'Services', path: '/#services-section', sectionId: 'services-section' },
    { name: 'Portfolio', path: '/#showcase-tunnel', sectionId: 'showcase-tunnel' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'About', path: '/about' },
  ];

  const handleNavClick = (e, link) => {
    if (!link.path.includes('#')) return;
    e.preventDefault();
    const targetId = link.path.substring(link.path.indexOf('#') + 1);

    if (link.sectionId === 'home') {
      if (location.pathname === '/') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        window.history.pushState(null, '', '/');
      } else {
        navigate('/');
      }
      return;
    }

    if (location.pathname === '/') {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        window.history.pushState(null, '', `#${targetId}`);
      }
    } else {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 280);
    }
  };

  const isLinkActive = (link) => {
    if (location.pathname === '/') {
      return activeSection === link.sectionId;
    }
    return location.pathname === link.path;
  };

  const handleScheduleClick = (e) => {
    e.preventDefault();
    if (location.pathname === '/') {
      const calendarEl = document.getElementById('booking-calendar');
      if (calendarEl) {
        calendarEl.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate('/');
      setTimeout(() => {
        const calendarEl = document.getElementById('booking-calendar');
        if (calendarEl) {
          calendarEl.scrollIntoView({ behavior: 'smooth' });
        }
      }, 250);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#070709]/88 backdrop-blur-xl border-b border-white/[0.08] shadow-2xl py-2.5 sm:py-3'
          : 'bg-transparent py-3.5 sm:py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          {/* Logo Lockup: [AJ Logo] + Designers + Tagline */}
          <Link
            to="/"
            onClick={(e) => {
              if (location.pathname === '/') {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            data-navbar-logo="true"
            data-cursor-text="HOME"
            className="flex items-center gap-0.5 sm:gap-1 group shrink-0"
          >
            <div className="relative w-11 h-11 sm:w-12 sm:h-12 md:w-14 md:h-14 flex items-center justify-center shrink-0">
              {/* Soft Champagne Backlight so dark A & outline pop cleanly on #070709 */}
              <span
                className="absolute inset-0 rounded-full blur-md opacity-75 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255,241,210,0.28) 0%, rgba(198,147,65,0.12) 55%, transparent 75%)',
                }}
              />
              <img
                src="/logo.png"
                alt="AJ Designers Logo"
                className="relative w-full h-full object-contain brightness-110 drop-shadow-[0_0_12px_rgba(245,215,145,0.35)] group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            <div className="flex flex-col -ml-1 sm:-ml-1.5">
              <span className="font-display font-extrabold text-lg sm:text-xl md:text-[22px] tracking-tight text-white group-hover:text-gold-400 transition-colors leading-none">
                Designers<span className="text-gold-500">.</span>
              </span>
              <span className="text-[8px] sm:text-[9px] tracking-[0.12em] uppercase text-gray-300/85 font-semibold mt-1 whitespace-nowrap">
                AI-Powered Creative &amp; Marketing Agency
              </span>
            </div>
          </Link>

          {/* Center Links (Home, Services, Portfolio, Pricing, About) */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#111116]/85 border border-white/[0.08] px-2.5 py-1.5 rounded-full backdrop-blur-xl shadow-lg">
            {navLinks.map((link) => {
              const active = isLinkActive(link);
              const content = (
                <>
                  {active && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FFF1D2] via-[#F5D791] to-[#C69341] shadow-glow-gold -z-10"
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </>
              );

              if (link.path.includes('#')) {
                return (
                  <a
                    key={link.name}
                    href={link.path}
                    onClick={(e) => handleNavClick(e, link)}
                    data-cursor-text={link.name.toUpperCase()}
                    className={`relative px-4 py-2 text-xs rounded-full transition-colors duration-200 ${
                      active
                        ? 'text-black font-extrabold'
                        : 'text-gray-300 font-semibold hover:text-white hover:bg-white/[0.06]'
                    }`}
                  >
                    {content}
                  </a>
                );
              }

              return (
                <NavLink
                  key={link.name}
                  to={link.path}
                  end={link.path === '/'}
                  data-cursor-text={link.name.toUpperCase()}
                  className={() =>
                    `relative px-4 py-2 text-xs rounded-full transition-colors duration-200 ${
                      active
                        ? 'text-black font-extrabold'
                        : 'text-gray-300 font-semibold hover:text-white hover:bg-white/[0.06]'
                    }`
                  }
                >
                  {content}
                </NavLink>
              );
            })}
          </nav>

          {/* Right CTA Button: Schedule a Call */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <a
              href="#booking-calendar"
              onClick={handleScheduleClick}
              data-cursor-text="BOOK CALL"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-extrabold text-black bg-gradient-to-r from-[#FFF1D2] via-[#F5D791] to-[#C69341] hover:shadow-glow-gold hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 border border-white/30 shadow-md"
            >
              <Calendar className="w-3.5 h-3.5 text-black" />
              <span>Schedule a Call</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-90 text-black" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-xl bg-[#111116] border border-white/[0.08] text-gray-300 hover:text-white hover:border-gold-500/50 transition-colors focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[72px] bg-[#070709]/95 backdrop-blur-2xl border-b border-white/[0.08] px-6 py-6 space-y-4 shadow-2xl">
          <nav className="flex flex-col space-y-2">
            {navLinks.map((link) => {
              const active = isLinkActive(link);
              if (link.path.includes('#')) {
                return (
                  <a
                    key={link.name}
                    href={link.path}
                    onClick={(e) => {
                      setMobileMenuOpen(false);
                      handleNavClick(e, link);
                    }}
                    className={`px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                      active
                        ? 'bg-gradient-to-r from-[#FFF1D2] via-[#F5D791] to-[#C69341] text-black font-extrabold shadow-glow-gold'
                        : 'text-gray-300 hover:bg-white/[0.05] hover:text-white'
                    }`}
                  >
                    {link.name}
                  </a>
                );
              }
              return (
                <NavLink
                  key={link.name}
                  to={link.path}
                  end={link.path === '/'}
                  onClick={() => setMobileMenuOpen(false)}
                  className={() =>
                    `px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                      active
                        ? 'bg-gradient-to-r from-[#FFF1D2] via-[#F5D791] to-[#C69341] text-black font-extrabold shadow-glow-gold'
                        : 'text-gray-300 hover:bg-white/[0.05] hover:text-white'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              );
            })}
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-3 rounded-xl text-sm font-semibold text-gray-300 hover:bg-white/[0.05] hover:text-white"
            >
              Contact
            </Link>
          </nav>

          <div className="pt-3 border-t border-white/[0.08]">
            <a
              href="#booking-calendar"
              onClick={(e) => {
                setMobileMenuOpen(false);
                handleScheduleClick(e);
              }}
              className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-extrabold text-black bg-gradient-to-r from-[#FFF1D2] via-[#F5D791] to-[#C69341] shadow-glow-gold"
            >
              <Calendar className="w-4 h-4" />
              <span>Schedule a Strategy Call</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
