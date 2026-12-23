import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterByCategory,
  isSafeHttpUrl,
  shouldShowSessionPopup,
  validateCareerApplication,
  validateInquiry,
} from './validation';

test('validateInquiry accepts valid payload and normalizes fields', () => {
  const result = validateInquiry({
    fullName: '  Aarav Mehta  ',
    email: 'AARAV@Company.com ',
    companyName: '  Studio North ',
    phone: '+1 (555) 234-5678',
    service: 'Design',
    budget: '$5,000 – $15,000 (Placeholder)',
    details: 'We need a complete brand identity and corporate website redesign.',
  });

  assert.equal(result.ok, true);
  assert.equal(result.data?.fullName, 'Aarav Mehta');
  assert.equal(result.data?.email, 'aarav@company.com');
  assert.equal(result.data?.companyName, 'Studio North');
  assert.deepEqual(result.errors, {});
});

test('validateInquiry rejects missing required fields and invalid email/phone', () => {
  const result = validateInquiry({
    fullName: 'A',
    email: 'not-an-email',
    phone: 'abc',
    service: '',
    budget: '',
    details: 'Too short',
  });

  assert.equal(result.ok, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.service);
  assert.ok(result.errors.budget);
  assert.ok(result.errors.details);
});

test('validateCareerApplication validates safe portfolio URLs', () => {
  const unsafe = validateCareerApplication({
    roleId: 'role-uiux',
    roleTitle: 'Senior UI/UX Designer',
    fullName: 'Maya Lin',
    email: 'maya@example.com',
    portfolioUrl: 'javascript:alert(1)',
    experience: '4+ years',
    coverNote: 'I have four years of product design experience building web apps.',
  });
  assert.equal(unsafe.ok, false);
  assert.ok(unsafe.errors.portfolioUrl);

  const safe = validateCareerApplication({
    roleId: 'role-uiux',
    roleTitle: 'Senior UI/UX Designer',
    fullName: 'Maya Lin',
    email: 'maya@example.com',
    portfolioUrl: 'https://example.com/portfolio',
    experience: '4+ years',
    coverNote: 'I have four years of product design experience building web apps.',
  });
  assert.equal(safe.ok, true);
});

test('isSafeHttpUrl rejects javascript and data URIs', () => {
  assert.equal(isSafeHttpUrl('https://quoteincode.com'), true);
  assert.equal(isSafeHttpUrl('http://example.com/resume.pdf'), true);
  assert.equal(isSafeHttpUrl('javascript:alert(1)'), false);
  assert.equal(isSafeHttpUrl('data:text/html,<script>alert(1)</script>'), false);
  assert.equal(isSafeHttpUrl(''), false);
});

test('filterByCategory returns all items or exact category matches', () => {
  const items = [
    { id: 1, category: 'Design' },
    { id: 2, category: 'Development' },
    { id: 3, category: 'design' },
  ];
  assert.equal(filterByCategory(items, 'All').length, 3);
  assert.equal(filterByCategory(items, 'Design').length, 2);
  assert.equal(filterByCategory(items, 'Branding').length, 0);
});

test('shouldShowSessionPopup enforces dwell, submission threshold, and single dismissal', () => {
  assert.equal(
    shouldShowSessionPopup({
      dismissedThisSession: false,
      triggerMode: 'dwell',
      elapsedMs: 14999,
      dwellThresholdMs: 15000,
      successfulSubmissions: 0,
      submissionThreshold: 15,
    }),
    false
  );
  assert.equal(
    shouldShowSessionPopup({
      dismissedThisSession: false,
      triggerMode: 'dwell',
      elapsedMs: 15000,
      dwellThresholdMs: 15000,
      successfulSubmissions: 0,
      submissionThreshold: 15,
    }),
    true
  );
  assert.equal(
    shouldShowSessionPopup({
      dismissedThisSession: true,
      triggerMode: 'dwell',
      elapsedMs: 60000,
      dwellThresholdMs: 15000,
      successfulSubmissions: 0,
      submissionThreshold: 15,
    }),
    false
  );
  assert.equal(
    shouldShowSessionPopup({
      dismissedThisSession: false,
      triggerMode: 'submissions',
      elapsedMs: 60000,
      dwellThresholdMs: 15000,
      successfulSubmissions: 14,
      submissionThreshold: 15,
    }),
    false
  );
  assert.equal(
    shouldShowSessionPopup({
      dismissedThisSession: false,
      triggerMode: 'submissions',
      elapsedMs: 0,
      dwellThresholdMs: 15000,
      successfulSubmissions: 15,
      submissionThreshold: 15,
    }),
    true
  );
});
