import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  CASE_STUDIES,
  HOME_FAQS,
  HOME_STATS,
  SERVICE_PILLARS,
  TESTIMONIALS,
  VALUE_PROPOSITIONS_HOME,
} from '../data/siteContent';
import {
  BrandGlyph,
  GeometricPatternCover,
  HeroAnimatedBackground,
  ServiceBranchConnectors,
  ServiceRosettePattern,
} from '../components/BrandGraphics';
import { FaqAccordion } from '../components/FaqAccordion';
import { HomeContactCard } from '../components/HomeContactCard';
import { SafeImage } from '../components/SafeImage';
import { ScrollReveal } from '../components/ScrollReveal';
import { SeoHead } from '../components/SeoHead';

interface HomePageProps {
  onSuccessCountChange: (count: number) => void;
}

export function HomePage({ onSuccessCountChange }: HomePageProps) {
  // Start Work peek carousel on "Making Every Journey Shared" (index 2) matching mockup
  const [workIndex, setWorkIndex] = useState(2);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [toggleOn, setToggleOn] = useState(true);

  const totalWork = CASE_STUDIES.length;
  const prevWorkIdx = (workIndex - 1 + totalWork) % totalWork;
  const nextWorkIdx = (workIndex + 1) % totalWork;

  const activeWork = CASE_STUDIES[workIndex];
  const prevWork = CASE_STUDIES[prevWorkIdx];
  const nextWork = CASE_STUDIES[nextWorkIdx];

  const activeTestimonial = TESTIMONIALS[testimonialIdx];

  // Show top 5 FAQs matching the clean mockup height (full list remains accessible cleanly)
  const homeFaqItems = HOME_FAQS.slice(0, 5);

  return (
    <>
      <SeoHead
        title="We Design. We Develop. We Manage. We Grow."
        description="Quote in Code is a technology and creative partner delivering end-to-end digital solutions, from branding and product design to software development and ongoing management."
      />

      {/* SECTION 01 — HERO (Exact animated SVG background from quote-in-code-background.html) */}
      <section className="relative bg-[#fbfcff] overflow-x-clip">
        <div className="relative lg:aspect-[1440/680] lg:min-h-[540px] lg:max-h-[720px] w-full bg-[#fbfcff]">
          {/* Single responsive animated SVG background instance */}
          <div className="relative w-full h-[230px] sm:h-[290px] lg:h-full lg:absolute lg:inset-0 overflow-hidden pointer-events-none">
            <HeroAnimatedBackground className="w-full h-full" />
          </div>

          {/* Content: stacked below wave on mobile/tablet, aligned right of (600, 430) across y=50% beam on desktop */}
          <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 py-10 sm:py-12 lg:py-0 lg:h-full">
            <div className="space-y-6 lg:space-y-0 lg:ml-[41.5%] xl:ml-[42%] max-w-xl lg:max-w-[680px] lg:h-full lg:grid lg:grid-rows-2">
              {/* Upper half: Headline resting just above the horizontal blue axis */}
              <div className="lg:flex lg:items-end lg:pb-12 xl:pb-16 animate-qic-fade-up">
                <h1 className="font-[var(--font-display)] text-[30px] sm:text-[38px] lg:text-[40px] xl:text-[48px] leading-[1.18] lg:leading-[1.16] tracking-[-0.035em] lg:tracking-[-0.04em] font-medium text-[#191919]">
                  Building Digital Solutions That
                  <br className="hidden xl:inline" /> Move Businesses Forward.
                </h1>
              </div>

              {/* Lower half: Supporting paragraph + Get Quote underlined link just below axis */}
              <div className="space-y-6 lg:flex lg:flex-col lg:justify-start lg:pt-10 xl:pt-14 animate-qic-fade-up-delay">
                <p className="text-[15px] lg:text-[14px] xl:text-[15px] leading-[1.68] lg:leading-[1.7] text-[#404040] lg:max-w-[540px]">
                  Quote in Code is a technology and creative partner delivering end-to-end digital
                  solutions, from branding and product design to software development, helping
                  businesses move forward with confidence.
                </p>

                <div>
                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-2 text-[14px] font-medium text-[#0D6DF2] border-b border-[#0D6DF2] pb-1 hover:text-[#0A58C8] hover:border-[#0A58C8] transition-colors whitespace-nowrap"
                  >
                    <span>Get Quote</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02 — ABOUT INTRODUCTION (White editorial split matching mockup) */}
      <section className="bg-white">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-24 lg:py-32">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
              <div className="lg:col-span-6">
                <h2 className="font-[var(--font-display)] text-[28px] sm:text-[34px] lg:text-[38px] leading-[1.24] tracking-[-0.03em] font-normal text-[#191919] max-w-[540px]">
                  We partner with ambitious businesses to turn complex challenges into reliable
                  digital solutions that create lasting value and measurable growth.
                </h2>
              </div>

              <div className="lg:col-span-6 lg:pt-32 xl:pt-40 space-y-10">
                <p className="text-[14px] sm:text-[15px] leading-[1.7] text-[#404040] max-w-[560px]">
                  We bring strategy, creativity, and technology together to help businesses move
                  forward. From the first idea to the final product, we focus on understanding your
                  goals, solving real problems, and delivering digital experiences built for
                  long-term success. Your growth is what drives our work.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-2">
                  {HOME_STATS.map((stat) => (
                    <div key={stat.id} className="space-y-2.5">
                      <div className="flex items-center gap-2.5">
                        <span className="text-[#0D6DF2] shrink-0">
                          <BrandGlyph name={stat.glyph} className="w-6 h-6" />
                        </span>
                        <span className="font-[var(--font-display)] text-[26px] lg:text-[30px] leading-none font-normal text-[#191919] tabular-nums">
                          {stat.value}
                        </span>
                      </div>
                      <p className="text-[12px] sm:text-[13px] leading-[1.55] text-[#666666]">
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

      {/* SECTION 03 — SERVICES (Deep Navy #021C41 with curved branch connectors + 3 rosette cards) */}
      <section className="bg-[#021C41] text-white">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 pt-24 lg:pt-28 pb-16 lg:pb-20">
          <ScrollReveal>
            <div className="text-center max-w-xl mx-auto">
              <h2 className="font-[var(--font-display)] text-[30px] sm:text-[36px] lg:text-[40px] leading-[1.18] tracking-[-0.03em] font-normal text-white">
                Everything Your Business
                <br />
                <span className="text-[#9AB4D6]">Needs to Move Forward.</span>
              </h2>
              <p className="mt-4 text-[13px] sm:text-[14px] leading-[1.65] text-white/60 max-w-md mx-auto">
                From creative ideas to powerful technology and continuous growth, we bring
                everything together under one roof.
              </p>
            </div>

            {/* Curved symmetrical connectors fanning to 3 hollow circle dots */}
            <div className="hidden lg:block -mb-[9px] mt-4">
              <ServiceBranchConnectors className="w-full h-[126px]" />
            </div>

            <div className="mt-12 lg:mt-0 grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
              {SERVICE_PILLARS.map((pillar) => (
                <article
                  key={pillar.key}
                  className="group bg-white text-[#191919] p-7 sm:p-8 flex flex-col justify-between"
                >
                  <div>
                    <h3 className="font-[var(--font-display)] text-[22px] font-medium text-[#191919] mb-6">
                      {pillar.title}
                    </h3>

                    {/* Centered pale-blue circular modular rosette matching mockup */}
                    <div className="flex items-center justify-center py-4 mb-6">
                      <ServiceRosettePattern
                        variant={pillar.key}
                        className="w-[152px] h-[152px] sm:w-[164px] sm:h-[164px]"
                      />
                    </div>

                    <ul className="space-y-2.5 mb-8">
                      {pillar.services.slice(0, 5).map((service) => (
                        <li key={service.id}>
                          <Link
                            to={`${pillar.path}#${service.id}`}
                            className="flex items-center justify-between text-[13px] text-[#404040] hover:text-[#0D6DF2] transition-colors py-1"
                          >
                            <span>{service.title}</span>
                            <span className="text-[#94A3B8] text-[15px] leading-none" aria-hidden="true">
                              +
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to={pillar.path}
                    className="inline-flex items-center gap-2.5 px-6 py-2.5 bg-[#0D6DF2] hover:bg-[#0A58C8] text-white text-[13px] font-medium transition-colors w-fit whitespace-nowrap"
                  >
                    <span>{pillar.cardCta}</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </article>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* SECTION 04 — EXPLORE OUR WORK (Deep Navy continuation with peeking white showcase carousel) */}
      <section className="bg-[#021C41] text-white overflow-x-clip pb-24 lg:pb-32 pt-14 lg:pt-20">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 mb-12 text-center">
          <ScrollReveal>
            <h2 className="font-[var(--font-display)] text-[30px] sm:text-[36px] lg:text-[40px] leading-[1.2] tracking-[-0.03em] font-normal text-white">
              Explore our Work
            </h2>
            <p className="mt-3 text-[13px] sm:text-[14px] leading-[1.65] text-white/60 max-w-md mx-auto">
              {activeWork.shortDescription}
            </p>
          </ScrollReveal>
        </div>

        {/* Horizontal Peek Carousel Layout */}
        <div className="relative flex items-stretch justify-center gap-6 lg:gap-8 px-4 lg:px-0">
          {/* Left Peeking Card (clickable on xl+ to slide left) */}
          <button
            type="button"
            onClick={() => setWorkIndex(prevWorkIdx)}
            aria-label={`View previous project: ${prevWork.title}`}
            className="hidden lg:flex shrink-0 w-[160px] xl:w-[220px] -ml-[90px] xl:-ml-[110px] bg-white/95 hover:bg-white transition-colors p-6 overflow-hidden opacity-90 cursor-pointer items-center justify-end text-left"
          >
            <div className="w-[260px] h-[240px] overflow-hidden shrink-0">
              {prevWork.image ? (
                <SafeImage
                  src={prevWork.image}
                  alt={prevWork.title}
                  className="w-full h-full object-cover"
                  fallbackVariant="slate-modules"
                />
              ) : (
                <GeometricPatternCover variant={prevWork.patternVariant} />
              )}
            </div>
          </button>

          {/* Center Active Featured White Showcase Card */}
          <div className="relative w-full max-w-[980px] bg-white text-[#191919] shrink-0 grid grid-cols-1 md:grid-cols-12 overflow-hidden">
            <div className="md:col-span-6 p-8 sm:p-10 lg:p-12 flex flex-col justify-between gap-10">
              <div className="space-y-5">
                <h3 className="font-[var(--font-display)] text-[26px] sm:text-[30px] leading-[1.2] tracking-[-0.03em] font-medium text-[#191919]">
                  {activeWork.title}
                </h3>
                <p className="text-[14px] leading-[1.68] text-[#666666] max-w-md">
                  {activeWork.shortDescription}
                </p>
                <div className="pt-1">
                  <Link
                    to={`/work/${activeWork.slug}`}
                    className="group inline-flex items-center gap-2.5 px-6 py-2.5 bg-[#0D6DF2] hover:bg-[#0A58C8] text-white text-[13px] font-medium transition-colors whitespace-nowrap"
                  >
                    <span>View Case Study</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>

              {/* 3 Bottom Metric Slots matching mockup */}
              {activeWork.metrics && activeWork.metrics.length > 0 && (
                <div className="grid grid-cols-3 gap-4 pt-6">
                  {activeWork.metrics.map((metric) => (
                    <div key={metric.label}>
                      <p className="font-[var(--font-display)] text-[20px] sm:text-[22px] font-medium text-[#191919] leading-none tabular-nums">
                        {metric.value}
                      </p>
                      <p className="mt-1.5 text-[11px] sm:text-[12px] text-[#666666]">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="md:col-span-6 relative min-h-[260px] md:min-h-[380px] bg-[#F4F7FC] overflow-hidden">
              {activeWork.image ? (
                <SafeImage
                  src={activeWork.image}
                  alt={activeWork.title}
                  className="w-full h-full object-cover"
                  fallbackVariant="blue-lattice"
                />
              ) : (
                <GeometricPatternCover variant={activeWork.patternVariant} />
              )}
            </div>
          </div>

          {/* Right Peeking Card (clickable on lg+ to slide right) */}
          <button
            type="button"
            onClick={() => setWorkIndex(nextWorkIdx)}
            aria-label={`View next project: ${nextWork.title}`}
            className="hidden lg:flex shrink-0 w-[160px] xl:w-[220px] -mr-[90px] xl:-mr-[110px] bg-white/95 hover:bg-white transition-colors p-8 overflow-hidden opacity-90 cursor-pointer flex-col justify-center items-start text-left"
          >
            <div className="w-[260px] space-y-3">
              <p className="font-[var(--font-display)] text-[22px] leading-[1.2] text-[#191919] line-clamp-2">
                {nextWork.title}
              </p>
              <p className="text-[12px] text-[#666666] line-clamp-2">{nextWork.shortDescription}</p>
            </div>
          </button>
        </div>

        {/* Clean Carousel Navigation Dots & Arrows */}
        <div className="max-w-[980px] mx-auto px-6 mt-8 flex items-center justify-between">
          <p className="text-[12px] text-white/50 tabular-nums">
            {String(workIndex + 1).padStart(2, '0')} / {String(totalWork).padStart(2, '0')} · Reference &amp; editable case studies
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setWorkIndex(prevWorkIdx)}
              aria-label="Previous case study"
              className="w-9 h-9 border border-white/25 hover:border-white text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setWorkIndex(nextWorkIdx)}
              aria-label="Next case study"
              className="w-9 h-9 border border-white/25 hover:border-white text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 05 — VALUE PROPOSITION ("When people do [toggle] work with us.") */}
      <section className="bg-white">
        <div className="max-w-[1160px] mx-auto px-6 lg:px-10 py-24 lg:py-28">
          <ScrollReveal>
            <div className="text-center mb-14 lg:mb-16">
              <h2 className="font-[var(--font-display)] text-[30px] sm:text-[36px] lg:text-[40px] leading-[1.18] tracking-[-0.03em] font-normal text-[#191919]">
                When people
                <br />
                <span className="inline-flex items-center justify-center gap-2.5 my-1">
                  <span className="text-[#0D6DF2] font-medium">do</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={toggleOn}
                    aria-label="Toggle collaboration switch"
                    onClick={() => setToggleOn((v) => !v)}
                    className={`relative inline-flex items-center w-[54px] h-[28px] rounded-full transition-colors duration-200 cursor-pointer ${
                      toggleOn ? 'bg-[#0D6DF2]' : 'bg-[#CBD5E1]'
                    }`}
                  >
                    <span
                      className={`inline-block w-[22px] h-[22px] rounded-full bg-white shadow-sm transition-transform duration-200 ${
                        toggleOn ? 'translate-x-[29px]' : 'translate-x-[3px]'
                      }`}
                    />
                  </button>
                </span>
                <br />
                work with us.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {VALUE_PROPOSITIONS_HOME.map((item) => (
                <div
                  key={item.title}
                  className="border border-[#E5E9F0] bg-white p-8 sm:p-10 space-y-5 hover:border-[#0D6DF2]/50 transition-colors"
                >
                  <div className="text-[#0D6DF2]">
                    <BrandGlyph name={item.glyph} className="w-8 h-8" />
                  </div>
                  <div className="space-y-2.5 pt-2">
                    <h3 className="font-[var(--font-display)] text-[20px] sm:text-[22px] font-medium text-[#191919]">
                      {item.title}
                    </h3>
                    <p className="text-[14px] leading-[1.65] text-[#666666] max-w-sm">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* SECTION 06 — TESTIMONIALS ("Good Work. / Real Relationships.") */}
      <section className="bg-white">
        <div className="max-w-[1160px] mx-auto px-6 lg:px-10 py-16 lg:py-24">
          <ScrollReveal>
            <div className="text-center mb-12 lg:mb-14">
              <h2 className="font-[var(--font-display)] text-[30px] sm:text-[36px] lg:text-[40px] leading-[1.18] tracking-[-0.03em] font-normal text-[#191919]">
                Good Work.
                <br />
                <span className="text-[#666666]">Real Relationships.</span>
              </h2>
            </div>

            <div className="border border-[#E5E9F0] bg-white">
              {/* Split Upper Content: Tall Portrait + Quote */}
              <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
                <div className="md:col-span-4 bg-[#EEF4FE] min-h-[280px] sm:min-h-[340px] overflow-hidden">
                  {activeTestimonial.portrait ? (
                    <SafeImage
                      src={activeTestimonial.portrait}
                      alt={activeTestimonial.clientName}
                      className="w-full h-full object-cover object-top"
                      fallbackVariant="navy-arcs"
                    />
                  ) : (
                    <GeometricPatternCover variant="blue-lattice" />
                  )}
                </div>

                <div className="md:col-span-8 p-8 sm:p-12 lg:p-16 flex flex-col justify-center gap-8">
                  <blockquote className="font-[var(--font-sans)] text-[17px] sm:text-[19px] leading-[1.6] text-[#191919] font-normal max-w-2xl">
                    {activeTestimonial.quote}
                  </blockquote>

                  <div>
                    <p className="font-[var(--font-display)] text-[15px] font-semibold text-[#191919]">
                      {activeTestimonial.clientName}
                    </p>
                    <p className="text-[13px] text-[#666666] mt-0.5">
                      {activeTestimonial.designation}
                    </p>
                  </div>
                </div>
              </div>

              {/* Attached 6-Cell Bottom Logo Selector Strip matching mockup */}
              <div
                role="tablist"
                aria-label="Client testimonials"
                className="grid grid-cols-3 sm:grid-cols-6 border-t border-[#E5E9F0] divide-x divide-[#E5E9F0]"
              >
                {TESTIMONIALS.map((item, idx) => {
                  const isActive = idx === testimonialIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setTestimonialIdx(idx)}
                      className={`relative py-4 px-3 flex items-center justify-center transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#EEF4FE] border-b-2 border-[#0D6DF2]'
                          : 'bg-white hover:bg-[#FAFBFD] grayscale opacity-60 hover:opacity-90'
                      }`}
                    >
                      <img
                        src="/assets/aistudio/quote_in_code_logo_8ac2fdcf.png"
                        alt={`Testimonial ${idx + 1}: ${item.clientName}`}
                        className="h-6 sm:h-7 w-auto object-contain"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* SECTION 07 — FAQ ("Got Question? / We got Answer") */}
      <section className="bg-white">
        <div className="max-w-[880px] mx-auto px-6 lg:px-10 py-20 lg:py-28">
          <ScrollReveal>
            <div className="text-center mb-12 lg:mb-14">
              <h2 className="font-[var(--font-display)] text-[30px] sm:text-[36px] lg:text-[40px] leading-[1.18] tracking-[-0.03em] font-normal text-[#191919]">
                Got Question?
                <br />
                <span className="text-[#666666]">We got Answer</span>
              </h2>
            </div>

            <FaqAccordion items={homeFaqItems} />
          </ScrollReveal>
        </div>
      </section>

      {/* SECTION 08 — CONTACT CARD ("Let's make it happen / Contact Us") on Deep Navy */}
      <section id="inquiry" className="bg-[#021C41] pt-20 lg:pt-24 pb-12 lg:pb-16">
        <div className="max-w-[1160px] mx-auto px-6 lg:px-10">
          <ScrollReveal>
            <HomeContactCard onSuccessCountChange={onSuccessCountChange} />
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
