import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { CASE_STUDIES, type ServicePillar } from '../data/siteContent';
import { BrandGlyph, GeometricPatternCover } from './BrandGraphics';
import { FaqAccordion } from './FaqAccordion';
import { ProjectCard } from './ProjectCard';
import { ScrollReveal } from './ScrollReveal';
import { SeoHead } from './SeoHead';

interface ServicePageTemplateProps {
  pillar: ServicePillar;
}

export function ServicePageTemplate({ pillar }: ServicePageTemplateProps) {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        window.setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      }
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [location.hash, pillar.key]);

  const relatedWork = CASE_STUDIES.filter((c) => c.pillar === pillar.key).slice(0, 2);

  return (
    <>
      <SeoHead
        title={`${pillar.title} Services`}
        description={pillar.heroSupporting}
      />

      {/* Dedicated Hero */}
      <section className="relative bg-white border-b border-[#E5E9F0] overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 animate-qic-fade-up">
              <div className="flex items-center gap-2 text-[13px] text-[#666666] mb-5">
                <Link to="/" className="hover:text-[#0D6DF2] transition-colors">Home</Link>
                <span aria-hidden="true">/</span>
                <span>Services</span>
                <span aria-hidden="true">/</span>
                <span className="text-[#0D6DF2] font-medium">{pillar.title}</span>
              </div>
              <h1 className="type-h1 text-[#191919] mb-6 max-w-2xl">
                {pillar.heroHeadline}
              </h1>
              <p className="type-b1 text-[#404040] max-w-xl mb-9">
                {pillar.heroSupporting}
              </p>
              <div className="flex flex-wrap items-center gap-6">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#0D6DF2] hover:bg-[#0A58C8] text-white text-[14px] font-medium transition-colors whitespace-nowrap"
                >
                  <span>Start a {pillar.title} Project</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href={`#${pillar.services[0].id}`}
                  className="inline-flex items-center gap-2 text-[14px] font-medium text-[#191919] border-b border-[#191919]/30 hover:border-[#0D6DF2] hover:text-[#0D6DF2] pb-1 transition-colors whitespace-nowrap"
                >
                  <span>Explore Capabilities</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 animate-qic-fade-up-delay">
              <div className="aspect-[4/3] border border-[#DCEAFF] overflow-hidden bg-[#EEF4FE]">
                <GeometricPatternCover
                  variant={
                    pillar.key === 'design'
                      ? 'blue-lattice'
                      : pillar.key === 'develop'
                      ? 'modules'
                      : 'navy-arcs'
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition & Anchor Nav */}
      <section className="bg-[#F7F9FC] border-b border-[#E5E9F0]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7">
              <h2 className="type-h2 text-[#191919] mb-4">{pillar.introHeading}</h2>
              <p className="type-b2 text-[#404040] max-w-2xl">{pillar.introBody}</p>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[12px] font-medium text-[#666666] mb-3">Jump to a service</p>
              <nav className="flex flex-wrap gap-2" aria-label={`${pillar.title} services`}>
                {pillar.services.map((service) => (
                  <a
                    key={service.id}
                    href={`#${service.id}`}
                    className="px-3.5 py-2 text-[13px] font-medium bg-white border border-[#DCEAFF] text-[#191919] hover:border-[#0D6DF2] hover:text-[#0D6DF2] transition-colors whitespace-nowrap"
                  >
                    {service.title}
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </div>
      </section>

      {/* Individual Service Sections */}
      <div>
        {pillar.services.map((service, idx) => {
          const isReversed = idx % 2 === 1;
          const isTinted = idx % 2 === 1;
          return (
            <section
              key={service.id}
              id={service.id}
              className={`scroll-mt-24 border-b border-[#E5E9F0] ${
                isTinted ? 'bg-[#F7F9FC]' : 'bg-white'
              }`}
            >
              <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-20 lg:py-24">
                <ScrollReveal>
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                    <div
                      className={`lg:col-span-7 space-y-6 ${
                        isReversed ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <div className="flex items-center gap-3 text-[#0D6DF2]">
                        <BrandGlyph name={service.glyph} className="w-6 h-6" />
                        <span className="text-[14px] font-semibold tabular-nums">
                          {service.number}. {pillar.title}
                        </span>
                      </div>

                      <h2 className="type-h2 text-[#191919]">{service.title}</h2>
                      <p className="type-b1 text-[#191919]/85">{service.shortIntro}</p>
                      <p className="type-b2 text-[#404040] leading-relaxed">
                        {service.description}
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                        <div>
                          <h3 className="font-[var(--font-display)] text-[15px] font-medium text-[#191919] mb-4">
                            Key Capabilities
                          </h3>
                          <ul className="space-y-2.5">
                            {service.capabilities.map((cap) => (
                              <li key={cap} className="flex items-start gap-2.5 text-[14px] text-[#404040]">
                                <Check className="w-4 h-4 text-[#0D6DF2] shrink-0 mt-0.5" aria-hidden="true" />
                                <span>{cap}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h3 className="font-[var(--font-display)] text-[15px] font-medium text-[#191919] mb-4">
                            Key Benefits
                          </h3>
                          <ul className="space-y-2.5">
                            {service.benefits.map((benefit) => (
                              <li key={benefit} className="flex items-start gap-2.5 text-[14px] text-[#404040]">
                                <span
                                  className="w-1.5 h-1.5 rounded-full bg-[#021C41] shrink-0 mt-2"
                                  aria-hidden="true"
                                />
                                <span>{benefit}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="pt-4">
                        <Link
                          to="/contact"
                          className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#0D6DF2] border-b border-[#0D6DF2] pb-1 hover:text-[#0A58C8] transition-colors"
                        >
                          <span>Discuss {service.title}</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>

                    <div
                      className={`lg:col-span-5 ${
                        isReversed ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div className="aspect-[4/3] border border-[#DCEAFF] overflow-hidden bg-white">
                        <GeometricPatternCover variant={service.visualVariant} />
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </section>
          );
        })}
      </div>

      {/* Process / Workflow */}
      <section className="bg-[#021C41] text-white">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-20 lg:py-24">
          <ScrollReveal>
            <div className="max-w-xl mb-14">
              <h2 className="type-h2 text-white mb-4">How We Deliver {pillar.title}.</h2>
              <p className="type-b2 text-white/75">
                A clear, collaborative workflow designed to keep every stakeholder aligned from discovery through launch.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {pillar.process.map((item) => (
                <div key={item.step} className="border-t border-white/20 pt-6 space-y-3">
                  <span className="text-[14px] font-semibold text-[#7DB4FA] tabular-nums">
                    {item.step}
                  </span>
                  <h3 className="font-[var(--font-display)] text-[20px] font-medium text-white">
                    {item.title}
                  </h3>
                  <p className="text-[14px] text-white/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-white border-b border-[#E5E9F0]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-20 lg:py-24">
          <ScrollReveal>
            <h2 className="type-h2 text-[#191919] mb-12">Built for Practical Impact.</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {pillar.benefits.map((b) => (
                <div key={b.title} className="space-y-4 border-t border-[#DCEAFF] pt-6">
                  <div className="text-[#0D6DF2]">
                    <BrandGlyph name={b.glyph} className="w-7 h-7" />
                  </div>
                  <h3 className="type-h4 text-[#191919]">{b.title}</h3>
                  <p className="type-b3 text-[#404040] leading-relaxed">{b.description}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Related Work */}
      {relatedWork.length > 0 && (
        <section className="bg-[#F7F9FC] border-b border-[#E5E9F0]">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-20 lg:py-24">
            <ScrollReveal>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
                <div>
                  <h2 className="type-h2 text-[#191919] mb-3">Related Work.</h2>
                  <p className="type-b2 text-[#404040]">
                    Editable sample case studies connected to our {pillar.title.toLowerCase()} capabilities.
                  </p>
                </div>
                <Link
                  to="/work"
                  className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#0D6DF2] border-b border-[#0D6DF2] pb-1 whitespace-nowrap"
                >
                  <span>View All Projects</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {relatedWork.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* Page FAQs */}
      <section className="bg-white border-b border-[#E5E9F0]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-20 lg:py-24">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-4">
                <h2 className="type-h2 text-[#191919] mb-4">Common Questions.</h2>
                <p className="type-b2 text-[#404040]">
                  Quick answers about working with our {pillar.title.toLowerCase()} team.
                </p>
              </div>
              <div className="lg:col-span-8">
                <FaqAccordion items={pillar.faqs} />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Bottom Contact CTA */}
      <section className="bg-[#EEF4FE]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-20 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="type-h2 text-[#191919] mb-3">
              Ready to Move Your {pillar.title} Goals Forward?
            </h2>
            <p className="type-b2 text-[#404040]">
              Share what you are planning and we will follow up with a clear scope and recommended next steps.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#0D6DF2] hover:bg-[#0A58C8] text-white text-[15px] font-medium transition-colors whitespace-nowrap shrink-0"
          >
            <span>Start a Conversation</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
