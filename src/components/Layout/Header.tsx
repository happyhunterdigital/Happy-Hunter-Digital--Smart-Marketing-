// src/components/Layout/Header.tsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Search, MessageCircle } from 'lucide-react';

interface HeaderProps {
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  isLandingPage: boolean;
}

const NAV_ITEMS = [
  { label: 'Services', href: '/services' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Work', href: '/work' },
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const Header: React.FC<HeaderProps> = ({ menuOpen, setMenuOpen, isLandingPage }) => {
  const location = useLocation();

  if (isLandingPage) return null;

  return (
    <>
      <header className="sticky top-0 z-50 bg-ink border-b border-line">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between gap-4 relative">
          <Link to="/" className="flex items-center gap-3 shrink-0" aria-label="Happy Hunter Digital home">
            <img
              src="https://res.cloudinary.com/dkyg07qvv/image/upload/v1797762891/happyhunterdigital_official_logo_xttrms.svg"
              alt="Happy Hunter Digital logo"
              width={36}
              height={36}
              className="w-9 h-9 object-contain"
            />
            <span className="hidden sm:block text-paper font-bold text-lg tracking-tight">
              happyhunter<span className="text-signal">digital</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                aria-current={location.pathname === item.href ? 'page' : undefined}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === item.href ? 'text-signal' : 'text-ash hover:text-paper'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="https://wa.me/27601016673?text=Hi%20Thabo%2C%20I%27d%20like%20to%20ask%20about%20your%20services."
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="hidden sm:flex items-center justify-center w-10 h-10 rounded-xl border border-white/10 text-[#25D366] hover:bg-white/5 hover:border-[#25D366]/40 transition-colors"
            >
              <MessageCircle size={18} />
            </a>
            <Link
              to="/audit"
              className="hidden sm:inline-flex items-center gap-2 h-10 px-5 rounded-lg bg-signal hover:bg-signal-hover text-ink font-bold text-sm transition-colors"
            >
              <Search size={16} />
              Free Health Check
            </Link>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              className="lg:hidden p-2 rounded-lg border border-line text-paper hover:border-line-strong transition-colors"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-nav"
        className={`fixed inset-0 top-16 z-40 bg-ink transition-opacity duration-300 lg:hidden ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <nav className="flex flex-col h-full px-6 pt-12 pb-8">
          <div className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-4 text-3xl font-black uppercase tracking-tight text-paper hover:text-signal transition-colors border-b border-line"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <Link
            to="/audit"
            onClick={() => setMenuOpen(false)}
            className="mt-auto inline-flex items-center justify-center gap-2 h-14 rounded-lg bg-signal text-ink font-black uppercase tracking-widest text-sm"
          >
            <Search size={18} />
            Start Free Health Check
          </Link>
          <a
            href="https://wa.me/27601016673?text=Hi%20Thabo%2C%20I%27d%20like%20to%20ask%20about%20your%20services."
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-3 inline-flex items-center justify-center gap-2 h-14 rounded-lg border border-line text-paper font-black uppercase tracking-widest text-sm hover:border-line-strong hover:text-signal transition-colors"
          >
            WhatsApp us
          </a>
        </nav>
      </div>
    </>
  );
};
