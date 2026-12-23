import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../data/siteContent';
import { FooterBrandPattern } from './BrandGraphics';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#021C41] text-white overflow-hidden">
      {/* Subtle geometric brand pattern in background */}
      <FooterBrandPattern className="pointer-events-none absolute right-0 bottom-0 w-[560px] h-[360px] opacity-90" />

      <div className="relative max-w-[1280px] mx-auto px-6 lg:px-10 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/15">
          {/* Company Info */}
          <div className="lg:col-span-4 space-y-6">
            <Link
              to="/"
              className="inline-block bg-white px-4 py-2.5"
              aria-label="Quote in Code home"
            >
              <img
                src={SITE_CONFIG.logoSrc}
                alt="Quote in Code"
                className="h-8 w-auto object-contain"
              />
            </Link>
            <p className="type-b3 text-white/75 max-w-sm leading-relaxed">
              We design, develop, manage, and grow digital solutions that move businesses forward.
            </p>
            <p className="text-[13px] font-medium text-[#7DB4FA] tracking-wide">
              {SITE_CONFIG.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-[var(--font-display)] text-[15px] font-medium text-white mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3 text-[14px] text-white/75">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/work" className="hover:text-white transition-colors">Work</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About</Link></li>
              <li><Link to="/blog" className="hover:text-white transition-colors">Blog</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Our Services */}
          <div className="lg:col-span-3">
            <h3 className="font-[var(--font-display)] text-[15px] font-medium text-white mb-5">
              Our Services
            </h3>
            <ul className="space-y-3 text-[14px] text-white/75 mb-6">
              <li><Link to="/services/design" className="text-white hover:text-[#7DB4FA] font-medium transition-colors">Design</Link></li>
              <li><Link to="/services/develop" className="text-white hover:text-[#7DB4FA] font-medium transition-colors">Develop</Link></li>
              <li><Link to="/services/manage-grow" className="text-white hover:text-[#7DB4FA] font-medium transition-colors">Manage &amp; Grow</Link></li>
            </ul>
            <h4 className="font-[var(--font-display)] text-[13px] font-medium text-white/55 mb-3">
              Individual Services
            </h4>
            <ul className="space-y-2 text-[13px] text-white/70">
              <li><Link to="/services/design#logo-design" className="hover:text-white transition-colors">Logo Design</Link></li>
              <li><Link to="/services/design#brand-design" className="hover:text-white transition-colors">Brand Design</Link></li>
              <li><Link to="/services/design#ui-ux-design" className="hover:text-white transition-colors">UI/UX Design</Link></li>
              <li><Link to="/services/develop#website-development" className="hover:text-white transition-colors">Website Development</Link></li>
              <li><Link to="/services/develop#app-development" className="hover:text-white transition-colors">App Development</Link></li>
              <li><Link to="/services/develop#crm-development" className="hover:text-white transition-colors">CRM &amp; ERP Solutions</Link></li>
              <li><Link to="/services/manage-grow#seo" className="hover:text-white transition-colors">SEO &amp; Digital Marketing</Link></li>
            </ul>
          </div>

          {/* Contact Information & Social */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="font-[var(--font-display)] text-[15px] font-medium text-white mb-5">
                Contact
              </h3>
              <ul className="space-y-3 text-[14px] text-white/75">
                <li>
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="hover:text-white transition-colors break-all"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </li>
                <li>{SITE_CONFIG.contact.phone}</li>
                <li className="text-white/65 leading-relaxed">
                  {SITE_CONFIG.contact.address}
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-[var(--font-display)] text-[13px] font-medium text-white/55 mb-3">
                Connect
              </h4>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-white/75">
                {SITE_CONFIG.socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom legal bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-white/60">
          <p>&copy; {currentYear} Quote in Code. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/legal/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/legal/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
