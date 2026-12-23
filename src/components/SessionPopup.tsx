import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteContent';
import { shouldShowSessionPopup } from '../utils/validation';
import { BrandGlyph } from './BrandGraphics';

const STORAGE_KEY = 'qic_session_popup_dismissed';

interface SessionPopupProps {
  successfulSubmissions: number;
}

export function SessionPopup({ successfulSubmissions }: SessionPopupProps) {
  const [open, setOpen] = useState(false);

  const dismiss = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // Ignore storage access errors in restricted iframes
    }
  };

  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = sessionStorage.getItem(STORAGE_KEY) === '1';
    } catch {
      dismissed = false;
    }

    if (dismissed) return;

    if (SITE_CONFIG.popup.triggerMode === 'submissions') {
      if (
        shouldShowSessionPopup({
          dismissedThisSession: dismissed,
          triggerMode: 'submissions',
          elapsedMs: 0,
          dwellThresholdMs: SITE_CONFIG.popup.dwellDelayMs,
          successfulSubmissions,
          submissionThreshold: SITE_CONFIG.popup.submissionThreshold,
        })
      ) {
        setOpen(true);
      }
      return;
    }

    const timer = window.setTimeout(() => {
      let alreadyDismissed = false;
      try {
        alreadyDismissed = sessionStorage.getItem(STORAGE_KEY) === '1';
      } catch {
        alreadyDismissed = false;
      }
      if (
        shouldShowSessionPopup({
          dismissedThisSession: alreadyDismissed,
          triggerMode: 'dwell',
          elapsedMs: SITE_CONFIG.popup.dwellDelayMs,
          dwellThresholdMs: SITE_CONFIG.popup.dwellDelayMs,
          successfulSubmissions,
          submissionThreshold: SITE_CONFIG.popup.submissionThreshold,
        })
      ) {
        setOpen(true);
      }
    }, SITE_CONFIG.popup.dwellDelayMs);

    return () => window.clearTimeout(timer);
  }, [successfulSubmissions]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismiss();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-6 bg-[#021C41]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qic-popup-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) dismiss();
      }}
    >
      <div className="relative w-full max-w-md bg-white border border-[#DCEAFF] p-8 md:p-10 shadow-[0_24px_60px_-20px_rgba(2,28,65,0.28)] animate-qic-fade-up">
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close dialog"
          className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center text-[#666666] hover:text-[#191919] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-11 h-11 bg-[#EEF4FE] text-[#0D6DF2] flex items-center justify-center mb-6">
          <BrandGlyph name="concaveDiamond" className="w-6 h-6" />
        </div>

        <h2 id="qic-popup-title" className="type-h3 text-[#191919] mb-3">
          {SITE_CONFIG.popup.headline}
        </h2>
        <p className="type-b2 text-[#404040] mb-8">
          {SITE_CONFIG.popup.body}
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <Link
            to={SITE_CONFIG.popup.ctaTo}
            onClick={dismiss}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#0D6DF2] hover:bg-[#0A58C8] text-white text-[14px] font-medium transition-colors"
          >
            <span>{SITE_CONFIG.popup.ctaLabel}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={dismiss}
            className="px-4 py-3 text-[14px] font-medium text-[#666666] hover:text-[#191919] transition-colors cursor-pointer"
          >
            Maybe later
          </button>
        </div>
      </div>
    </div>
  );
}
