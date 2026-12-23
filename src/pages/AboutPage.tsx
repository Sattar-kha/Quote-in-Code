import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail } from 'lucide-react';
import {
  ABOUT_PROCESS_STEPS,
  CAREER_ROLES,
  SERVICE_PILLARS,
  SITE_CONFIG,
  type CareerRole,
} from '../data/siteContent';
import { BrandGlyph } from '../components/BrandGraphics';
import { CareerApplyModal } from '../components/CareerApplyModal';
import { SafeImage } from '../components/SafeImage';
import { ScrollReveal } from '../components/ScrollReveal';
import { SeoHead } from '../components/SeoHead';

const BELIEFS = [
  {
    title: 'Design With Purpose',
    description:
      'Visual craft exists to clarify complex ideas, strengthen trust, and guide users smoothly toward meaningful outcomes.',
    glyph: 'openRing' as const,
  },
  {
    title: 'Technology Built to Last',
    description:
      'We favor clean architecture, readable code, and thoughtful integrations over fragile shortcuts.',
    glyph: 'shieldArc' as const,
  },
  {
    title: 'Transparent Collaboration',
    description:
      'Open reviews, honest timelines, and shared context help our clients make informed decisions at every milestone.',
    glyph: 'orbitNodes' as const,
  },
  {
    title: 'Growth Beyond Launch',
    description:
      'Shipping is the beginning of a product’s real life. We stand alongside teams to measure, maintain, and improve.',
    glyph: 'growthArcs' as const,
  },
];

