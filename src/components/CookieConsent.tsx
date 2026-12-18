import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { CONSENT_OPEN_EVENT, getConsent, setConsent } from '../lib/consent';

export const CookieConsent = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(getConsent() === null);

    const reopen = () => setShow(true);
    document.addEventListener(CONSENT_OPEN_EVENT, reopen);
    return () => document.removeEventListener(CONSENT_OPEN_EVENT, reopen);
  }, []);

  const choose = (choice: 'accepted' | 'declined') => {
    setConsent(choice);
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-6 left-6 right-6 z-[300] flex justify-center animate-fade-in pointer-events-none">
      <div
        role="dialog"
        aria-live="polite"
        aria-label="Cookie consent"
        className="w-full max-w-4xl bg-graphite border border-line rounded-xl flex flex-col md:flex-row items-center justify-between gap-6 p-8 pointer-events-auto"
      >
        <div className="flex items-start gap-5 text-left">
          <div className="p-3 bg-signal/10 rounded-lg text-signal shrink-0">
            <ShieldCheck size={28} />
          </div>
          <p className="text-ash text-xs md:text-sm leading-relaxed">
            We use cookies to improve your experience and measure how our site performs. Analytics and
            marketing scripts stay off until you accept. Read our{' '}
            <Link to="/privacy-policy" className="text-signal underline font-bold hover:text-paper transition-colors">
              Privacy Policy
            </Link>{' '}
            for full details under <strong className="text-paper font-black">POPIA</strong> and{' '}
            <strong className="text-paper font-black">GDPR</strong>.
          </p>
        </div>
        <div className="flex items-center gap-4 shrink-0 w-full md:w-auto">
          <button
            onClick={() => choose('declined')}
            className="flex-1 md:flex-none text-ash hover:text-paper text-xs font-black uppercase tracking-widest px-6 transition-colors"
          >
            Decline
          </button>
          <button
            onClick={() => choose('accepted')}
            className="flex-1 md:flex-none bg-signal text-ink px-10 py-4 rounded-lg text-xs font-black uppercase tracking-widest hover:bg-signal-hover transition-colors"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
};
