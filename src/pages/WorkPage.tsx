import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CASE_STUDIES } from '../data/siteContent';
import { filterByCategory } from '../utils/validation';
import { ProjectCard } from '../components/ProjectCard';
import { ScrollReveal } from '../components/ScrollReveal';
import { SeoHead } from '../components/SeoHead';

const WORK_CATEGORIES = [
  'All',
  'Branding',
  'Website Design',
  'UI/UX Design',
  'Web Development',
  'App Development',
  'Digital Solutions',
] as const;

export function WorkPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const filteredProjects = filterByCategory(CASE_STUDIES, activeCategory);

  return (
    <>
      <SeoHead
        title="Work & Case Studies"
        description="Explore the ideas, strategies, and digital experiences Quote in Code creates to help businesses move forward."
      />

      <section className="bg-white border-b border-[#E5E9F0]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-20 lg:py-28">
          <div className="max-w-3xl animate-qic-fade-up">
            <h1 className="type-h1 text-[#191919] mb-6">
              Selected Work. Meaningful Impact.
            </h1>
            <p className="type-b1 text-[#404040] max-w-2xl mb-4">
              Explore the ideas, strategies, and digital experiences we&apos;ve created to help
              businesses move forward.
            </p>
            <p className="text-[13px] text-[#666666]">
              Note: Portfolio entries below are editable sample templates ready to be replaced with approved client case studies.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            className="mt-12 flex flex-wrap items-center gap-2 border-t border-[#EEF2F7] pt-8"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {WORK_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#0D6DF2] text-white'
                      : 'bg-[#F7F9FC] text-[#404040] hover:bg-[#EEF4FE] hover:text-[#0D6DF2]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#FAFBFD]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-16 lg:py-24">
          <div className="mb-8 text-[13px] text-[#666666] tabular-nums">
            Showing {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}
            {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
          </div>

          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-[#EEF4FE] border-t border-[#DCEAFF]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-20 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="type-h2 text-[#191919] mb-3">Planning a Similar Project?</h2>
            <p className="type-b2 text-[#404040]">
              Tell us about your objectives and we will outline a thoughtful approach tailored to your team.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#0D6DF2] hover:bg-[#0A58C8] text-white text-[14px] font-medium transition-colors whitespace-nowrap shrink-0"
          >
            <span>Start Your Project</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
