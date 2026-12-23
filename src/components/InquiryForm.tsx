import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import {
  VALID_BUDGET_OPTIONS,
  VALID_SERVICE_OPTIONS,
  validateInquiry,
} from '../utils/validation';

interface InquiryFormProps {
  defaultService?: string;
  onSuccessCountChange?: (count: number) => void;
  compact?: boolean;
}

interface SubmissionReceipt {
  id: string;
  receivedAt: string;
  webhookForwarded: boolean;
}

export function InquiryForm({
  defaultService = '',
  onSuccessCountChange,
  compact = false,
}: InquiryFormProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(defaultService);
  const [budget, setBudget] = useState('');
  const [details, setDetails] = useState('');

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError('');

    const localCheck = validateInquiry({
      fullName,
      email,
      companyName,
      phone,
      service,
      budget,
      details,
    });

    if (!localCheck.ok) {
      setFieldErrors(localCheck.errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(localCheck.data),
      });

      const payload = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (payload.fieldErrors && typeof payload.fieldErrors === 'object') {
          setFieldErrors(payload.fieldErrors);
        }
        setSubmitError(
          payload.error || 'Unable to submit your inquiry right now. Please try again.'
        );
        return;
      }

      if (!payload.id) {
        setSubmitError('Unexpected server response. Please try again.');
        return;
      }

      setReceipt({
        id: payload.id,
        receivedAt: payload.receivedAt || new Date().toISOString(),
        webhookForwarded: Boolean(payload.webhookForwarded),
      });

      if (typeof payload.totalSubmissions === 'number' && onSuccessCountChange) {
        onSuccessCountChange(payload.totalSubmissions);
      }

      setFullName('');
      setEmail('');
      setCompanyName('');
      setPhone('');
      setService(defaultService);
      setBudget('');
      setDetails('');
    } catch {
      setSubmitError(
        'Network error while submitting your inquiry. Please verify your connection and try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (receipt) {
    return (
      <div className="bg-[#EEF4FE] border border-[#DCEAFF] p-8 md:p-10 space-y-5">
        <div className="flex items-start gap-4">
          <CheckCircle2 className="w-7 h-7 text-[#0D6DF2] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-2">
            <h3 className="type-h4 text-[#191919]">Inquiry received</h3>
            <p className="type-b2 text-[#404040]">
              Thank you for reaching out to Quote in Code. Your project details have been saved
              securely by our server.
            </p>
            <p className="type-b3 text-[#666666] tabular-nums">
              Reference ID: <span className="font-semibold text-[#021C41]">{receipt.id}</span>
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setReceipt(null)}
          className="inline-flex items-center gap-2 text-[14px] font-medium text-[#0D6DF2] border-b border-[#0D6DF2] pb-1 cursor-pointer"
        >
          <span>Submit another inquiry</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    );
  }

  const inputBase = (hasError: boolean) =>
    `w-full bg-white border px-4 py-3 text-[15px] text-[#191919] placeholder:text-[#8A94A6] transition-colors focus:outline-none focus:border-[#0D6DF2] ${
      hasError ? 'border-red-600' : 'border-[#D5DCE6]'
    }`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 text-red-900 text-[14px]"
        >
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      <div className={`grid grid-cols-1 md:grid-cols-2 ${compact ? 'gap-5' : 'gap-6'}`}>
        <div>
          <label htmlFor="inq-fullName" className="block text-[13px] font-medium text-[#191919] mb-2">
            Full Name *
          </label>
          <input
            id="inq-fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className={inputBase(Boolean(fieldErrors.fullName))}
            aria-invalid={Boolean(fieldErrors.fullName)}
          />
          {fieldErrors.fullName && (
            <p className="mt-1.5 text-[12px] text-red-700">{fieldErrors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor="inq-email" className="block text-[13px] font-medium text-[#191919] mb-2">
            Work Email *
          </label>
          <input
            id="inq-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className={inputBase(Boolean(fieldErrors.email))}
            aria-invalid={Boolean(fieldErrors.email)}
          />
          {fieldErrors.email && (
            <p className="mt-1.5 text-[12px] text-red-700">{fieldErrors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="inq-companyName" className="block text-[13px] font-medium text-[#191919] mb-2">
            Company Name
          </label>
          <input
            id="inq-companyName"
            name="companyName"
            type="text"
            autoComplete="organization"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Company or organization"
            className={inputBase(Boolean(fieldErrors.companyName))}
          />
        </div>

        <div>
          <label htmlFor="inq-phone" className="block text-[13px] font-medium text-[#191919] mb-2">
            Phone Number
          </label>
          <input
            id="inq-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 (555) 000-0000"
            className={inputBase(Boolean(fieldErrors.phone))}
            aria-invalid={Boolean(fieldErrors.phone)}
          />
          {fieldErrors.phone && (
            <p className="mt-1.5 text-[12px] text-red-700">{fieldErrors.phone}</p>
          )}
        </div>

        <div>
          <label htmlFor="inq-service" className="block text-[13px] font-medium text-[#191919] mb-2">
            Service Interested In *
          </label>
          <select
            id="inq-service"
            name="service"
            required
            value={service}
            onChange={(e) => setService(e.target.value)}
            className={inputBase(Boolean(fieldErrors.service))}
            aria-invalid={Boolean(fieldErrors.service)}
          >
            <option value="">Select a service</option>
            {VALID_SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {fieldErrors.service && (
            <p className="mt-1.5 text-[12px] text-red-700">{fieldErrors.service}</p>
          )}
        </div>

        <div>
          <label htmlFor="inq-budget" className="block text-[13px] font-medium text-[#191919] mb-2">
            Project Budget *
          </label>
          <select
            id="inq-budget"
            name="budget"
            required
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className={inputBase(Boolean(fieldErrors.budget))}
            aria-invalid={Boolean(fieldErrors.budget)}
          >
            <option value="">Select budget range</option>
            {VALID_BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {fieldErrors.budget && (
            <p className="mt-1.5 text-[12px] text-red-700">{fieldErrors.budget}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="inq-details" className="block text-[13px] font-medium text-[#191919] mb-2">
          Project Details *
        </label>
        <textarea
          id="inq-details"
          name="details"
          rows={compact ? 4 : 5}
          required
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Tell us about your goals, timeline, and what you would like to build..."
          className={inputBase(Boolean(fieldErrors.details))}
          aria-invalid={Boolean(fieldErrors.details)}
        />
        {fieldErrors.details && (
          <p className="mt-1.5 text-[12px] text-red-700">{fieldErrors.details}</p>
        )}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <p className="text-[12px] text-[#666666]">
          Fields marked with * are required. Submissions are validated and stored securely.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-[#0D6DF2] hover:bg-[#0A58C8] disabled:bg-[#7DB4FA] text-white text-[14px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              <span>Submitting...</span>
            </>
          ) : (
            <>
              <span>Submit Inquiry</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
