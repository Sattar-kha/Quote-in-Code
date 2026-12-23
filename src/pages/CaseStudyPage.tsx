import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CASE_STUDIES } from '../data/siteContent';
import { BrandGlyph, GeometricPatternCover } from '../components/BrandGraphics';
import { SafeImage } from '../components/SafeImage';
import { SeoHead } from '../components/SeoHead';

export function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const currentIndex = CASE_STUDIES.findIndex((c) => c.slug === slug);
  const project = currentIndex >= 0 ? CASE_STUDIES[currentIndex] : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [slug]);

  if (!project) {
    return (
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-32 text-center space-y-6">
        <h1 className="type-h2 text-[#191919]">Case study not found</h1>
        <Link
          to="/work"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#0D6DF2] text-white text-[14px] font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Work</span>
        </Link>
      </div>
    );
  }

  const nextProject = CASE_STUDIES[(currentIndex + 1) % CASE_STUDIES.length];

  const narrativeSections = [
    { number: '02', heading: 'Project Overview', body: project.overview },
    { number: '03', heading: 'Business Challenge', body: project.challenge },
    { number: '04', heading: 'Research & Strategy', body: project.researchStrategy },
    { number: '05', heading: 'Design Approach', body: project.designApproach },
    { number: '06', heading: 'Development Process', body: project.developmentProcess },
    { number: '07', heading: 'Final Solution', body: project.finalSolution },
  ];

  return (
    <>
      <SeoHead title={project.title} description={project.shortDescription} />

      {/* 1. Project Introduction */}
      <section className="bg-white border-b border-[#E5E9F0]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-16 lg:py-24">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-[13px] font-medium text-[#666666] hover:text-[#0D6DF2] mb-10 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to All Projects</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-12">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#0D6DF2] font-medium mb-4">
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span>{project.industry}</span>
                {project.isPlaceholder && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#666666]">Editable Placeholder Case Study</span>
                  </>
                )}
              </div>
              <h1 className="type-h1 text-[#191919] mb-4">{project.title}</h1>
              <p className="type-b1 text-[#404040] max-w-2xl">{project.shortDescription}</p>
            </div>

            <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#E5E9F0] pt-6 lg:pt-0 lg:pl-8 space-y-4 text-[14px]">
              <div>
                <p className="text-[12px] text-[#666666] mb-0.5">Client</p>
                <p className="font-medium text-[#191919]">{project.clientLabel}</p>
              </div>
              <div>
                <p className="text-[12px] text-[#666666] mb-0.5">Services Provided</p>
                <p className="font-medium text-[#191919]">{project.servicesProvided.join(', ')}</p>
              </div>
            </div>
          </div>

          <div className="aspect-[16/9] border border-[#E5E9F0] overflow-hidden bg-[#F7F9FC]">
            <SafeImage
              src={project.image}
              alt={project.title}
              fallbackVariant={project.patternVariant || 'blue-lattice'}
            />
          </div>
        </div>
      </section>

      {/* 2–7. Narrative Case Study Sections */}
      <section className="bg-white">
        <div className="max-w-[960px] mx-auto px-6 lg:px-10 py-20 lg:py-24 divide-y divide-[#EEF2F7]">
          {narrativeSections.map((sec) => (
            <div key={sec.number} className="py-10 first:pt-0 grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-4 flex items-start gap-3">
                <span className="text-[13px] font-semibold text-[#0D6DF2] tabular-nums mt-1">
                  {sec.number}
                </span>
                <h2 className="type-h4 text-[#191919]">{sec.heading}</h2>
              </div>
              <p className="md:col-span-8 type-b2 text-[#404040] leading-relaxed">{sec.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Project Gallery */}
      <section className="bg-[#FAFBFD] border-t border-b border-[#E5E9F0]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-20">
          <h2 className="type-h3 text-[#191919] mb-8">08. Project Gallery</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="aspect-[4/3] border border-[#DCEAFF] overflow-hidden">
              <GeometricPatternCover variant="blue-lattice" />
            </div>
            <div className="aspect-[4/3] border border-[#DCEAFF] overflow-hidden">
              <GeometricPatternCover variant="navy-arcs" />
            </div>
          </div>
        </div>
      </section>

      {/* 9. Results & Impact */}
      <section className="bg-white border-b border-[#E5E9F0]">
        <div className="max-w-[960px] mx-auto px-6 lg:px-10 py-20">
          <div className="flex items-start gap-4">
            <span className="text-[#0D6DF2] mt-1">
              <BrandGlyph name="growthArcs" className="w-7 h-7" />
            </span>
            <div className="space-y-3">
              <h2 className="type-h3 text-[#191919]">09. Results &amp; Impact</h2>
              <p className="type-b2 text-[#404040] leading-relaxed">{project.resultsNote}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Next Project */}
      <section className="bg-[#021C41] text-white">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-20 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-2">
            <p className="text-[13px] text-[#7DB4FA]">10. Next Project</p>
            <h2 className="type-h2 text-white">{nextProject.title}</h2>
            <p className="text-[14px] text-white/70">{nextProject.category} · {nextProject.industry}</p>
          </div>
          <Link
            to={`/work/${nextProject.slug}`}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#0D6DF2] hover:bg-[#0A58C8] text-white text-[14px] font-medium transition-colors whitespace-nowrap shrink-0"
          >
            <span>Explore Case Study</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
