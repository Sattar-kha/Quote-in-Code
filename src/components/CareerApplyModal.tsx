import { useState, type FormEvent } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, X } from 'lucide-react';
import type { CareerRole } from '../data/siteContent';
import { validateCareerApplication } from '../utils/validation';

interface CareerApplyModalProps {
  role: CareerRole | null;
  onClose: () => void;
}

export function CareerApplyModal({ role, onClose }: CareerApplyModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [experience, setExperience] = useState('');
  const [coverNote, setCoverNote] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [receiptId, setReceiptId] = useState('');

  if (!role) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    const check = validateCareerApplication({
      roleId: role.id,
      roleTitle: role.title,
      fullName,
      email,
      portfolioUrl,
      experience,
      coverNote,
    });

    if (!check.ok) {
      setFieldErrors(check.errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const res = await fetch('/api/careers/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(check.data),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (payload.fieldErrors) setFieldErrors(payload.fieldErrors);
        setSubmitError(payload.error || 'Could not submit application right now.');
        return;
      }
      setReceiptId(payload.id || 'SAVED');
    } catch {
      setSubmitError('Network error while submitting application. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setFullName('');
    setEmail('');
    setPortfolioUrl('');
    setExperience('');
    setCoverNote('');
    setFieldErrors({});
    setSubmitError('');
    setReceiptId('');
    onClose();
  };

  const inputClass = (hasErr: boolean) =>
    `w-full bg-white border px-4 py-2.5 text-[14px] text-[#191919] focus:outline-none focus:border-[#0D6DF2] ${
      hasErr ? 'border-red-600' : 'border-[#D5DCE6]'
    }`;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-[#021C41]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="career-apply-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) resetAndClose();
      }}
    >
      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white border border-[#DCEAFF] p-6 sm:p-8 shadow-xl">
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close application form"
          className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center text-[#666666] hover:text-[#191919] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {receiptId ? (
          <div className="py-6 space-y-4">
            <CheckCircle2 className="w-8 h-8 text-[#0D6DF2]" aria-hidden="true" />
            <h2 id="career-apply-title" className="type-h3 text-[#191919]">
              Application received
            </h2>
            <p className="type-b2 text-[#404040]">
              Thank you for applying for <strong>{role.title}</strong>. Your submission has been saved.
            </p>
            <p className="type-b3 text-[#666666] tabular-nums">
              Reference ID: <strong className="text-[#021C41]">{receiptId}</strong>
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-4 px-6 py-2.5 bg-[#0D6DF2] text-white text-[14px] font-medium cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <p className="text-[12px] text-[#0D6DF2] font-medium mb-1">{role.department}</p>
            <h2 id="career-apply-title" className="type-h4 text-[#191919] pr-8 mb-6">
              Apply for {role.title}
            </h2>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {submitError && (
                <div role="alert" className="flex items-start gap-2.5 p-3 bg-red-50 border border-red-200 text-red-900 text-[13px]">
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <span>{submitError}</span>
                </div>
              )}

              <div>
                <label htmlFor="cap-name" className="block text-[13px] font-medium text-[#191919] mb-1.5">
                  Full Name *
                </label>
                <input
                  id="cap-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className={inputClass(Boolean(fieldErrors.fullName))}
                  placeholder="Your name"
                />
                {fieldErrors.fullName && <p className="mt-1 text-[12px] text-red-700">{fieldErrors.fullName}</p>}
              </div>

              <div>
                <label htmlFor="cap-email" className="block text-[13px] font-medium text-[#191919] mb-1.5">
                  Email Address *
                </label>
                <input
                  id="cap-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClass(Boolean(fieldErrors.email))}
                  placeholder="you@example.com"
                />
                {fieldErrors.email && <p className="mt-1 text-[12px] text-red-700">{fieldErrors.email}</p>}
              </div>

              <div>
                <label htmlFor="cap-url" className="block text-[13px] font-medium text-[#191919] mb-1.5">
                  Resume or Portfolio Link (https://)
                </label>
                <input
                  id="cap-url"
                  type="url"
                  value={portfolioUrl}
                  onChange={(e) => setPortfolioUrl(e.target.value)}
                  className={inputClass(Boolean(fieldErrors.portfolioUrl))}
                  placeholder="https://portfolio.example.com"
                />
                {fieldErrors.portfolioUrl && <p className="mt-1 text-[12px] text-red-700">{fieldErrors.portfolioUrl}</p>}
              </div>

              <div>
                <label htmlFor="cap-exp" className="block text-[13px] font-medium text-[#191919] mb-1.5">
                  Experience Level *
                </label>
                <select
                  id="cap-exp"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className={inputClass(Boolean(fieldErrors.experience))}
                >
                  <option value="">Select experience</option>
                  <option value="0–2 years">0–2 years</option>
                  <option value="2–5 years">2–5 years</option>
                  <option value="5+ years">5+ years</option>
                </select>
                {fieldErrors.experience && <p className="mt-1 text-[12px] text-red-700">{fieldErrors.experience}</p>}
              </div>

              <div>
                <label htmlFor="cap-note" className="block text-[13px] font-medium text-[#191919] mb-1.5">
                  Short Introduction *
                </label>
                <textarea
                  id="cap-note"
                  rows={4}
                  value={coverNote}
                  onChange={(e) => setCoverNote(e.target.value)}
                  className={inputClass(Boolean(fieldErrors.coverNote))}
                  placeholder="Tell us about relevant projects and why you'd like to collaborate..."
                />
                {fieldErrors.coverNote && <p className="mt-1 text-[12px] text-red-700">{fieldErrors.coverNote}</p>}
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="px-4 py-2.5 text-[14px] text-[#666666] hover:text-[#191919] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#0D6DF2] hover:bg-[#0A58C8] text-white text-[14px] font-medium cursor-pointer disabled:bg-[#7DB4FA]"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Application</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
