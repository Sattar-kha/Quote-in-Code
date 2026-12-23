import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { CaseStudy } from '../data/siteContent';
import { SafeImage } from './SafeImage';

interface ProjectCardProps {
  project: CaseStudy;
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  return (
    <article
      className={`group flex flex-col border border-[#E5E9F0] bg-white transition-all duration-300 hover:border-[#0D6DF2]/50 ${
        featured ? 'h-full' : 'h-full'
      }`}
    >
      <Link
        to={`/work/${project.slug}`}
        className={`block overflow-hidden bg-[#F7F9FC] ${
          featured ? 'aspect-[16/10]' : 'aspect-[4/3]'
        }`}
        aria-label={`View case study: ${project.title}`}
      >
        <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
          <SafeImage
            src={project.image}
            alt={project.title}
            fallbackVariant={project.patternVariant || 'blue-lattice'}
          />
        </div>
      </Link>

      <div className="p-6 md:p-8 flex flex-col flex-1 justify-between gap-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#666666] mb-3">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.industry}</span>
            {project.isPlaceholder && (
              <>
                <span aria-hidden="true">·</span>
                <span>Sample</span>
              </>
            )}
          </div>

          <h3 className="type-h4 text-[#191919] group-hover:text-[#0D6DF2] transition-colors mb-3">
            <Link to={`/work/${project.slug}`}>{project.title}</Link>
          </h3>

          <p className="type-b3 text-[#404040] leading-relaxed">
            {project.shortDescription}
          </p>
        </div>

        <Link
          to={`/work/${project.slug}`}
          className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#0D6DF2] border-b border-[#0D6DF2]/40 group-hover:border-[#0D6DF2] pb-1 w-fit transition-colors whitespace-nowrap"
        >
          <span>View Case Study</span>
          <ArrowRight
            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