export function AboutPage() {
  const [selectedRole, setSelectedRole] = useState<CareerRole | null>(null);

  return (
    <>
      <SeoHead
        title="About Quote in Code"
        description="We combine design thinking, technical expertise, and strategic execution to help businesses create better digital experiences."
      />

      {/* Hero */}
      <section className="bg-white border-b border-[#E5E9F0]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-20 lg:py-28">
          <div className="max-w-3xl animate-qic-fade-up">
            <h1 className="type-h1 text-[#191919] mb-6">
              Technology Meets Creativity. That&apos;s Where Progress Begins.
            </h1>
            <p className="type-b1 text-[#404040] max-w-2xl">
              We combine design thinking, technical expertise, and strategic execution to help
              businesses create better digital experiences.
            </p>
          </div>
        </div>
      </section>

      {/* 01 — Our Story */}
      <section className="bg-[#FAFBFD] border-b border-[#E5E9F0]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-20 lg:py-28">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5">
                <p className="text-[13px] font-semibold text-[#0D6DF2] mb-3">01. Our Story</p>
                <h2 className="type-h2 text-[#191919]">
                  One Integrated Partner for the Entire Digital Lifecycle.
                </h2>
              </div>
              <div className="lg:col-span-7 space-y-6 type-b2 text-[#404040] leading-relaxed">
                <p>
                  Quote in Code was founded around a simple observation: businesses do their best
                  digital work when strategy, creative design, engineering, and ongoing management
                  operate as one unified team instead of fragmented vendors.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-[#DCEAFF]">
                  <div>
                    <h3 className="font-[var(--font-display)] text-[18px] font-medium text-[#191919] mb-2">
                      Our Vision
                    </h3>
                    <p className="text-[14px] text-[#404040]">
                      To be the trusted creative technology partner businesses rely on to turn
                      evolving ideas into durable digital progress.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-[var(--font-display)] text-[18px] font-medium text-[#191919] mb-2">
                      Our Mission
                    </h3>
                    <p className="text-[14px] text-[#404040]">
                      To design thoughtfully, engineer reliably, manage attentively, and help every
                      client grow with clarity and confidence.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 02 — What We Believe */}
      <section className="bg-white border-b border-[#E5E9F0]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-20 lg:py-28">
          <ScrollReveal>
            <div className="max-w-xl mb-14">
              <p className="text-[13px] font-semibold text-[#0D6DF2] mb-3">02. What We Believe</p>
              <h2 className="type-h2 text-[#191919]">
                Principles That Guide Every Project We Take On.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
              {BELIEFS.map((item) => (
                <div key={item.title} className="border-t border-[#DCEAFF] pt-6 space-y-4">
                  <div className="text-[#0D6DF2]">
                    <BrandGlyph name={item.glyph} className="w-7 h-7" />
                  </div>
                  <h3 className="type-h4 text-[#191919]">{item.title}</h3>
                  <p className="type-b3 text-[#404040] leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 03 — Our Approach */}
      <section className="bg-[#021C41] text-white">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-20 lg:py-28">
          <ScrollReveal>
            <div className="max-w-2xl mb-14">
              <p className="text-[13px] font-semibold text-[#7DB4FA] mb-3">03. Our Approach</p>
              <h2 className="type-h2 text-white mb-4">
                Discover. Strategize. Design. Develop. Manage. Grow.
              </h2>
              <p className="type-b2 text-white/75">
                A disciplined end-to-end rhythm that keeps business strategy directly connected to finished execution.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {ABOUT_PROCESS_STEPS.map((step) => (
                <div key={step.number} className="border-t border-white/20 pt-6 space-y-3">
                  <span className="text-[13px] font-semibold text-[#7DB4FA] tabular-nums">
                    {step.number}
                  </span>
                  <h3 className="font-[var(--font-display)] text-[22px] font-medium text-white">
                    {step.title}
                  </h3>
                  <p className="text-[14px] text-white/75 leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 04 — Our Capabilities */}
      <section className="bg-white border-b border-[#E5E9F0]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-20 lg:py-28">
          <ScrollReveal>
            <div className="max-w-xl mb-14">
              <p className="text-[13px] font-semibold text-[#0D6DF2] mb-3">04. Our Capabilities</p>
              <h2 className="type-h2 text-[#191919]">Three Core Pillars. One Connected Team.</h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {SERVICE_PILLARS.map((pillar) => (
                <div
                  key={pillar.key}
                  className="border border-[#E5E9F0] p-8 flex flex-col justify-between gap-8 hover:border-[#0D6DF2] transition-colors"
                >
                  <div className="space-y-4">
                    <span className="text-[#0D6DF2] block">
                      <BrandGlyph name={pillar.glyph} className="w-7 h-7" />
                    </span>
                    <h3 className="type-h3 text-[#191919]">{pillar.title}</h3>
                    <p className="type-b3 text-[#404040] leading-relaxed">
                      {pillar.cardDescription}
                    </p>
                  </div>
                  <Link
                    to={pillar.path}
                    className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#0D6DF2] border-b border-[#0D6DF2] pb-1 w-fit"
                  >
                    <span>{pillar.cardCta}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 05 — Our Culture & Environment */}
      <section className="bg-[#FAFBFD] border-b border-[#E5E9F0]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-20 lg:py-28">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end mb-12">
              <div className="lg:col-span-6">
                <p className="text-[13px] font-semibold text-[#0D6DF2] mb-3">
                  05. Our Culture &amp; Environment
                </p>
                <h2 className="type-h2 text-[#191919]">
                  Calm Focus, Curiosity, and Craftsmanship.
                </h2>
              </div>
              <div className="lg:col-span-6">
                <p className="type-b2 text-[#404040] leading-relaxed">
                  We cultivate a collaborative environment where designers, engineers, and strategists
                  share context openly, keep learning continuously, and take pride in the details that
                  users notice.
                </p>
              </div>
            </div>

            <div className="aspect-[16/9] border border-[#DCEAFF] overflow-hidden bg-white">
              <SafeImage
                src="/src/assets/images/about_studio_culture_1798029229362.jpg"
                alt="Quote in Code team collaborating over wireframes and laptops in a bright modern studio"
                fallbackVariant="navy-arcs"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 06 — Careers */}
      <section id="careers" className="bg-white">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-20 lg:py-28">
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
              <div className="max-w-2xl">
                <p className="text-[13px] font-semibold text-[#0D6DF2] mb-3">06. Careers</p>
                <h2 className="type-h2 text-[#191919] mb-4">
                  Build Something Meaningful With Us.
                </h2>
                <p className="type-b2 text-[#404040]">
                  We&apos;re always looking for curious thinkers, creative problem-solvers, and
                  passionate people who want to make an impact. Positions below are editable sample
                  templates — update them with active openings before publishing.
                </p>
              </div>
              <a
                href={`mailto:${SITE_CONFIG.contact.careersEmail}`}
                className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#0D6DF2] border-b border-[#0D6DF2] pb-1 whitespace-nowrap shrink-0"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Send Resume via Email</span>
              </a>
            </div>

            <div className="divide-y divide-[#E5E9F0] border-t border-b border-[#E5E9F0]">
              {CAREER_ROLES.map((role) => (
                <article
                  key={role.id}
                  className="py-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
                >
                  <div className="space-y-2 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#666666]">
                      <span className="text-[#0D6DF2] font-medium">{role.department}</span>
                      <span aria-hidden="true">·</span>
                      <span>{role.experience}</span>
                      <span aria-hidden="true">·</span>
                      <span>{role.employmentType}</span>
                      <span aria-hidden="true">·</span>
                      <span>{role.location}</span>
                    </div>
                    <h3 className="type-h4 text-[#191919]">{role.title}</h3>
                    <p className="type-b3 text-[#404040]">{role.summary}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedRole(role)}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-[#0D6DF2] text-[#0D6DF2] hover:bg-[#0D6DF2] hover:text-white text-[14px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Apply Now</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </article>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <CareerApplyModal role={selectedRole} onClose={() => setSelectedRole(null)} />
    </>
  );
}
