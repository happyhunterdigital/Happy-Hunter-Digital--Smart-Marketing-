import React, { useState } from 'react';
import { Search, Terminal, Code, Loader2, ChevronDown, User, Briefcase, Building2, Mail, Globe, Phone } from 'lucide-react';

const COUNTRY_CODES = [
  { code: '+27', country: 'ZA', name: 'South Africa', digits: 9 },
  { code: '+1', country: 'US', name: 'United States', digits: 10 },
  { code: '+44', country: 'UK', name: 'United Kingdom', digits: 10 },
  { code: '+61', country: 'AU', name: 'Australia', digits: 9 },
  { code: '+353', country: 'IE', name: 'Ireland', digits: 9 },
  { code: '+33', country: 'FR', name: 'France', digits: 9 },
  { code: '+49', country: 'DE', name: 'Germany', digits: 11 },
  { code: '+31', country: 'NL', name: 'Netherlands', digits: 9 },
  { code: '+7', country: 'RU', name: 'Russia', digits: 10 },
  { code: '+86', country: 'CN', name: 'China', digits: 11 },
  { code: '+91', country: 'IN', name: 'India', digits: 10 },
  { code: '+234', country: 'NG', name: 'Nigeria', digits: 10 },
  { code: '+254', country: 'KE', name: 'Kenya', digits: 10 },
  { code: '+255', country: 'TZ', name: 'Tanzania', digits: 10 },
  { code: '+256', country: 'UG', name: 'Uganda', digits: 9 },
];

const DESIGNATIONS = [
  'CEO / Founder',
  'Managing Director',
  'Marketing Manager',
  'Operations Manager',
  'Sales Director',
  'Business Owner',
  'Entrepreneur',
  'IT / Technical Lead',
  'Consultant',
  'Other',
];

interface AuditFormProps {
  step: number;
  form: {
    name: string;
    designation: string;
    biz: string;
    mail: string;
    web: string;
    loc: string;
    wa: string;
    countryCode: string;
  };
  setForm: (form: any) => void;
  phoneError: string;
  handlePhoneChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleCountryCodeChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  runHealthCheck: () => void;
  scanProgress: number;
  loading: boolean;
}

const FIELD =
  'p-4 rounded-lg border border-line bg-graphite focus-within:border-signal transition-colors';
const LABEL =
  'text-[10px] font-bold text-ash uppercase tracking-widest mb-2 flex items-center gap-2';
const INPUT =
  'w-full bg-transparent text-paper text-base outline-none placeholder:text-zinc-600';

