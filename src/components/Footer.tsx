import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ALL_INDIVIDUAL_SERVICES, SITE_CONFIG } from '../data/siteContent';
import { FooterHugeWordmark } from './BrandGraphics';

export function Footer() {
  const [lang, setLang] = useState<'EN' | 'HI'>('EN');

  // Group real services into 3 balanced centered rows matching the mockup matrix (no duplicates)
  const row1 = ALL_INDIVIDUAL_SERVICES.slice(0, 5); // Design (5)
  const row2 = ALL_INDIVIDUAL_SERVICES.slice(5, 10); // Develop (5)
  const row3 = ALL_INDIVIDUAL_SERVICES.slice(10, 14); // Manage & Grow (4)

  const renderTagRow = (items: typeof ALL_INDIVIDUAL_SERVICES) => (
    <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
      {items.map((service) => (
        <Link
          key={service.href}
          to={service.href}
          className="px-4 py-2 text-[12px] text-white/75 border border-white/15 bg-white/[0.02] hover:border-[#0D6DF2] hover:bg-[#0D6DF2]/10 hover:text-white transition-colors whitespace-nowrap"
        >
          {service.title}
        </Link>
      ))}
    </div>
  );

  return (
    <footer className="bg-[#021C41] text-white">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 pt-10 pb-8">
        {/* Top Service Tag Matrix (3 centered rows matching mockup) */}
        <div className="space-y-3 pb-20 lg:pb-24">
          {renderTagRow(row1)}
          {renderTagRow(row2)}
          {renderTagRow(row3)}
        </div>

        {/* Middle Navigation Links & Social Icons */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-8">
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-7 gap-y-3 text-[13px] text-white/75"
          >
            <Link to="/services/design" className="hover:text-white transition-colors">
              Services
            </Link>
            <Link to="/work" className="hover:text-white transition-colors">
              Work
            </Link>
            <Link to="/about" className="hover:text-white transition-colors">
              About
            </Link>
            <Link to="/blog" className="hover:text-white transition-colors">
              Blog
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
            <Link to="/about#careers" className="hover:text-white transition-colors">
              Careers
            </Link>
          </nav>

          {/* Crisp Social Icons matching mockup */}
          <div className="flex items-center gap-4 text-white/85">
            <a
              href={SITE_CONFIG.socialLinks[0].href}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="hover:text-[#0D6DF2] transition-colors"
            >
              <svg viewBox="0 0 20 20" fill="currentColor" className="w-[18px] h-[18px]" aria-hidden="true">
                <path d="M16.5 2h-13A1.5 1.5 0 0 0 2 3.5v13A1.5 1.5 0 0 0 3.5 18h13a1.5 1.5 0 0 0 1.5-1.5v-13A1.5 1.5 0 0 0 16.5 2ZM6.8 15.2H4.5V8.1h2.3v7.1ZM5.65 7.1a1.34 1.34 0 1 1 0-2.68 1.34 1.34 0 0 1 0 2.68Zm9.85 8.1h-2.3v-3.5c0-.84-.02-1.91-1.16-1.91-1.17 0-1.35.91-1.35 1.85v3.56H8.4V8.1h2.2v.97h.03c.31-.58 1.06-1.2 2.18-1.2 2.33 0 2.69 1.53 2.69 3.53v3.8Z" />
              </svg>
            </a>
            <a
              href={SITE_CONFIG.socialLinks[1].href}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="hover:text-[#0D6DF2] transition-colors"
            >
              <svg viewBox="0 0 20 20" fill="currentColor" className="w-[18px] h-[18px]" aria-hidden="true">
                <path d="M10 3.5c2.12 0 2.37.01 3.21.05.78.03 1.2.16 1.48.27.37.14.64.32.92.6.28.28.45.55.6.92.11.28.24.7.27 1.48.04.84.05 1.09.05 3.21s-.01 2.37-.05 3.21c-.03.78-.16 1.2-.27 1.48-.15.37-.32.64-.6.92-.28.28-.55.46-.92.6-.28.11-.7.24-1.48.27-.84.04-1.09.05-3.21.05s-2.37-.01-3.21-.05c-.78-.03-1.2-.16-1.48-.27a2.47 2.47 0 0 1-.92-.6 2.47 2.47 0 0 1-.6-.92c-.11-.28-.24-.7-.27-1.48C3.51 12.37 3.5 12.12 3.5 10s.01-2.37.05-3.21c.03-.78.16-1.2.27-1.48.14-.37.32-.64.6-.92.28-.28.55-.45.92-.6.28-.11.7-.24 1.48-.27.84-.04 1.09-.05 3.21-.05Zm0-1.5c-2.16 0-2.43.01-3.28.05-.85.04-1.43.17-1.94.37a3.92 3.92 0 0 0-1.42.92c-.43.43-.72.88-.92 1.42-.2.51-.33 1.09-.37 1.94C2.01 7.57 2 7.84 2 10s.01 2.43.05 3.28c.04.85.17 1.43.37 1.94.2.53.49.99.92 1.42.43.43.89.72 1.42.92.51.2 1.09.33 1.94.37.85.04 1.12.05 3.28.05s2.43-.01 3.28-.05c.85-.04 1.43-.17 1.94-.37.53-.2.99-.49 1.42-.92.43-.43.72-.89.92-1.42.2-.51.33-1.09.37-1.94.04-.85.05-1.12.05-3.28s-.01-2.43-.05-3.28c-.04-.85-.17-1.43-.37-1.94a3.92 3.92 0 0 0-.92-1.42 3.92 3.92 0 0 0-1.42-.92c-.51-.2-1.09-.33-1.94-.37C12.43 2.01 12.16 2 10 2Zm0 3.9a4.1 4.1 0 1 0 0 8.2 4.1 4.1 0 0 0 0-8.2Zm0 6.76a2.66 2.66 0 1 1 0-5.32 2.66 2.66 0 0 1 0 5.32Zm5.22-6.92a.96.96 0 1 1-1.92 0 .96.96 0 0 1 1.92 0Z" />
              </svg>
            </a>
            <a
              href={SITE_CONFIG.socialLinks[3].href}
              target="_blank"
              rel="noreferrer"
              aria-label="X"
              className="hover:text-[#0D6DF2] transition-colors"
            >
              <svg viewBox="0 0 20 20" fill="currentColor" className="w-[17px] h-[17px]" aria-hidden="true">
                <path d="M14.9 2.5h2.4l-5.24 5.99 6.17 8.16h-4.83l-3.78-4.95-4.33 4.95H2.89l5.6-6.41L2.57 2.5H7.5l3.42 4.52 3.98-4.52Zm-.84 12.71h1.33L6.82 3.86H5.39l8.67 11.35Z" />
              </svg>
            </a>
            <a
              href="https://www.behance.net/"
              target="_blank"
              rel="noreferrer"
              aria-label="Behance"
              className="hover:text-[#0D6DF2] transition-colors text-[15px] font-bold tracking-tight"
            >
              Bē
            </a>
            <a
              href={SITE_CONFIG.socialLinks[2].href}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="hover:text-[#0D6DF2] transition-colors"
            >
              <svg viewBox="0 0 20 20" fill="currentColor" className="w-[18px] h-[18px]" aria-hidden="true">
                <path d="M18 10a8 8 0 1 0-9.25 7.9v-5.59H6.72V10h2.03V8.24c0-2 1.19-3.11 3.02-3.11.87 0 1.79.16 1.79.16v1.96h-1.01c-.99 0-1.3.62-1.3 1.25V10h2.22l-.36 2.31h-1.86v5.59A8 8 0 0 0 18 10Z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Giant Full-Width Primary Blue Wordmark */}
        <div className="pt-2 pb-6">
          <FooterHugeWordmark />
        </div>

        {/* Bottom Legal & Language Row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-3 text-[12px] text-white/55">
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => setLang((prev) => (prev === 'EN' ? 'HI' : 'EN'))}
              className="hover:text-white transition-colors cursor-pointer"
              aria-label={`Current display language: ${lang}. Click to toggle.`}
            >
              <span className={lang === 'EN' ? 'text-white' : ''}>EN</span>
              <span className="mx-0.5">/</span>
              <span className={lang === 'HI' ? 'text-white' : ''}>HI</span>
            </button>
            <Link to="/legal/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/legal/terms" className="hover:text-white transition-colors">
              Terms and Condition
            </Link>
          </div>
          <p>@quoteincode 2026</p>
        </div>
      </div>
    </footer>
  );
}
