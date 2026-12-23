export interface InquiryInput {
  fullName: string;
  email: string;
  companyName?: string;
  phone?: string;
  service: string;
  budget: string;
  details: string;
}

export interface CareerApplicationInput {
  roleId: string;
  roleTitle: string;
  fullName: string;
  email: string;
  portfolioUrl?: string;
  experience: string;
  coverNote: string;
}

export interface ValidationResult<T> {
  ok: boolean;
  data?: T;
  errors: Record<string, string>;
}

export const VALID_SERVICE_OPTIONS = [
  'Design',
  'Develop',
  'Manage & Grow',
  'Multiple Services',
  'Not Sure Yet',
] as const;

export const VALID_BUDGET_OPTIONS = [
  'Under $5,000 (Placeholder)',
  '$5,000 – $15,000 (Placeholder)',
  '$15,000 – $35,000 (Placeholder)',
  '$35,000+ (Placeholder)',
  'To Be Discussed',
] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d][\d\s().-]{5,24}$/;

export function cleanText(value: unknown, maxLength = 500): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\s+/g, ' ').trim().slice(0, maxLength);
}

export function cleanMultiline(value: unknown, maxLength = 3000): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\r\n/g, '\n').trim().slice(0, maxLength);
}

export function isSafeHttpUrl(url: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function validateInquiry(raw: unknown): ValidationResult<InquiryInput> {
  const input = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const fullName = cleanText(input.fullName, 120);
  const email = cleanText(input.email, 160).toLowerCase();
  const companyName = cleanText(input.companyName, 160);
  const phone = cleanText(input.phone, 40);
  const service = cleanText(input.service, 80);
  const budget = cleanText(input.budget, 80);
  const details = cleanMultiline(input.details, 3000);

  const errors: Record<string, string> = {};

  if (fullName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  if (!email || !EMAIL_RE.test(email)) {
    errors.email = 'Please enter a valid work email address.';
  }

  if (phone && !PHONE_RE.test(phone)) {
    errors.phone = 'Please enter a valid phone number or leave this field blank.';
  }

  if (!service) {
    errors.service = 'Please select the service you are interested in.';
  }

  if (!budget) {
    errors.budget = 'Please choose a budget range or select "To Be Discussed".';
  }

  if (details.length < 15) {
    errors.details = 'Please share a brief summary of your project (at least 15 characters).';
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    errors: {},
    data: { fullName, email, companyName, phone, service, budget, details },
  };
}

export function validateCareerApplication(
  raw: unknown
): ValidationResult<CareerApplicationInput> {
  const input = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const roleId = cleanText(input.roleId, 80);
  const roleTitle = cleanText(input.roleTitle, 140);
  const fullName = cleanText(input.fullName, 120);
  const email = cleanText(input.email, 160).toLowerCase();
  const portfolioUrl = cleanText(input.portfolioUrl, 300);
  const experience = cleanText(input.experience, 60);
  const coverNote = cleanMultiline(input.coverNote, 2500);

  const errors: Record<string, string> = {};

  if (!roleId || !roleTitle) {
    errors.roleId = 'Please select a valid role.';
  }
  if (fullName.length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!email || !EMAIL_RE.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (portfolioUrl && !isSafeHttpUrl(portfolioUrl)) {
    errors.portfolioUrl = 'Please enter a valid http(s) URL to your resume or portfolio.';
  }
  if (!experience) {
    errors.experience = 'Please indicate your experience level.';
  }
  if (coverNote.length < 20) {
    errors.coverNote = 'Please include a short introduction (at least 20 characters).';
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    errors: {},
    data: { roleId, roleTitle, fullName, email, portfolioUrl, experience, coverNote },
  };
}

export function filterByCategory<T extends { category: string }>(
  items: T[],
  activeCategory: string
): T[] {
  if (!activeCategory || activeCategory === 'All') {
    return items;
  }
  return items.filter(
    (item) => item.category.toLowerCase() === activeCategory.toLowerCase()
  );
}

export function shouldShowSessionPopup(params: {
  dismissedThisSession: boolean;
  triggerMode: 'dwell' | 'submissions';
  elapsedMs: number;
  dwellThresholdMs: number;
  successfulSubmissions: number;
  submissionThreshold: number;
}): boolean {
  if (params.dismissedThisSession) return false;
  if (params.triggerMode === 'submissions') {
    return params.successfulSubmissions >= params.submissionThreshold;
  }
  return params.elapsedMs >= params.dwellThresholdMs;
}
