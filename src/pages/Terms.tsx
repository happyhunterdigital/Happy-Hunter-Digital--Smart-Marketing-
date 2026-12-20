// src/pages/Terms.tsx
import { ShieldCheck, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';

const SECTIONS = [
  {
    title: '1. Who these terms are with',
    body: (
      <>
        These terms cover the website and services of Happy Hunter Digital, a South African web development and
        marketing business based at 574 Fred Messenger Avenue, Andeon, Pretoria West, Pretoria, 0183. Company
        registration number: 2025957365. By using this
        website or buying a service, you agree to these terms. If you do not agree, please do not use the site.
      </>
    ),
  },
  {
    title: '2. Services and quotes',
    body: (
      <>
        Prices shown on this website are starting points and are not a final quote. Every project is confirmed in
        writing before work starts, including what is included, what is not, and the delivery date. Custom work,
        integrations and third-party costs (such as domains, hosting, payment providers or advertising spend) are
        quoted separately unless the quote says otherwise.
      </>
    ),
  },
  {
    title: '3. Payment',
    body: (
      <>
        Unless your quote says otherwise, projects are paid in stages and monthly services are billed in advance.
        Work may pause if an invoice is overdue. Quoted prices are in South African rand. We are not currently
        VAT registered; if that changes, VAT will be shown separately on your invoice.
      </>
    ),
  },
  {
    title: '4. What we need from you',
    body: (
      <>
        We need accurate business information, access to the accounts we are working on, and timely feedback. You are
        responsible for the content and claims you give us to publish, and for keeping your own passwords and
        backups secure once a project is handed over.
      </>
    ),
  },
  {
    title: '5. Results',
    body: (
      <>
        Search rankings, AI citations, advertising performance and lead volume depend on factors outside our
        control, including competitors, platforms and market conditions. We commit to doing the work carefully and
        reporting honestly. We do not promise a specific ranking, number of leads or amount of revenue.
      </>
    ),
  },
  {
    title: '6. Intellectual property',
    body: (
      <>
        Once a project is paid in full, you own the website content and designs we created specifically for you.
        We keep ownership of our own tools, templates and internal systems, and we may show the work in our
        portfolio unless you ask us in writing not to. Third-party software stays subject to its own licence.
      </>
    ),
  },
  {
    title: '7. Third-party services',
    body: (
      <>
        We may set up services run by other companies, such as Google, Meta, Cloudinary, Firebase or payment
        providers. Their terms and outages apply. We will help where we can, but we are not responsible for their
        decisions or downtime.
      </>
    ),
  },
  {
    title: '8. Liability',
    body: (
      <>
        We work with care, but to the extent South African law allows, our total liability for any claim is limited
        to the amount you paid us for the service in the six months before the claim. We are not liable for indirect
        losses such as lost profit or lost data where we could not have reasonably prevented them.
      </>
    ),
  },
  {
    title: '9. Privacy and cookies',
    body: (
      <>
        We handle personal information under POPIA and GDPR. Read the{' '}
        <Link to="/privacy-policy" className="text-amber-400 underline hover:text-white">
          Privacy Policy
        </Link>{' '}
        for what we collect, why, and how to change your cookie choice.
      </>
    ),
  },
  {
    title: '10. Changes and contact',
    body: (
      <>
        We may update these terms from time to time. The current version is always on this page. Questions about
        these terms? Email{' '}
        <a href="mailto:motsumitl@happyhunterdigital.com" className="text-amber-400 underline hover:text-white">
          motsumitl@happyhunterdigital.com
        </a>{' '}
        or WhatsApp +27 60 101 6673.
      </>
    ),
  },
];

export const Terms = () => (
  <div className="bg-[#050505] min-h-screen pb-20 animate-fade-in font-sans selection:bg-yellow-500 selection:text-black">
    <PageMeta
      title="Terms of Service | Happy Hunter Digital"
      description="Terms for using the Happy Hunter Digital website and services: quotes, payment, results, intellectual property, liability, privacy and contact details."
      path="/terms"
    />
    <header className="relative pt-40 pb-16 border-b border-gray-800 bg-[#0a0a0a]">
      <div className="relative z-10 container mx-auto px-6 max-w-4xl text-center">
        <Link
          to="/"
          className="inline-flex text-gray-400 hover:text-yellow-500 items-center gap-2 mb-10 uppercase text-[10px] font-black tracking-[0.2em] transition-colors"
        >
          <ArrowLeft size={16} /> Return to Base
        </Link>
        <div className="flex justify-center mb-6">
          <ShieldCheck className="text-yellow-500" size={48} />
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 uppercase tracking-tighter text-white leading-none">
          Terms of <span className="text-yellow-500 italic">Service</span>
        </h1>
        <p className="text-gray-400 text-xs uppercase tracking-widest font-bold mt-8">Last updated: December 2026</p>
      </div>
    </header>

    <article className="container mx-auto px-6 max-w-3xl py-16 text-gray-300 text-base leading-relaxed space-y-10">
      {SECTIONS.map((section) => (
        <section key={section.title}>
          <h2 className="text-xl md:text-2xl font-black text-white uppercase tracking-tighter mb-4 border-l-4 border-yellow-500 pl-4">
            {section.title}
          </h2>
          <p className="text-gray-400">{section.body}</p>
        </section>
      ))}
    </article>
  </div>
);
