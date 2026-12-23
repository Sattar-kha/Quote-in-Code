import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Link2 } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/siteContent';
import { SafeImage } from '../components/SafeImage';
import { SeoHead } from '../components/SeoHead';

export function BlogArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const [copied, setCopied] = useState(false);

  const article = BLOG_ARTICLES.find((a) => a.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    setCopied(false);
  }, [slug]);

  if (!article) {
    return (
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-32 text-center space-y-6">
        <h1 className="type-h2 text-[#191919]">Article not found</h1>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#0D6DF2] text-white text-[14px] font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Blog</span>
        </Link>
      </div>
    );
  }

  const related = BLOG_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <SeoHead title={article.title} description={article.excerpt} />

      <article className="bg-white border-b border-[#E5E9F0]">
        <div className="max-w-[860px] mx-auto px-6 lg:px-10 py-16 lg:py-24">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-[13px] font-medium text-[#666666] hover:text-[#0D6DF2] mb-10 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to All Articles</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#666666] mb-5">
            <span className="text-[#0D6DF2] font-medium">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.date}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readingTime}</span>
          </div>

          <h1 className="type-h1 text-[#191919] mb-6">{article.title}</h1>
          <p className="type-b1 text-[#404040] mb-8">{article.excerpt}</p>

          <div className="flex flex-wrap items-center justify-between gap-4 py-5 border-t border-b border-[#E5E9F0] mb-10">
            <div className="text-[14px]">
              <p className="font-medium text-[#191919]">{article.author}</p>
              <p className="text-[12px] text-[#666666]">{article.authorRole}</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-2 px-4 py-2 border border-[#DCEAFF] text-[13px] font-medium text-[#191919] hover:border-[#0D6DF2] hover:text-[#0D6DF2] transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-[#0D6DF2]" /> : <Link2 className="w-4 h-4" />}
                <span>{copied ? 'Link Copied' : 'Copy Link'}</span>
              </button>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                  typeof window !== 'undefined' ? window.location.href : ''
                )}`}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 border border-[#DCEAFF] text-[13px] font-medium text-[#191919] hover:border-[#0D6DF2] hover:text-[#0D6DF2] transition-colors"
              >
                Share on LinkedIn
              </a>
            </div>
          </div>

          <div className="aspect-[16/9] border border-[#E5E9F0] overflow-hidden mb-12 bg-[#F7F9FC]">
            <SafeImage
              src={article.image}
              alt={article.title}
              fallbackVariant={article.patternVariant || 'blue-lattice'}
            />
          </div>

          <div className="space-y-10">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="type-h3 text-[#191919]">{section.heading}</h2>
                <p className="type-b2 text-[#404040] leading-[1.8]">{section.body}</p>
              </section>
            ))}
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="bg-[#FAFBFD]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-20">
          <h2 className="type-h2 text-[#191919] mb-10">Related Perspectives.</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {related.map((item) => (
              <article
                key={item.slug}
                className="group flex flex-col justify-between border border-[#E5E9F0] bg-white p-7 hover:border-[#0D6DF2]/60 transition-colors gap-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-[12px] text-[#666666]">
                    <span className="text-[#0D6DF2] font-medium">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.readingTime}</span>
                  </div>
                  <h3 className="type-h4 text-[#191919] group-hover:text-[#0D6DF2] transition-colors">
                    <Link to={`/blog/${item.slug}`}>{item.title}</Link>
                  </h3>
                  <p className="type-b3 text-[#404040]">{item.excerpt}</p>
                </div>
                <Link
                  to={`/blog/${item.slug}`}
                  className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#0D6DF2] border-b border-[#0D6DF2]/40 group-hover:border-[#0D6DF2] pb-1 w-fit"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
