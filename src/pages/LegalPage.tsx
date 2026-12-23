import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteContent';
import { SeoHead } from '../components/SeoHead';

export function LegalPage({ type }: { type: 'privacy' | 'terms' }) {
  const isPrivacy = type === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms & Conditions';

  return (
    <>
      <SeoHead
        title={title}
        description={`${title} placeholder for Quote in Code. Review and update with legal counsel before publishing.`}
      />
      <section className="bg-white">
        <div className="max-w-[820px] mx-auto px-6 lg:px-10 py-20 lg:py-28 space-y-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[13px] font-medium text-[#666666] hover:text-[#0D6DF2]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <div className="space-y-3 border-b border-[#E5E9F0] pb-8">
            <h1 className="type-h1 text-[#191919]">{title}</h1>
            <p className="text-[13px] text-[#666666]">
              Editable placeholder document — replace with approved legal copy prior to launch.
            </p>
          </div>

          <div className="space-y-6 type-b2 text-[#404040] leading-relaxed">
            {isPrivacy ? (
              <>
                <p>
                  Quote in Code respects your privacy. Information submitted through our project
                  inquiry or career application forms is used strictly to respond to your request
                  and evaluate potential collaboration.
                </p>
                <p>
                  Form entries are validated and stored securely by the application backend. We do
                  not sell or rent submitted contact details to third parties.
                </p>
                <p>
                  For privacy questions or removal requests, please contact{' '}
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="text-[#0D6DF2] underline"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                  .
                </p>
              </>
            ) : (
              <>
                <p>
                  This website presents information about the design, development, management, and
                  growth services offered by Quote in Code. Project timelines, deliverables, and
                  budgets are finalized under separate written agreements.
                </p>
                <p>
                  All sample case studies, testimonials, and role templates marked as editable
                  placeholders are provided solely for layout demonstration until replaced with
                  verified company materials.
                </p>
                <p>
                  For questions regarding these terms, reach out to{' '}
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="text-[#0D6DF2] underline"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                  .
                </p>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
