import React, { useState } from 'react';
import { AuditForm, COUNTRY_CODES } from './AuditForm';
import { AuditResults } from './AuditResults';
import { httpsCallable } from 'firebase/functions';
import { functions } from '../../firebaseConfig';
import { PageMeta } from '../../components/PageMeta';

// Completion of the Free Online Business Health Check triggers the playbook
// lead capture — the free 2026 AI Marketing Playbook is sent to the lead.
const submitPlaybookRequest = httpsCallable(functions, 'submitPlaybookRequest');

interface AuditData {
  success: boolean;
  score: number;
  summary: string;
  truths: string[];
  telemetry: {
    mapsStatus: string;
    mapsName?: string;
    rating?: number;
    reviewCount?: number;
    gbpOnly: boolean;
    gbpUrl: string;
    website: string;
    schema: boolean;
    schemasDetected: string[];
    kgmid?: string | null;
    kgmidName?: string | null;
    kgmidSource?: string | null;
    title?: string;
    description?: string;
    viewport?: string;
  };
}

export const AiAudit: React.FC = () => {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: '', designation: '', biz: '', mail: '', web: '', loc: '', wa: '', countryCode: '+27' });
  const [phoneError, setPhoneError] = useState('');
  const [scanProgress, setScanProgress] = useState(0);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AuditData | null>(null);
  const [error, setError] = useState('');

  const validatePhone = (countryCode: string, raw: string) => {
    const national = raw.replace(/^0+/, '');
    if (!national) return '';
    const country = COUNTRY_CODES.find((c) => c.code === countryCode);
    if (country && national.length !== country.digits) {
      return `Enter ${country.digits} digits for ${country.name} (without the leading 0).`;
    }
    return /^[1-9]\d{5,14}$/.test(national) ? '' : 'Invalid phone format.';
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/[^0-9]/g, '').slice(0, 12);
    setForm({ ...form, wa: val });
    setPhoneError(validatePhone(form.countryCode, val));
  };

  const handleCountryCodeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setForm({ ...form, countryCode: e.target.value });
    if (form.wa) setPhoneError(validatePhone(e.target.value, form.wa));
  };

  const runHealthCheck = async () => {
    if (phoneError) return;

    const fullWhatsapp = form.wa ? form.countryCode + form.wa.replace(/^0+/, '') : '';

    const currentCount = parseInt(localStorage.getItem('hhd_audit_count') || '0', 10);
    if (currentCount >= 3) {
      setError('You have already used your 3 free checks. Contact us if you need another.');
      return;
    }

    setLoading(true);
    setError('');
    setScanProgress(0);
    setStep(2);

    const progressInterval = setInterval(() => {
      setScanProgress(prev => Math.min(prev + 18, 90));
    }, 800);

    try {
      const performAudit = httpsCallable(functions, 'performAudit');
      const timeout = new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error('deadline-exceeded')), 120000)
      );
      const response = await Promise.race([
        performAudit({
          businessName: form.biz,
          city: form.loc,
          websiteUrl: form.web || "",
          clientEmail: form.mail,
          whatsapp: fullWhatsapp,
          requesterName: form.name,
          requesterDesignation: form.designation
        }),
        timeout,
      ]);
      clearInterval(progressInterval);
      setScanProgress(100);

      localStorage.setItem('hhd_audit_count', String(currentCount + 1));

      setResult(response.data as AuditData);
      setStep(3);

      // Combine lead gen with the audit: completing the health check earns the
      // free playbook, so deliver it automatically to the same contact.
      try {
        await submitPlaybookRequest({
          email: form.mail,
          whatsapp: fullWhatsapp
        });
      } catch (playbookErr) {
        // Playbook delivery is best-effort — never fail the audit report over it.
        console.error("Playbook auto-send failed:", playbookErr);
      }
    } catch (err: any) {
      clearInterval(progressInterval);
      const msg = err?.message || '';
      if (msg.includes('resource-exhausted') || msg.includes('exhausted')) {
        setError('You have already used your 3 free checks. Contact us if you need another.');
        localStorage.setItem('hhd_audit_count', '3');
      }
      else if (msg.includes('not-found') || msg.includes('Business not found')) setError('We couldn\'t find that business. Please double-check the name and city.');
      else if (msg.includes('invalid-argument')) {
        if (msg.toLowerCase().includes('url') || msg.toLowerCase().includes('domain')) {
          setError('Please enter a valid website URL like www.yourbusiness.com');
        } else {
          setError('Please check your inputs and try again.');
        }
      }
      else if (msg.includes('failed-precondition')) setError('Something went wrong on our end. Please try again, or WhatsApp us and we will email your report within 24 hours.');
      else if (msg.includes('deadline-exceeded')) setError('The check is taking longer than usual. Please try again, or WhatsApp us on +27 60 101 6673 and we will email your report within 24 hours.');
      else setError('Something went wrong. Please try again, or WhatsApp us on +27 60 101 6673 and we will email your report within 24 hours.');
      setStep(1);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white py-20 px-4">
      <PageMeta
        title="Free Online Business Health Check | Happy Hunter Digital"
        description="See exactly why customers can't find your business online. A free check of your website, Google listing, and search visibility — no jargon, no hard sell."
        path="/audit"
      />
      <div className="max-w-6xl mx-auto">
        {step !== 3 && (
        <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4">
              Free Online Business <span className="text-yellow-500">Health Check</span>
            </h1>
            <p className="text-gray-400 font-mono text-sm">Check if customers can find you on Google, ChatGPT, and WhatsApp. No jargon, no obligation.</p>
          </div>
        )}

        {error && (
          <div className="max-w-2xl mx-auto mb-6 p-4 bg-red-500/10 border border-red-500/50 rounded-xl text-red-400 text-sm font-mono">
            ⚠️ {error}
          </div>
        )}

        <AuditForm
          step={step}
          form={form}
          setForm={setForm}
          phoneError={phoneError}
          handlePhoneChange={handlePhoneChange}
          handleCountryCodeChange={handleCountryCodeChange}
          runHealthCheck={runHealthCheck}
          scanProgress={scanProgress}
          loading={loading}
        />

        {step === 3 && result && (
          <AuditResults 
            result={result}
            onReset={() => {
              setResult(null);
              setStep(1);
              setForm({ name: '', designation: '', biz: '', mail: '', web: '', loc: '', wa: '', countryCode: '+27' });
              setError('');
            }}
          />
        )}
      </div>
    </div>
  );
};
