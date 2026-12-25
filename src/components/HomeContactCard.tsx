import { useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteContent';
import { VALID_SERVICE_OPTIONS, validateInquiry } from '../utils/validation';

interface HomeContactCardProps {
  onSuccessCountChange: (count: number) => void;
}

export function HomeContactCard({ onSuccessCountChange }: HomeContactCardProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('');
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [receiptId, setReceiptId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const payload = {
      fullName,
      email,
      service,
      budget: 'To Be Discussed',
      details,
    };

    const checked = validateInquiry(payload);
    if (!checked.ok || !checked.data) {
      setErrors(checked.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(checked.data),
      });

      const body = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (body?.fieldErrors && typeof body.fieldErrors === 'object') {
          setErrors(body.fieldErrors);
        }
        setServerError(body?.error || 'Could not submit your inquiry right now. Please try again.');
        return;
      }

      setReceiptId(body?.id || 'QIC-RECEIVED');
      if (typeof body?.totalSubmissions === 'number') {
        onSuccessCountChange(body.totalSubmissions);
      }
      setFullName('');
      setEmail('');
      setService('');
      setDetails('');
    } catch {
      setServerError('Network error while submitting your inquiry. Please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const labelClass = 'block text-[12px] font-medium text-[#191919] mb-2';
  const inputClass = (hasError: boolean) =>
    `w-full bg-transparent border-0 border-b ${
      hasError ? 'border-red-500 focus:border-red-600' : 'border-[#D5DCE6] focus:border-[#0D6DF2]'
    } py-2.5 text-[14px] text-[#191919] placeholder:text-[#9CA3AF] focus:outline-none transition-colors rounded-none`;

  return (
    <div className="bg-white p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
      {/* Left Column: Heading + Direct/Careers Email Links */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-12">
        <div>
          <h2 className="font-[var(--font-display)] text-[28px] sm:text-[32px] leading-[1.2] tracking-[-0.03em] font-normal text-[#191919]">
            Let&apos;s make it happen
            <br />
            <span className="text-[#4A5568]">Contact Us</span>
          </h2>
        </div>

        <div className="space-y-6">
          <div>
            <p className="text-[12px] text-[#666666] mb-1">Direct Enquire</p>
            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              className="font-[var(--font-display)] text-[17px] sm:text-[18px] text-[#021C41] underline underline-offset-4 decoration-[#021C41]/40 hover:text-[#0D6DF2] hover:decoration-[#0D6DF2] transition-colors break-all"
            >
              {SITE_CONFIG.contact.email}
            </a>
          </div>
          <div>
            <p className="text-[12px] text-[#666666] mb-1">Careers Enquire</p>
            <a
              href={`mailto:${SITE_CONFIG.contact.careersEmail}`}
              className="font-[var(--font-display)] text-[17px] sm:text-[18px] text-[#021C41] underline underline-offset-4 decoration-[#021C41]/40 hover:text-[#0D6DF2] hover:decoration-[#0D6DF2] transition-colors break-all"
            >
              {SITE_CONFIG.contact.careersEmail}
            </a>
          </div>
        </div>
      </div>

      {/* Right Column: Minimalist Underline-Only Form */}
      <div className="lg:col-span-7">
        {receiptId ? (
          <div
            role="status"
            aria-live="polite"
            className="h-full flex flex-col justify-center items-start gap-4 py-8"
          >
            <CheckCircle2 className="w-10 h-10 text-[#0D6DF2]" aria-hidden="true" />
            <h3 className="font-[var(--font-display)] text-[24px] font-medium text-[#191919]">
              Thank you — we received your message.
            </h3>
            <p className="text-[14px] text-[#404040] leading-relaxed max-w-md">
              Reference ID: <strong className="text-[#021C41] tabular-nums">{receiptId}</strong>. Our
              team will review your requirements and follow up promptly.
            </p>
            <button
              type="button"
              onClick={() => setReceiptId(null)}
              className="mt-2 px-6 py-2.5 bg-[#0D6DF2] hover:bg-[#0A58C8] text-white text-[13px] font-medium transition-colors cursor-pointer"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <label htmlFor="home-contact-name" className={labelClass}>
                  Name
                </label>
                <input
                  id="home-contact-name"
                  type="text"
                  autoComplete="name"
                  placeholder="your name"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }));
                  }}
                  aria-invalid={Boolean(errors.fullName)}
                  className={inputClass(Boolean(errors.fullName))}
                />
                {errors.fullName && (
                  <p className="mt-1.5 text-[12px] text-red-600">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label htmlFor="home-contact-email" className={labelClass}>
                  Email
                </label>
                <input
                  id="home-contact-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@email.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                  }}
                  aria-invalid={Boolean(errors.email)}
                  className={inputClass(Boolean(errors.email))}
                />
                {errors.email && (
                  <p className="mt-1.5 text-[12px] text-red-600">{errors.email}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="home-contact-service" className={labelClass}>
                Service
              </label>
              <select
                id="home-contact-service"
                value={service}
                onChange={(e) => {
                  setService(e.target.value);
                  if (errors.service) setErrors((prev) => ({ ...prev, service: '' }));
                }}
                aria-invalid={Boolean(errors.service)}
                className={`w-full bg-transparent border-0 border-b ${
                  errors.service
                    ? 'border-red-500 focus:border-red-600'
                    : 'border-[#D5DCE6] focus:border-[#0D6DF2]'
                } py-2.5 text-[14px] focus:outline-none transition-colors rounded-none ${
                  service ? 'text-[#191919]' : 'text-[#9CA3AF]'
                }`}
              >
                <option value="" disabled>
                  which service you want
                </option>
                {VALID_SERVICE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt} className="text-[#191919]">
                    {opt}
                  </option>
                ))}
              </select>
              {errors.service && (
                <p className="mt-1.5 text-[12px] text-red-600">{errors.service}</p>
              )}
            </div>

            <div>
              <label htmlFor="home-contact-message" className={labelClass}>
                Message
              </label>
              <textarea
                id="home-contact-message"
                rows={3}
                placeholder="write your message..."
                value={details}
                onChange={(e) => {
                  setDetails(e.target.value);
                  if (errors.details) setErrors((prev) => ({ ...prev, details: '' }));
                }}
                aria-invalid={Boolean(errors.details)}
                className={`${inputClass(Boolean(errors.details))} resize-none`}
              />
              {errors.details && (
                <p className="mt-1.5 text-[12px] text-red-600">{errors.details}</p>
              )}
            </div>

            {serverError && (
              <p role="alert" className="text-[13px] text-red-600">
                {serverError}
              </p>
            )}

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 min-w-[132px] px-8 py-3 bg-[#0D6DF2] hover:bg-[#0A58C8] disabled:bg-[#0D6DF2]/70 text-white text-[14px] font-medium transition-colors cursor-pointer"
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                <span>{submitting ? 'Sending...' : 'Submit'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
