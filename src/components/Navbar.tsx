import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { SERVICE_PILLARS, SITE_CONFIG } from '../data/siteContent';
import { BrandGlyph } from './BrandGraphics';

export function Navbar() {
  const location = useLocation();
  const [megaPinned, setMegaPinned] = useState(false);
  const [megaHovered, setMegaHovered] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const hoverTimerRef = useRef<number | null>(null);

  const megaOpen = megaPinned || megaHovered;
  const isServicesActive = location.pathname.startsWith('/services');

  const closeMega = () => {
    if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    setMegaPinned(false);
    setMegaHovered(false);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    closeMega();
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        closeMega();
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeMega();
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const handleMouseEnter = () => {
    if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    setMegaHovered(true);
  };

  const handleMouseLeave = () => {
    if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = window.setTimeout(() => setMegaHovered(false), 180);
  };

  const handleServicesClick = () => {
    if (megaPinned) {
      closeMega();
    } else {
      setMegaPinned(true);
      setMegaHovered(true);
    }
  };

  const setMegaOpen = (val: boolean) => {
    if (!val) closeMega();
    else setMegaPinned(true);
  };

  const navLinkClass = (active: boolean) =>
    `relative py-2 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors ${
      active ? 'text-[#0D6DF2]' : 'text-[#191919] hover:text-[#0D6DF2]'
    }`;

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled || megaOpen
          ? 'bg-white/98 backdrop-blur-sm border-b border-[#E5E9F0]'
          : 'bg-white border-b border-transparent'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 h-[76px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand Logo */}
        <Link
          to="/"
          className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-[#0D6DF2]"
          aria-label="Quote in Code home"
        >
          <img
            src={SITE_CONFIG.logoSrc}
            alt="Quote in Code"
            className="h-9 md:h-10 w-auto object-contain"
          />
        </Link>

        {/* Zone 2 & 3: Right-aligned Primary Links + Start Project CTA matching mockup */}
        <div className="flex items-center gap-8 shrink-0">
          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary navigation">
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                aria-expanded={megaOpen}
                aria-haspopup="menu"
                onClick={handleServicesClick}
                className={`${navLinkClass(isServicesActive || megaOpen)} flex items-center gap-1 cursor-pointer`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 opacity-60 transition-transform duration-200 ${megaOpen ? 'rotate-180 opacity-100 text-[#0D6DF2]' : ''}`}
                  aria-hidden="true"
                />
                {isServicesActive && (
                  <span className="absolute left-0 right-0 -bottom-[2px] h-[2px] bg-[#0D6DF2]" />
                )}
              </button>

              {/* 3-Column Mega Menu with top hover bridge */}
              <div
                role="menu"
                aria-label="Services menu"
                aria-hidden={!megaOpen}
                className={`fixed left-0 right-0 top-[76px] z-50 bg-white border-b border-[#E5E9F0] shadow-[0_18px_40px_-20px_rgba(2,28,65,0.14)] transition-all duration-200 origin-top ${
                  megaOpen
                    ? 'opacity-100 translate-y-0 visible pointer-events-auto'
                    : 'opacity-0 -translate-y-2 invisible pointer-events-none'
                }`}
              >
                {/* Invisible hover bridge above panel */}
                <div className="absolute -top-6 left-0 right-0 h-6" aria-hidden="true" />
                <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-10 grid grid-cols-3 gap-10">
                  {SERVICE_PILLARS.map((pillar) => (
                    <div
                      key={pillar.key}
                      className="flex flex-col justify-between border-r border-[#EEF2F7] last:border-r-0 pr-8 last:pr-0"
                    >
                      <div>
                        <div className="flex items-center gap-3 mb-4">
                          <span className="text-[#0D6DF2]">
                            <BrandGlyph name={pillar.glyph} className="w-6 h-6" />
                          </span>
                          <h3 className="font-[var(--font-display)] text-[18px] font-medium text-[#191919]">
                            {pillar.title}
                          </h3>
                        </div>
                        <ul className="space-y-2.5 mb-6">
                          {pillar.services.map((service) => (
                            <li key={service.id}>
                              <Link
                                role="menuitem"
                                tabIndex={megaOpen ? 0 : -1}
                                to={`${pillar.path}#${service.id}`}
                                onClick={() => setMegaOpen(false)}
                                className="group flex items-center justify-between text-[14px] text-[#404040] hover:text-[#0D6DF2] transition-colors py-1"
                              >
                                <span>{service.title}</span>
                                <ArrowRight
                                  className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#0D6DF2]"
                                  aria-hidden="true"
                                />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <Link
                        role="menuitem"
                        tabIndex={megaOpen ? 0 : -1}
                        to={pillar.path}
                        onClick={() => setMegaOpen(false)}
                        className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#0D6DF2] border-b border-[#0D6DF2]/50 hover:border-[#0D6DF2] pb-1 w-fit transition-colors whitespace-nowrap"
                      >
                        <span>{pillar.menuCta}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <Link to="/work" className={navLinkClass(location.pathname.startsWith('/work'))}>
              Work
              {location.pathname.startsWith('/work') && (
                <span className="absolute left-0 right-0 -bottom-[2px] h-[2px] bg-[#0D6DF2]" />
              )}
            </Link>
            <Link to="/about" className={navLinkClass(location.pathname === '/about')}>
              About
              {location.pathname === '/about' && (
                <span className="absolute left-0 right-0 -bottom-[2px] h-[2px] bg-[#0D6DF2]" />
              )}
            </Link>
            <Link to="/contact" className={navLinkClass(location.pathname === '/contact')}>
              Contact
              {location.pathname === '/contact' && (
                <span className="absolute left-0 right-0 -bottom-[2px] h-[2px] bg-[#0D6DF2]" />
              )}
            </Link>
            <Link to="/blog" className={navLinkClass(location.pathname.startsWith('/blog'))}>
              Blog
              {location.pathname.startsWith('/blog') && (
                <span className="absolute left-0 right-0 -bottom-[2px] h-[2px] bg-[#0D6DF2]" />
              )}
            </Link>
          </nav>

          <Link
            to="/contact"
            className="hidden lg:inline-flex items-center justify-center px-6 py-2.5 bg-[#0D6DF2] hover:bg-[#0A58C8] text-white text-[14px] font-medium transition-colors whitespace-nowrap shrink-0"
          >
            Start Project
          </Link>

          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#191919] hover:text-[#0D6DF2] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`lg:hidden fixed inset-x-0 top-[76px] bottom-0 z-50 bg-white overflow-y-auto transition-all duration-300 ${
          mobileOpen
            ? 'opacity-100 translate-y-0 visible pointer-events-auto'
            : 'opacity-0 -translate-y-3 invisible pointer-events-none'
        }`}
        aria-hidden={!mobileOpen}
      >
        <nav className="px-6 py-8 flex flex-col gap-2" aria-label="Mobile navigation">
          <div className="border-b border-[#E5E9F0] pb-3">
            <button
              type="button"
              onClick={() => setMobileServicesOpen((p) => !p)}
              aria-expanded={mobileServicesOpen}
              className="w-full py-3 flex items-center justify-between text-[18px] font-[var(--font-display)] font-medium text-[#191919] cursor-pointer"
            >
              <span>Services</span>
              <ChevronDown
                className={`w-5 h-5 text-[#0D6DF2] transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {mobileServicesOpen && (
              <div className="pl-2 pt-2 pb-4 space-y-6">
                {SERVICE_PILLARS.map((pillar) => (
                  <div key={pillar.key}>
                    <Link
                      to={pillar.path}
                      className="flex items-center gap-2 text-[15px] font-semibold text-[#0D6DF2] mb-2"
                    >
                      <BrandGlyph name={pillar.glyph} className="w-4 h-4" />
                      <span>{pillar.title}</span>
                    </Link>
                    <ul className="space-y-1.5 pl-6 border-l border-[#DCEAFF]">
                      {pillar.services.map((service) => (
                        <li key={service.id}>
                          <Link
                            to={`${pillar.path}#${service.id}`}
                            className="block py-1 text-[14px] text-[#404040] hover:text-[#0D6DF2]"
                          >
                            {service.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>

          {[
            { label: 'Work', to: '/work' },
            { label: 'About', to: '/about' },
            { label: 'Blog', to: '/blog' },
            { label: 'Contact', to: '/contact' },
          ].map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="py-4 border-b border-[#E5E9F0] text-[18px] font-[var(--font-display)] font-medium text-[#191919] hover:text-[#0D6DF2]"
            >
              {link.label}
            </Link>
          ))}

          <Link
            to="/contact"
            className="mt-6 w-full py-3.5 bg-[#0D6DF2] hover:bg-[#0A58C8] text-white text-center text-[15px] font-medium transition-colors"
          >
            Start Project
          </Link>
        </nav>
      </div>
    </header>
  );
}
