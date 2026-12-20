import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { CONSENT_OPEN_EVENT, getConsent, setConsent } from '../lib/consent';

interface CookieConsentProps {
  onVisibilityChange?: (visible: boolean) => void;
}

export const CookieConsent = ({ onVisibilityChange }: CookieConsentProps) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(getConsent() === null);

    const reopen = () => setShow(true);
    document.addEventListener(CONSENT_OPEN_EVENT, reopen);
    return () => document.removeEventListener(CONSENT_OPEN_EVENT, reopen);
  }, []);

  useEffect(() => {
    onVisibilityChange?.(show);
  }, [show, onVisibilityChange]);

  const choose = (choice: 'accepted' | 'declined') => {
    setConsent(choice);
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-[200] flex justify-center animate-fade-in pointer-events-none p-0 sm:bottom-6 sm:px-6">
      <div
        role="dialog"
        aria-labelledby="cookie-title"
        aria-describedby="cookie-desc"
        className="w-full max-w-4xl bg-black/95 backdrop-blur-2xl border-t sm:border border-gray-800 rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6 p-5 sm:p-6 md:p-8 pointer-events-auto"
      >
        <div className="flex items-start gap-4 text-left">
          <div className="p-2.5 bg-yellow-500/10 rounded-2xl text-yellow-500 shrink-0" aria-hidden="true">
            <ShieldCheck size={24} />
          </div>
          <div>
            <h2 id="cookie-title" className="text-white font-black uppercase tracking-wider text-xs mb-1">
              Your cookie choice
            </h2>
            <p id="cookie-desc" className="text-gray-300 text-xs md:text-sm leading-relaxed">
              Analytics and marketing scripts stay off until you accept. Read our{' '}
              <Link to="/privacy-policy" className="text-amber-400 underline font-bold hover:text-white transition-colors">
                Privacy Policy
              </Link>{' '}
              for details under <strong className="text-white font-black">POPIA</strong> and{' '}
              <strong className="text-white font-black">GDPR</strong>.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 shrink-0 w-full md:w-auto">
          <button
            onClick={() => choose('declined')}
            className="flex-1 md:flex-none text-gray-300 hover:text-white text-xs font-black uppercase tracking-widest px-5 py-3 transition-colors focus-visible:ring-2 focus-visible:ring-amber-400 rounded-lg"
          >
            Decline
          </button>
          <button
            onClick={() => choose('accepted')}
            className="flex-1 md:flex-none bg-yellow-500 text-black px-8 py-3.5 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-white transition-all shadow-xl shadow-yellow-500/20 focus-visible:ring-2 focus-visible:ring-white"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
};
