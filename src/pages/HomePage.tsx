import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  CASE_STUDIES,
  HOME_FAQS,
  HOME_STATS,
  SERVICE_PILLARS,
  TESTIMONIALS,
  VALUE_PROPOSITIONS,
} from '../data/siteContent';
import {
  BrandGlyph,
  HeroWaveGraphic,
  ServicePillarGraphic,
} from '../components/BrandGraphics';
import { FaqAccordion } from '../components/FaqAccordion';
import { InquiryForm } from '../components/InquiryForm';
import { ProjectCard } from '../components/ProjectCard';
import { ScrollReveal } from '../components/ScrollReveal';
import { SeoHead } from '../components/SeoHead';

interface HomePageProps {
  onSuccessCountChange: (count: number) => void;
}

export function HomePage({ onSuccessCountChange }: HomePageProps) {
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const activeTestimonial = TESTIMONIALS[testimonialIdx];

  return (
    <>
      <SeoHead
        title="We Design. We Develop. We Manage. We Grow."
        description="Quote in Code is a technology and creative partner delivering end-to-end digital solutions, from branding and product design to software development and ongoing management."
      />

      {/* SECTION 01 — HERO (Closely matching Reference Image 01) */}
      <section className="relative bg-white overflow-x-clip">
        {/* Desktop reference composition */}
        <div className="relative min-h-[540px] lg:min-h-[600px] xl:min-h-[640px] flex flex-col lg:flex-row lg:items-center">
          {/* Left Blue Layered Wave entering flush from viewport edge */}
          <div className="relative w-full lg:w-[41%] h-[220px] sm:h-[280px] lg:h-[540px] xl:h-[580px] shrink-0 animate-qic-wave-reveal">
            <HeroWaveGraphic className="w-full h-full" />
            {/* On mobile, extend crisp blue axis across full width at center of wave */}
            <div className="lg:hidden absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[2px] bg-[#0D6DF2] pointer-events-none" />
          </div>

          {/* Continuous desktop horizontal convergence line running seamlessly from wave tip to far right edge */}
          <div
            className="hidden lg:block absolute left-[41%] right-0 top-1/2 -translate-y-[1px] h-[2px] bg-[#0D6DF2] animate-qic-line-extend pointer-events-none"
            aria-hidden="true"
          />

          {/* Right Side Typography split cleanly across the horizontal blue axis */}
          <div className="relative z-10 w-full lg:w-[59%] px-6 sm:px-10 lg:pl-8 xl:pl-14 lg:pr-10 xl:pr-16 py-10 lg:py-0">
            <div className="max-w-[700px] lg:min-h-[430px] flex flex-col justify-between">
              {/* Upper block above line */}
              <div className="lg:pb-12 xl:pb-14 lg:pt-8 animate-qic-fade-up">
                <h1 className="font-[var(--font-display)] text-[32px] sm:text-[40px] lg:text-[44px] xl:text-[48px] leading-[1.16] tracking-[-0.04em] font-medium text-[#191919]">
                  Building Digital Solutions That Move Businesses Forward.
                </h1>
              </div>

              {/* Lower block below line */}
              <div className="pt-6 lg:pt-12 xl:pt-14 space-y-7 animate-qic-fade-up-delay">
                <p className="type-b2 text-[#404040] max-w-[540px] leading-[1.65]">
                  Quote in Code is a technology and creative partner delivering end-to-end digital
                  solutions, from branding and product design to software development and ongoing
                  management. We help businesses turn ideas into meaningful digital experiences and
                  grow with confidence.
                </p>

                <div className="flex flex-wrap items-center gap-8">
                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-2.5 text-[14px] font-medium text-[#0D6DF2] border-b border-[#0D6DF2] pb-1.5 hover:text-[#0A58C8] hover:border-[#0A58C8] transition-colors whitespace-nowrap"
                  >
                    <span>Get a Quote</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    to="/work"
                    className="inline-flex items-center gap-2 text-[14px] font-medium text-[#191919] hover:text-[#0D6DF2] transition-colors pb-1.5 whitespace-nowrap"
                  >
                    <span>Explore Our Work</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02 — ABOUT INTRODUCTION (Split editorial composition matching Reference 01) */}
      <section className="bg-[#FAFBFD] border-t border-b border-[#EEF2F7]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-24 lg:py-32">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
              {/* Left Column: Large editorial statement */}
              <div className="lg:col-span-6">
                <h2 className="font-[var(--font-display)] text-[28px] sm:text-[34px] lg:text-[38px] leading-[1.24] tracking-[-0.03em] font-normal text-[#191919] max-w-[540px]">
                  We partner with ambitious businesses to turn complex challenges into reliable
                  digital solutions that create lasting value and measurable growth.
                </h2>
              </div>

              {/* Right Column: Supporting paragraph + 3 statistics below, offset downward like reference */}
              <div className="lg:col-span-6 lg:pt-36 space-y-12">
                <p className="type-b3 sm:text-[15px] leading-[1.7] text-[#404040] max-w-[540px]">
                  We bring strategy, creativity, and technology together to help businesses move
                  forward. From the first idea to the final product, we focus on understanding your
                  goals, solving real problems, and delivering digital experiences built for
                  long-term success. Your growth is what drives our work.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-2">
                  {HOME_STATS.map((stat) => (
                    <div key={stat.id} className="space-y-3">
                      <div className="flex items-center gap-2.5">
                        <span className="text-[#0D6DF2] shrink-0">
                          <BrandGlyph name={stat.glyph} className="w-7 h-7" />
                        </span>
                        <span className="font-[var(--font-display)] text-[28px] lg:text-[32px] leading-none font-normal text-[#191919] tabular-nums">
                          {stat.value}
                        </span>
                      </div>
                      <p className="text-[13px] font-medium text-[#191919]">{stat.label}</p>
                      <p className="text-[13px] leading-[1.55] text-[#666666]">
                        {stat.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* SECTION 03 — OUR SERVICES */}
      <section className="bg-white">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-24 lg:py-32">
          <ScrollReveal>
            <div className="max-w-2xl mb-16">
              <h2 className="type-h2 text-[#191919] mb-4">
                Everything Your Business Needs to Move Forward.
              </h2>
              <p className="type-b1 text-[#404040]">
                From creative ideas to powerful technology and continuous growth, we bring
                everything together under one roof.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
              {SERVICE_PILLARS.map((pillar) => (
                <article
                  key={pillar.key}
                  className="group flex flex-col border border-[#E5E9F0] bg-white hover:border-[#0D6DF2] transition-all duration-300"
                >
                  <Link
                    to={pillar.path}
                    className="block aspect-[14/9] overflow-hidden border-b border-[#E5E9F0]"
                    aria-label={`Explore ${pillar.title} services`}
                  >
                    <ServicePillarGraphic variant={pillar.key} />
                  </Link>

                  <div className="p-8 flex flex-col flex-1 justify-between gap-8">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="type-h3 text-[#191919] group-hover:text-[#0D6DF2] transition-colors">
                          {pillar.title}
                        </h3>
                        <span className="text-[#0D6DF2]">
                          <BrandGlyph name={pillar.glyph} className="w-6 h-6" />
                        </span>
                      </div>
                      <p className="type-b3 text-[#404040] leading-relaxed mb-6">
                        {pillar.cardDescription}
                      </p>

                      <ul className="space-y-2 border-t border-[#EEF2F7] pt-5">
                        {pillar.services.map((srv) => (
                          <li key={srv.id}>
                            <Link
                              to={`${pillar.path}#${srv.id}`}
                              className="text-[13px] font-medium text-[#404040] hover:text-[#0D6DF2] transition-colors flex items-center justify-between py-0.5"
                            >
                              <span>{srv.title}</span>
                              <span className="text-[#DCEAFF] group-hover:text-[#0D6DF2] transition-colors" aria-hidden="true">
                                +
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      to={pillar.path}
                      className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#0D6DF2] border-b border-[#0D6DF2]/40 group-hover:border-[#0D6DF2] pb-1 w-fit transition-colors whitespace-nowrap"
                    >
                      <span>{pillar.cardCta}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* SECTION 04 — SELECTED WORK (Editorial varied-proportion grid) */}
      <section className="bg-[#FAFBFD] border-t border-b border-[#EEF2F7]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-24 lg:py-32">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <h2 className="type-h2 text-[#191919] mb-4">
                  Work That Moves Businesses Forward.
                </h2>
                <p className="type-b2 text-[#404040]">
                  Explore how we combine strategy, design, and technology to solve real business
                  challenges. Entries below are editable sample case studies.
                </p>
              </div>
              <Link
                to="/work"
                className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#0D6DF2] border-b border-[#0D6DF2] pb-1 whitespace-nowrap shrink-0"
              >
                <span>View All Projects</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Varied editorial grid: 7/5 then 5/7 then 6/6 */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7">
                <ProjectCard project={CASE_STUDIES[0]} featured />
              </div>
              <div className="lg:col-span-5">
                <ProjectCard project={CASE_STUDIES[1]} />
              </div>
              <div className="lg:col-span-5">
                <ProjectCard project={CASE_STUDIES[2]} />
              </div>
              <div className="lg:col-span-7">
                <ProjectCard project={CASE_STUDIES[3]} featured />
              </div>
              <div className="lg:col-span-6">
                <ProjectCard project={CASE_STUDIES[4]} />
              </div>
              <div className="lg:col-span-6">
                <ProjectCard project={CASE_STUDIES[5]} />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* SECTION 05 — WHY CHOOSE US */}
      <section className="bg-white">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-24 lg:py-32">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              <div className="lg:col-span-4 space-y-5">
                <h2 className="type-h2 text-[#191919]">
                  Why Businesses Choose Quote in Code.
                </h2>
                <p className="type-b2 text-[#404040]">
                  We act as a dependable digital partner from first sketch through sustained growth.
                </p>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-12">
                {VALUE_PROPOSITIONS.map((item) => (
                  <div
                    key={item.number}
                    className="border-t border-[#DCEAFF] pt-7 space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-semibold text-[#0D6DF2] tabular-nums">
                        {item.number}
                      </span>
                      <span className="text-[#0D6DF2]">
                        <BrandGlyph name={item.glyph} className="w-6 h-6" />
                      </span>
                    </div>
                    <h3 className="type-h4 text-[#191919]">{item.title}</h3>
                    <p className="type-b3 text-[#404040] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* SECTION 06 — TESTIMONIALS */}
      <section className="bg-[#021C41] text-white">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-24 lg:py-28">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
              <div>
                <h2 className="type-h2 text-white mb-2">Good Work. Real Relationships.</h2>
                <p className="text-[13px] text-white/60">
                  Editable placeholder slots — replace with approved client feedback prior to launch.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                  }
                  aria-label="Previous testimonial"
                  className="w-11 h-11 border border-white/25 hover:border-white text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)}
                  aria-label="Next testimonial"
                  className="w-11 h-11 border border-white/25 hover:border-white text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start border-t border-white/15 pt-12">
              <div className="lg:col-span-2 flex items-center gap-3 text-[#7DB4FA]">
                <BrandGlyph name="openRing" className="w-8 h-8" />
                <span className="text-[14px] tabular-nums">
                  {String(testimonialIdx + 1).padStart(2, '0')} / {String(TESTIMONIALS.length).padStart(2, '0')}
                </span>
              </div>

              <div className="lg:col-span-10 space-y-8">
                <blockquote className="font-[var(--font-display)] text-[22px] sm:text-[26px] lg:text-[30px] leading-[1.35] font-normal text-white max-w-4xl">
                  {activeTestimonial.quote}
                </blockquote>
                <div className="text-[14px] text-white/75 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-semibold text-white">{activeTestimonial.clientName}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeTestimonial.designation}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeTestimonial.companyName}</span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* SECTION 07 — FAQ */}
      <section className="bg-white border-b border-[#E5E9F0]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-24 lg:py-32">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              <div className="lg:col-span-4 space-y-4">
                <h2 className="type-h2 text-[#191919]">Questions? We&apos;ve Got Answers.</h2>
                <p className="type-b2 text-[#404040]">
                  Clear details about our capabilities, process, timelines, and ongoing support.
                </p>
              </div>
              <div className="lg:col-span-8">
                <FaqAccordion items={HOME_FAQS} />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* SECTION 08 — CONTACT / PROJECT INQUIRY */}
      <section id="inquiry" className="bg-[#EEF4FE]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-24 lg:py-28">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              <div className="lg:col-span-4 space-y-6">
                <div className="text-[#0D6DF2]">
                  <BrandGlyph name="arcArrow" className="w-8 h-8" />
                </div>
                <h2 className="type-h2 text-[#191919]">Have a Project in Mind?</h2>
                <p className="type-b2 text-[#404040]">
                  Tell us what you&apos;re planning. Let&apos;s turn your ideas into something meaningful.
                </p>
                <div className="pt-4 border-t border-[#DCEAFF] text-[13px] text-[#666666] space-y-2">
                  <p className="font-medium text-[#191919]">Prefer a direct conversation?</p>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-[#0D6DF2] font-medium hover:underline"
                  >
                    <span>Visit full Contact page</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-8 bg-white border border-[#DCEAFF] p-6 sm:p-10">
                <InquiryForm onSuccessCountChange={onSuccessCountChange} compact />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
