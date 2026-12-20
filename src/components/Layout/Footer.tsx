import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, Facebook, Linkedin, Instagram } from 'lucide-react';

const TikTokIcon = () => <svg fill="currentColor" width="18" height="18" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.022 1.61-.013 1.91-.02.08.53.63.91.75 1.17.12.11.71.62.24.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01.92.01.84-.03.75-.03.4-.54.79-1.35.94-1.31.92-3.58.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.1-3.34-3.12-3.59-5.43-.29-2.42.75-4.79 2.59-6.27 1.62-1.33.79-1.84 5.92-1.32v4.03c-1.02-.35-2.23-.14-3.05.55-.9.7-1.15 1.91-.73 2.93.31.83 1.11 1.48 2.01 1.6.86.13 1.8-.12 2.4-.76.54-.53.76-1.28.76-2.02V.02z"/></svg>;
const XIcon = () => <svg fill="currentColor" width="18" height="18" viewBox="0 0 512 512"><path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8l164.9-199.9L26.8 48h145.6l100.5 132.3L389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z"/></svg>;

interface FooterProps {
  isLandingPage: boolean;
}

const SOCIALS = [
  { href: 'https://za.linkedin.com/in/thabomotsumi', label: 'LinkedIn', icon: <Linkedin size={18} /> },
  { href: 'https://x.com/HappyHunter35', label: 'X (formerly Twitter)', icon: <XIcon /> },
  { href: 'https://www.instagram.com/happyhunterdigital/', label: 'Instagram', icon: <Instagram size={18} /> },
  { href: 'https://www.tiktok.com/@happyhunterdigital', label: 'TikTok', icon: <TikTokIcon /> },
  { href: 'https://www.facebook.com/Happyhunterdigital/', label: 'Facebook', icon: <Facebook size={18} /> },
];

export const Footer: React.FC<FooterProps> = ({ isLandingPage }) => {
  if (isLandingPage) return null;

  return (
    <footer className="border-t border-line bg-ink px-6 py-16 text-left">
      <div className="container mx-auto grid gap-12 md:grid-cols-2 lg:grid-cols-5">
        <div className="space-y-5">
          <div className="flex items-center gap-3">
            <img src="https://res.cloudinary.com/dkyg07qvv/image/upload/v1797762891/happyhunterdigital_official_logo_xttrms.svg" width={40} height={40} loading="lazy" decoding="async" className="w-10 h-10 object-contain" alt="Happy Hunter Digital logo" />
            <span className="font-bold text-lg tracking-tight">
              <span className="text-paper">happyhunter</span><span className="text-signal">digital</span>
            </span>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-ash">Web development and marketing engineering for South African businesses. We help you get found on Google and AI search, and turn WhatsApp into a sales channel. Based in Pretoria, working nationwide.</p>
        </div>

        <div className="space-y-5">
          <h3 className="border-b border-line pb-4 text-[11px] font-black uppercase tracking-[0.3em] text-ash">Contact</h3>
          <div className="space-y-3 text-xs font-medium">
            <a href="mailto:motsumitl@happyhunterdigital.com" className="flex items-center gap-3 text-paper transition-colors hover:text-signal"><Mail size={16} className="text-signal" /> motsumitl@happyhunterdigital.com</a>
            <a href="https://wa.me/27601016673" className="flex items-center gap-3 text-paper transition-colors hover:text-signal"><Phone size={16} className="text-signal" /> +27 (0) 60 101 6673</a>
          </div>
        </div>

        <div className="space-y-5">
          <h3 className="border-b border-line pb-4 text-[11px] font-black uppercase tracking-[0.3em] text-ash">Location</h3>
          <p className="text-xs leading-relaxed text-paper">
            574 Fred Messenger Avenue, Andeon<br />Pretoria West, Pretoria, 0183<br />South Africa
            <br /><span className="text-ash">Serving clients across South Africa.</span>
          </p>
        </div>

        <div className="space-y-5">
          <h3 className="border-b border-line pb-4 text-[11px] font-black uppercase tracking-[0.3em] text-ash">Quick Links</h3>
          <div className="flex flex-col gap-3 text-xs font-bold uppercase tracking-widest">
            <Link to="/services" className="text-paper transition-colors hover:text-signal">Services</Link>
            <Link to="/pricing" className="text-paper transition-colors hover:text-signal">Pricing</Link>
            <Link to="/work" className="text-paper transition-colors hover:text-signal">Our Work</Link>
            <Link to="/blog" className="text-paper transition-colors hover:text-signal">Blog</Link>
            <Link to="/faq" className="text-paper transition-colors hover:text-signal">FAQ</Link>
            <Link to="/about" className="text-paper transition-colors hover:text-signal">About</Link>
            <Link to="/contact" className="text-paper transition-colors hover:text-signal">Contact</Link>
          </div>
        </div>

        <div className="space-y-5">
          <h3 className="border-b border-line pb-4 text-[11px] font-black uppercase tracking-[0.3em] text-ash">Follow Us</h3>
          <div className="flex flex-wrap gap-3">
            {SOCIALS.map((social) => (
              <a
                key={social.href}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-graphite text-ash transition-colors hover:border-line-strong hover:text-signal"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto mt-16 flex flex-col items-center justify-between gap-6 border-t border-line pt-8 md:flex-row">
        <div className="flex flex-col md:flex-row items-center gap-4">
          <p className="text-[9px] font-black uppercase tracking-[0.5em] text-ash">&copy; 2026 Happy Hunter Digital</p>
          <p className="text-[10px] font-medium tracking-wide text-ash">Reg. no. 2025957365 · Not VAT registered</p>
        </div>
        <div className="flex items-center gap-6 text-[10px] font-bold uppercase tracking-widest text-ash">
          <Link to="/privacy-policy" className="transition-colors hover:text-signal">Privacy Policy</Link>
          <Link to="/terms" className="transition-colors hover:text-signal">Terms</Link>
          <button
            type="button"
            onClick={() => document.dispatchEvent(new Event('hh:open-consent'))}
            className="uppercase transition-colors hover:text-signal"
          >
            Cookie settings
          </button>
        </div>
      </div>
    </footer>
  );
};
