// src/pages/Contact.tsx
import { Mail, Phone, MapPin, MessageCircle, ArrowRight, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';

const WHATSAPP_URL =
  'https://wa.me/27601016673?text=Hi%20Thabo%2C%20I%27d%20like%20to%20talk%20about%20my%20business.';
const CALL_URL =
  'mailto:motsumitl@happyhunterdigital.com?subject=Book%20a%2015-minute%20call&body=Hi%20Thabo%2C%0A%0AI%27d%20like%20to%20book%20a%2015-minute%20call.%0A%0AMy%20business%3A%20%0ABest%20time%20to%20reach%20me%3A%20';

export const Contact = () => (
  <div className="min-h-screen bg-[#050505]">
    <PageMeta
      title="Contact Happy Hunter Digital | Pretoria, South Africa"
      description="Talk to Happy Hunter Digital about your website, Google visibility, WhatsApp sales or AI chatbot. WhatsApp us, email us, or book a 15-minute call. Based in Pretoria, working nationwide."
      path="/contact"
    />

    <div className="container mx-auto max-w-5xl px-6 pt-32 pb-24">
      <header className="max-w-3xl mb-16">
        <p className="text-amber-400 text-xs font-black uppercase tracking-[0.3em] mb-5">Contact</p>
        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none text-white mb-6">
          Talk to a <span className="text-amber-500">real person</span>
        </h1>
        <p className="text-gray-400 text-lg leading-relaxed max-w-2xl">
          Tell us what your business does and what is not working online. You will usually hear back from Thabo within
          one working day. There is no obligation and no hard sell.
        </p>
      </header>

      <div className="grid md:grid-cols-2 gap-6 mb-16">
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group rounded-3xl border border-[#25D366]/30 bg-[#25D366]/5 p-8 hover:bg-[#25D366]/10 transition-colors focus-visible:ring-2 focus-visible:ring-[#25D366]"
        >
          <MessageCircle className="text-[#25D366] mb-5" size={28} />
          <h2 className="text-xl font-black text-white uppercase tracking-tight mb-2">WhatsApp us</h2>
          <p className="text-gray-400 text-sm mb-4">The fastest option. Send a message and we will reply on the same channel.</p>
          <span className="inline-flex items-center gap-2 text-[#25D366] text-xs font-black uppercase tracking-widest">
            +27 60 101 6673 <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </span>
        </a>

        <a
          href={CALL_URL}
          className="group rounded-3xl border border-amber-500/30 bg-amber-500/5 p-8 hover:bg-amber-500/10 transition-colors focus-visible:ring-2 focus-visible:ring-amber-500"
        >
          <Phone className="text-amber-500 mb-5" size={28} />
          <h2 className="text-xl font-black text-white uppercase tracking-tight mb-2">Book a 15-min call</h2>
          <p className="text-gray-400 text-sm mb-4">A short, focused call to work out whether we can help and what it would cost.</p>
          <span className="inline-flex items-center gap-2 text-amber-500 text-xs font-black uppercase tracking-widest">
            Send a call request <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </span>
        </a>
      </div>

      <div className="grid md:grid-cols-3 gap-8 border-t border-gray-900 pt-10 text-sm">
        <div>
          <h2 className="text-[11px] font-black uppercase tracking-[0.3em] text-gray-500 mb-3">Email</h2>
          <a
            href="mailto:motsumitl@happyhunterdigital.com"
            className="inline-flex items-center gap-2 text-gray-200 hover:text-amber-400 transition-colors break-all"
          >
            <Mail size={16} className="text-amber-500 shrink-0" /> motsumitl@happyhunterdigital.com
          </a>
        </div>
        <div>
          <h2 className="text-[11px] font-black uppercase tracking-[0.3em] text-gray-500 mb-3">Phone</h2>
          <a href="tel:+27601016673" className="inline-flex items-center gap-2 text-gray-200 hover:text-amber-400 transition-colors">
            <Phone size={16} className="text-amber-500" /> +27 (0) 60 101 6673
          </a>
        </div>
        <div>
          <h2 className="text-[11px] font-black uppercase tracking-[0.3em] text-gray-500 mb-3">Office</h2>
          <p className="flex items-start gap-2 text-gray-300 leading-relaxed">
            <MapPin size={16} className="text-amber-500 shrink-0 mt-0.5" />
            <span>574 Fred Messenger Avenue, Andeon<br />Pretoria West, Pretoria, 0183<br />South Africa</span>
          </p>
        </div>
      </div>

      <div className="mt-16 rounded-3xl border border-white/10 bg-white/[0.02] p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-black text-white uppercase tracking-tight mb-2">Not sure where to start?</h2>
          <p className="text-gray-400 text-sm">Run the free online business health check and get a plain-language report first.</p>
        </div>
        <Link
          to="/audit"
          className="inline-flex items-center justify-center gap-2 bg-amber-500 text-black font-black uppercase tracking-widest text-xs rounded-xl px-6 py-4 hover:bg-amber-400 transition-colors shrink-0"
        >
          <Search size={16} /> Free health check
        </Link>
      </div>
    </div>
  </div>
);
