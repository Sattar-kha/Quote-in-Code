import { Mail, MapPin, Phone, Clock } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteContent';
import { BrandGlyph, GeometricPatternCover } from '../components/BrandGraphics';
import { InquiryForm } from '../components/InquiryForm';
import { SeoHead } from '../components/SeoHead';

interface ContactPageProps {
  onSuccessCountChange: (count: number) => void;
}

export function ContactPage({ onSuccessCountChange }: ContactPageProps) {
  return (
    <>
      <SeoHead
        title="Contact Us"
        description="Have an idea, a challenge, or a project in mind? Start a conversation with Quote in Code."
      />

      <section className="bg-white border-b border-[#E5E9F0]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-20 lg:py-28">
          <div className="max-w-3xl animate-qic-fade-up">
            <h1 className="type-h1 text-[#191919] mb-6">
              Let&apos;s Build Something Great Together.
            </h1>
            <p className="type-b1 text-[#404040] max-w-2xl">
              Have an idea, a challenge, or a project in mind? We&apos;d love to hear about it.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#FAFBFD]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Contact Form */}
            <div className="lg:col-span-7 bg-white border border-[#E5E9F0] p-6 sm:p-10">
              <div className="flex items-center gap-3 text-[#0D6DF2] mb-4">
                <BrandGlyph name="arcArrow" className="w-6 h-6" />
                <span className="text-[13px] font-semibold">Project Inquiry</span>
              </div>
              <h2 className="type-h3 text-[#191919] mb-2">Tell Us About Your Project</h2>
              <p className="type-b3 text-[#666666] mb-8">
                Complete the form below and our server will validate and save your inquiry securely.
              </p>

              <InquiryForm onSuccessCountChange={onSuccessCountChange} />
            </div>

            {/* Direct Contact Info + Brand Geometric Visual */}
            <div className="lg:col-span-5 space-y-8">
              <div className="bg-[#021C41] text-white p-8 sm:p-10 space-y-7">
                <div>
                  <h2 className="type-h3 text-white mb-2">Contact Information</h2>
                  <p className="text-[13px] text-white/65">
                    Editable placeholder details — replace with verified office information.
                  </p>
                </div>

                <ul className="space-y-5 text-[14px]">
                  <li className="flex items-start gap-4">
                    <Mail className="w-5 h-5 text-[#7DB4FA] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-[12px] text-white/60 mb-0.5">Email</p>
                      <a
                        href={`mailto:${SITE_CONFIG.contact.email}`}
                        className="text-white hover:text-[#7DB4FA] transition-colors break-all"
                      >
                        {SITE_CONFIG.contact.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <Phone className="w-5 h-5 text-[#7DB4FA] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-[12px] text-white/60 mb-0.5">Phone</p>
                      <p className="text-white">{SITE_CONFIG.contact.phone}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <MapPin className="w-5 h-5 text-[#7DB4FA] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-[12px] text-white/60 mb-0.5">Office Location</p>
                      <p className="text-white/90">{SITE_CONFIG.contact.address}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <Clock className="w-5 h-5 text-[#7DB4FA] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-[12px] text-white/60 mb-0.5">Hours</p>
                      <p className="text-white/90">{SITE_CONFIG.contact.hours}</p>
                    </div>
                  </li>
                </ul>

                <div className="pt-6 border-t border-white/15">
                  <p className="text-[12px] text-white/60 mb-3">Social Links</p>
                  <div className="flex flex-wrap gap-x-5 gap-y-2 text-[13px]">
                    {SITE_CONFIG.socialLinks.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        className="text-white/85 hover:text-white underline underline-offset-4 decoration-white/30 hover:decoration-white transition-colors"
                      >
                        {social.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="aspect-[16/10] border border-[#DCEAFF] overflow-hidden bg-white">
                <GeometricPatternCover variant="blue-lattice" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