export const AuditForm: React.FC<AuditFormProps> = ({
  step, form, setForm, phoneError, handlePhoneChange, handleCountryCodeChange, runHealthCheck, scanProgress, loading
}) => {
  const [terminalFocus, setTerminalFocus] = useState(false);
  const [designationOpen, setDesignationOpen] = useState(false);

  const scanSteps = [
    "Checking your Google Business Profile...",
    "Looking at your website...",
    "Checking your listings across the web...",
    "Checking if AI tools can find you...",
    "Creating your report..."
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.designation || !form.biz || !form.mail || phoneError || !form.wa) return;
    runHealthCheck();
  };

  return (
    <>
      {step === 1 && (
        <form onSubmit={(e) => { e.preventDefault(); handleSubmit(e); }}
          className="max-w-2xl space-y-4 bg-ink p-6 md:p-10 rounded-xl border border-line">
          <div className="text-left mb-6 border-b border-line pb-6">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-signal/10 text-signal text-[10px] font-black uppercase tracking-[0.2em] mb-4">
              <Terminal size={12} /> Online Visibility Check
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-paper uppercase tracking-tight leading-none">
              Free Online Business<br />Health Check
            </h2>
            <p className="text-ash text-sm mt-3">Complete the fields below to see where your business stands online. This is completely free with no obligation.</p>
          </div>

          {/* 1. YOUR NAME */}
          <div className={FIELD}>
            <label className={LABEL}>
              <User size={12} className="text-ash" /> Your Name
            </label>
            <input
              className={INPUT}
              placeholder="e.g. Thabo Motsumi"
              onChange={e => setForm({ ...form, name: e.target.value })}
              value={form.name}
              required
            />
          </div>

          {/* 2. DESIGNATION */}
          <div className={FIELD}>
            <label className={LABEL}>
              <Briefcase size={12} className="text-ash" /> Your Role
            </label>
            <div className="relative">
              <button
                type="button"
                onClick={() => setDesignationOpen(!designationOpen)}
                aria-expanded={designationOpen}
                className={`w-full flex items-center justify-between bg-transparent text-left text-base outline-none py-1 ${form.designation ? 'text-paper' : 'text-zinc-600'}`}
              >
                <span>{form.designation || 'Select your role...'}</span>
                <ChevronDown size={16} className={`text-ash transition-transform ${designationOpen ? 'rotate-180' : ''}`} />
              </button>
              {designationOpen && (
                <div className="absolute z-50 top-full left-0 right-0 mt-2 bg-graphite border border-line rounded-lg overflow-hidden max-h-48 overflow-y-auto">
                  {DESIGNATIONS.map(d => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => { setForm({ ...form, designation: d }); setDesignationOpen(false); }}
                      className={`w-full text-left px-4 py-2.5 text-sm hover:bg-signal hover:text-ink transition-colors ${form.designation === d ? 'bg-signal/10 text-signal' : 'text-paper'}`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* 3. BUSINESS NAME */}
          <div className={`p-4 rounded-lg border transition-colors ${terminalFocus ? 'border-signal bg-ink' : 'border-line bg-graphite focus-within:border-signal'}`}>
            <label className={LABEL}>
              <Building2 size={12} className="text-ash" /> Business Name
            </label>
            <input
              className={INPUT}
              placeholder="e.g. Happy Hunter Digital"
              onFocus={() => setTerminalFocus(true)}
              onBlur={() => setTerminalFocus(false)}
              onChange={e => setForm({ ...form, biz: e.target.value })}
              value={form.biz}
              required
            />
          </div>

          {/* 4. EMAIL */}
          <div className={FIELD}>
            <label className={LABEL}>
              <Mail size={12} className="text-ash" /> Email Address
            </label>
            <input
              className={INPUT}
              placeholder="you@company.com"
              type="email"
              onChange={e => setForm({ ...form, mail: e.target.value })}
              value={form.mail}
              required
            />
          </div>

          {/* 5. WEBSITE (optional) */}
          <div className={FIELD}>
            <label className={LABEL}>
              <Globe size={12} className="text-ash" /> Website URL <span className="text-zinc-600 normal-case font-normal">— optional</span>
            </label>
            <input
              className={INPUT}
              placeholder="e.g. https://happyhunterdigital.com"
              type="text"
              onChange={e => setForm({ ...form, web: e.target.value })}
              value={form.web}
            />
          </div>

          {/* 6. WHATSAPP NUMBER */}
          <div className={`p-4 rounded-lg border transition-colors ${
            phoneError ? 'border-red-500' : (form.wa && !phoneError) ? 'border-emerald-500' : 'border-line bg-graphite focus-within:border-signal'
          }`}>
            <label className={LABEL}>
              <Phone size={12} className="text-ash" /> WhatsApp Number
            </label>
            <div className="flex gap-2 mb-2 items-center">
              <div className="relative">
                <select
                  value={form.countryCode}
                  onChange={handleCountryCodeChange}
                  aria-label="Country code"
                  className="bg-ink text-paper text-sm p-2.5 pr-8 rounded-lg border border-line outline-none appearance-none cursor-pointer min-w-[85px]"
                >
                  {COUNTRY_CODES.map(c => (
                    <option key={c.code} value={c.code}>{c.code} {c.country}</option>
                  ))}
                </select>
                <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-ash pointer-events-none" />
              </div>
              <input
                className="flex-1 bg-transparent text-paper outline-none text-base placeholder:text-zinc-600"
                placeholder="e.g. 601016673"
                type="tel"
                inputMode="numeric"
                value={form.wa}
                onChange={handlePhoneChange}
                required
              />
            </div>
            {phoneError && <p className="text-red-500 text-[10px] font-bold uppercase mt-1">{phoneError}</p>}
            {!phoneError && form.wa && (
              <p className="text-emerald-500 text-[10px] uppercase mt-1">
                Full number: {form.countryCode}{form.wa.replace(/^0+/, '')}
              </p>
            )}
          </div>

          <button type="submit" disabled={!!phoneError || !form.wa || !form.name || !form.designation || !form.biz || !form.mail || loading}
            className="w-full bg-signal p-5 rounded-lg font-black uppercase text-ink flex items-center justify-center gap-3 hover:bg-signal-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" /> Checking your business...
              </>
            ) : (
              <>Run Free Online Business Health Check <Code size={18} /></>
            )}
          </button>
        </form>
      )}

      {step === 2 && (
        <div className="max-w-2xl text-center py-24 bg-ink border border-line rounded-xl animate-fade-in">
          <div className="w-24 h-24 mx-auto mb-8 relative">
            <div className="absolute inset-0 border-4 border-line rounded-full"></div>
            <div className="absolute inset-0 border-4 border-t-signal rounded-full animate-spin"></div>
            <Search className="absolute inset-0 m-auto text-signal" size={32} />
          </div>
          <h2 className="text-3xl font-black text-paper uppercase tracking-tight mb-2">Checking Your Business Online</h2>
          <p className="text-signal text-sm mb-8">{scanSteps[Math.min(Math.floor(scanProgress / 20), scanSteps.length - 1)]}</p>
          <div className="w-64 h-2 bg-graphite rounded-full mx-auto overflow-hidden">
            <div className="h-full bg-signal rounded-full transition-all duration-500" style={{ width: `${scanProgress}%` }}></div>
          </div>
          <p className="text-ash text-xs mt-4">{scanProgress}% Complete</p>
        </div>
      )}
    </>
  );
};
