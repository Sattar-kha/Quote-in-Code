import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/siteContent';
import { filterByCategory } from '../utils/validation';
import { SafeImage } from '../components/SafeImage';
import { ScrollReveal } from '../components/ScrollReveal';
import { SeoHead } from '../components/SeoHead';

const BLOG_CATEGORIES = [
  'All',
  'Design',
  'Technology',
  'Business',
  'Branding',
  'Development',
  'Digital Growth',
] as const;

export function BlogPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const filtered = filterByCategory(BLOG_ARTICLES, activeCategory);
  const featured =
    activeCategory === 'All'
      ? filtered.find((a) => a.featured) || filtered[0]
      : undefined;
  const remaining = featured ? filtered.filter((a) => a.slug !== featured.slug) : filtered;

  return (
    <>
      <SeoHead
        title="Blog — Insights, Ideas & Perspectives"
        description="Thoughts on design, technology, business, and the digital world from Quote in Code."
      />

      <section className="bg-white border-b border-[#E5E9F0]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-20 lg:py-28">
          <div className="max-w-3xl animate-qic-fade-up">
            <h1 className="type-h1 text-[#191919] mb-6">
              Insights, Ideas &amp; Perspectives.
            </h1>
            <p className="type-b1 text-[#404040] max-w-2xl mb-4">
              Thoughts on design, technology, business, and the digital world.
            </p>
            <p className="text-[13px] text-[#666666]">
              Articles below are editable placeholder drafts ready to be replaced with published insights.
            </p>
          </div>

          <div
            className="mt-12 flex flex-wrap items-center gap-2 border-t border-[#EEF2F7] pt-8"
            role="tablist"
            aria-label="Filter articles by category"
          >
            {BLOG_CATEGORIES.map((category) => {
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
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-16 lg:py-24 space-y-16">
          {/* Featured Article */}
          {featured && (
            <ScrollReveal>
              <article className="group grid grid-cols-1 lg:grid-cols-12 border border-[#E5E9F0] bg-white hover:border-[#0D6DF2]/50 transition-colors items-stretch">
                <Link
                  to={`/blog/${featured.slug}`}
                  className="lg:col-span-7 block aspect-[16/10] lg:aspect-auto overflow-hidden bg-[#F7F9FC]"
                  aria-label={`Read featured article: ${featured.title}`}
                >
                  <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                    <SafeImage
                      src={featured.image}
                      alt={featured.title}
                      fallbackVariant={featured.patternVariant || 'blue-lattice'}
                    />
                  </div>
                </Link>

                <div className="lg:col-span-5 p-8 lg:p-10 flex flex-col justify-between gap-8">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#666666]">
                      <span className="text-[#0D6DF2] font-medium">Featured</span>
                      <span aria-hidden="true">·</span>
                      <span>{featured.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{featured.readingTime}</span>
                    </div>
                    <h2 className="type-h3 text-[#191919] group-hover:text-[#0D6DF2] transition-colors">
                      <Link to={`/blog/${featured.slug}`}>{featured.title}</Link>
                    </h2>
                    <p className="type-b3 text-[#404040] leading-relaxed">
                      {featured.excerpt}
                    </p>
                    <p className="text-[12px] text-[#666666]">{featured.date}</p>
                  </div>

                  <Link
                    to={`/blog/${featured.slug}`}
                    className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#0D6DF2] border-b border-[#0D6DF2] pb-1 w-fit"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </ScrollReveal>
          )}

          {/* Article Grid */}
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {remaining.map((article) => (
                <article
                  key={article.slug}
                  className="group flex flex-col border border-[#E5E9F0] bg-white hover:border-[#0D6DF2]/50 transition-colors"
                >
                  <Link
                    to={`/blog/${article.slug}`}
                    className="block aspect-[4/3] overflow-hidden bg-[#F7F9FC]"
                    aria-label={`Read article: ${article.title}`}
                  >
                    <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                      <SafeImage
                        src={article.image}
                        alt={article.title}
                        fallbackVariant={article.patternVariant || 'navy-arcs'}
                      />
                    </div>
                  </Link>

                  <div className="p-6 md:p-8 flex flex-col flex-1 justify-between gap-6">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#666666]">
                        <span className="text-[#0D6DF2] font-medium">{article.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.readingTime}</span>
                      </div>
                      <h3 className="type-h4 text-[#191919] group-hover:text-[#0D6DF2] transition-colors">
                        <Link to={`/blog/${article.slug}`}>{article.title}</Link>
                      </h3>
                      <p className="type-b3 text-[#404040] leading-relaxed">{article.excerpt}</p>
                      <p className="text-[12px] text-[#666666]">{article.date}</p>
                    </div>

                    <Link
                      to={`/blog/${article.slug}`}
                      className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#0D6DF2] border-b border-[#0D6DF2]/40 group-hover:border-[#0D6DF2] pb-1 w-fit"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
