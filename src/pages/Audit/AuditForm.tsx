import React, { useState } from 'react';
import { Search, Code, Loader2, ChevronDown, Building2, Mail, Phone, Terminal, MapPin, Globe } from 'lucide-react';

export const COUNTRY_CODES = [
  { code: '+27', country: 'ZA', name: 'South Africa', digits: 9, group: 'South Africa' },
  { code: '+264', country: 'NA', name: 'Namibia', digits: 9, group: 'Southern Africa' },
  { code: '+267', country: 'BW', name: 'Botswana', digits: 8, group: 'Southern Africa' },
  { code: '+263', country: 'ZW', name: 'Zimbabwe', digits: 9, group: 'Southern Africa' },
  { code: '+258', country: 'MZ', name: 'Mozambique', digits: 9, group: 'Southern Africa' },
  { code: '+260', country: 'ZM', name: 'Zambia', digits: 9, group: 'Southern Africa' },
  { code: '+266', country: 'LS', name: 'Lesotho', digits: 8, group: 'Southern Africa' },
  { code: '+268', country: 'SZ', name: 'Eswatini', digits: 8, group: 'Southern Africa' },
  { code: '+265', country: 'MW', name: 'Malawi', digits: 9, group: 'Southern Africa' },
  { code: '+244', country: 'AO', name: 'Angola', digits: 9, group: 'Southern Africa' },
  { code: '+234', country: 'NG', name: 'Nigeria', digits: 10, group: 'Other' },
  { code: '+254', country: 'KE', name: 'Kenya', digits: 9, group: 'Other' },
  { code: '+255', country: 'TZ', name: 'Tanzania', digits: 9, group: 'Other' },
  { code: '+256', country: 'UG', name: 'Uganda', digits: 9, group: 'Other' },
  { code: '+44', country: 'GB', name: 'United Kingdom', digits: 10, group: 'Other' },
  { code: '+1', country: 'US', name: 'United States', digits: 10, group: 'Other' },
  { code: '+61', country: 'AU', name: 'Australia', digits: 9, group: 'Other' },
  { code: '+31', country: 'NL', name: 'Netherlands', digits: 9, group: 'Other' },
  { code: '+49', country: 'DE', name: 'Germany', digits: 11, group: 'Other' },
  { code: '+91', country: 'IN', name: 'India', digits: 10, group: 'Other' },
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

  const scanSteps = [
    "Checking your Google Business Profile...",
    "Looking at your website...",
    "Checking your listings across the web...",
    "Checking if AI tools can find you...",
    "Creating your report..."
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.biz.trim() || !form.mail.trim() || !form.loc.trim() || phoneError) return;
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

            {/* 1. BUSINESS NAME */}
            <div className={`p-4 rounded-lg border transition-colors ${terminalFocus ? 'border-signal bg-ink' : 'border-line bg-graphite focus-within:border-signal'}`}>
              <label className={LABEL}>
                <Building2 size={12} className="text-ash" /> Business Name
              </label>
              <input
                className={INPUT}
                placeholder="e.g. Happy Hunter Digital"
                onFocus={() => setTerminalFocus(true)}
                onBlur={() => setTerminalFocus(false)}
                autoComplete="organization"
                onChange={e => setForm({...form, biz: e.target.value})}
                value={form.biz}
                required
              />
            </div>

            {/* 2. CITY / LOCATION */}
            <div className={FIELD}>
              <label className={LABEL} htmlFor="audit-city">
                <MapPin size={12} className="text-ash" /> City / Location
              </label>
              <input
                id="audit-city"
                className={INPUT}
                placeholder="e.g. Johannesburg"
                autoComplete="address-level2"
                aria-describedby="audit-city-help"
                onChange={e => setForm({...form, loc: e.target.value})}
                value={form.loc}
                maxLength={120}
                required
              />
              <p id="audit-city-help" className="text-ash text-[10px] mt-1">
                The city or town you want to be found in. We search Google Maps for your business here.
              </p>
            </div>

            {/* 3. WEBSITE (OPTIONAL) */}
            <div className={FIELD}>
              <label className={LABEL} htmlFor="audit-website">
                <Globe size={12} className="text-ash" /> Website <span className="text-zinc-600 normal-case font-normal">(optional)</span>
              </label>
              <input
                id="audit-website"
                className={INPUT}
                placeholder="www.yourbusiness.com"
                type="text"
                inputMode="url"
                autoComplete="url"
                onChange={e => setForm({...form, web: e.target.value})}
                value={form.web}
                maxLength={300}
              />
              <p className="text-ash text-[10px] mt-1">
                Leave blank and we&apos;ll use the website linked on your Google Business Profile.
              </p>
            </div>

            {/* 4. EMAIL */}
            <div className={FIELD}>
              <label className={LABEL} htmlFor="audit-email">
                <Mail size={12} className="text-ash" /> Email Address
              </label>
              <input
                id="audit-email"
                className={INPUT}
                placeholder="you@company.com"
                type="email"
                autoComplete="email"
                onChange={e => setForm({...form, mail: e.target.value})}
                value={form.mail}
                required
              />
            </div>

            {/* 5. WHATSAPP NUMBER */}
            <div className={`p-4 rounded-lg border transition-colors ${
              phoneError ? 'border-red-500' : (form.wa && !phoneError) ? 'border-emerald-500' : 'border-line bg-graphite focus-within:border-signal'
            }`}>
              <label className={LABEL}>
                <Phone size={12} className="text-ash" /> WhatsApp Number <span className="text-zinc-600 normal-case font-normal">(optional)</span>
              </label>
            <div className="flex gap-2 mb-2 items-center">
              <div className="relative">
                <select
                  value={form.countryCode}
                  onChange={handleCountryCodeChange}
                  aria-label="Country code"
                  className="bg-ink text-paper text-sm p-2.5 pr-8 rounded-lg border border-line outline-none appearance-none cursor-pointer max-w-[170px]"
                >
                  {['South Africa', 'Southern Africa', 'Other'].map((group) => (
                    <optgroup key={group} label={group}>
                      {COUNTRY_CODES.filter((c) => c.group === group).map((c) => (
                        <option key={c.code + c.country} value={c.code}>{c.name} ({c.code})</option>
                      ))}
                    </optgroup>
                  ))}
                </select>
                <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-ash pointer-events-none" />
              </div>
              <input
                className="flex-1 bg-transparent text-paper outline-none text-base placeholder:text-zinc-600"
                placeholder={`e.g. ${form.countryCode === '+27' ? '82 123 4567' : 'phone number'}`}
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                aria-label="WhatsApp number (optional)"
                aria-describedby="phone-help"
                value={form.wa}
                onChange={handlePhoneChange}
              />
            </div>
            <p id="phone-help" className="text-ash text-[10px] mb-1">
              We only message you about your report. Enter the number without the leading 0.
            </p>
            {phoneError && <p className="text-red-500 text-[10px] font-bold uppercase mt-1" role="alert">{phoneError}</p>}
            {!phoneError && form.wa && (
              <p className="text-emerald-400 text-[10px] uppercase mt-1">
                Full number: {form.countryCode}{form.wa.replace(/^0+/, '')}
              </p>
            )}
          </div>

          <button type="submit" disabled={!!phoneError || !form.biz.trim() || !form.mail.trim() || !form.loc.trim() || loading}
            className="w-full bg-signal p-5 rounded-lg font-black uppercase text-ink flex items-center justify-center gap-3 hover:bg-signal-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" /> Checking your business...
              </>
            ) : (
              <>Get my free report <Code size={18}/></>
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
          <p className="text-signal text-sm mb-8" aria-live="polite">{scanSteps[Math.min(Math.floor(scanProgress / 20), scanSteps.length - 1)]}</p>
          <div className="w-64 h-2 bg-graphite rounded-full mx-auto overflow-hidden" role="progressbar" aria-valuenow={scanProgress} aria-valuemin={0} aria-valuemax={100} aria-label="Health check progress">
            <div className="h-full bg-signal rounded-full transition-all duration-500" style={{ width: `${scanProgress}%` }}></div>
          </div>
          <p className="text-ash text-xs mt-4">{scanProgress}% complete</p>
          <p className="text-ash text-[11px] mt-2">This usually takes under a minute. Please keep this page open.</p>
        </div>
      )}
    </>
  );
};
