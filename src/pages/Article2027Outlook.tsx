// src/pages/Article2027Outlook.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Share2 } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { OutlookMark } from '../components/OutlookMark';

const HERO_IMAGE =
  'https://res.cloudinary.com/dkyg07qvv/image/upload/v1797979106/happyhunterdigital-one-entity-six-engines-og-1200x630.jpg_rhhnya.png';
const REPORT_CARD_IMAGE =
  'https://res.cloudinary.com/dkyg07qvv/image/upload/v1797979107/happyhunterdigital-ai-visibility-report-card-illustration-1600x900.png_uiopqb.jpg';
const DASHBOARD_IMAGE =
  'https://res.cloudinary.com/dkyg07qvv/image/upload/v1797979105/happyhunterdigital-growth-os-six-engines-dashboard-1600x900.png_hjc70z.jpg';
const CONTROL_ROOM_IMAGE =
  'https://res.cloudinary.com/dkyg07qvv/image/upload/v1797979106/happyhunterdigital-smartcrm-back-office-control-room-1600x900.png_a6jiur.jpg';

const POST_URL = 'https://www.happyhunterdigital.com/blog/one-entity-six-engines-2027';
const POST_TITLE = 'One Entity, Six Engines: Where the Smart Marketing Platform Goes in 2027';
const POST_DESCRIPTION =
  'The 2027 outlook for AI visibility: one canonical business entity, measured AI citations, six engines in one Growth OS, and a smarter back office.';
const PUBLISHED = '2026-12-23';

const engines = [
  {
    name: 'Customer truth',
    does: 'Turns calls, tickets and WhatsApp chats into the exact words buyers use.',
    today: 'Partial',
  },
  {
    name: 'Founder content',
    does: 'One voice note a week becomes five drafts in the founder’s own voice.',
    today: 'Partial',
  },
  {
    name: 'Outbound signal',
    does: 'Only reaches out when there is a real trigger: a hire, a regulation, a review, a stack change.',
    today: 'Partial',
  },
  {
    name: 'GEO citation',
    does: 'Keeps your entity consistent, then tracks how often AI assistants cite you.',
    today: 'Partial',
  },
  {
    name: 'WhatsApp concierge',
    does: 'Answers from verified facts, qualifies the enquiry and books the call.',
    today: 'Live',
  },
  {
    name: 'Growth cockpit',
    does: 'Monday brief: pipeline velocity, customer-truth shifts and the next sprints.',
    today: 'Partial',
  },
];

const faqs = [
  {
    q: 'Is this a product launch?',
    a: 'No. 2027 is a consolidation year, not a launch. The work already queued is about making the existing platform consistent, measurable and connected rather than adding a headline feature.',
  },
  {
    q: 'What is entity consolidation?',
    a: 'It means describing your business as one entity, with one name, one address, one phone number and one canonical identifier across your website, Google Business Profile, social profiles and structured data. When those facts disagree, search engines and AI assistants have to guess which version is real.',
  },
  {
    q: 'Will AI visibility replace SEO?',
    a: 'No. AI visibility builds on the same foundations: crawlable pages, clear headings, fast loading, real structured data and a consistent identity. What changes is the measurement: being cited in an answer matters as much as ranking on a results page.',
  },
  {
    q: 'How do I know if my business is visible to AI assistants?',
    a: 'Start with the free AI visibility audit. It checks your structured data, llms.txt, Core Web Vitals, security headers and Google Business Profile presence, then shows the gaps in plain language.',
  },
  {
    q: 'What should a South African SME do first in 2027?',
    a: 'Fix the identity before the content: claim and verify your Google Business Profile, make your name, address and phone number identical everywhere, add LocalBusiness structured data, and only then invest in content and automation.',
  },
];

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  '@id': `${POST_URL}#article`,
  headline: POST_TITLE,
  description: POST_DESCRIPTION,
  image: [HERO_IMAGE, REPORT_CARD_IMAGE, DASHBOARD_IMAGE, CONTROL_ROOM_IMAGE],
  datePublished: PUBLISHED,
  dateModified: PUBLISHED,
  inLanguage: 'en-ZA',
  articleSection: '2027 Outlook',
  keywords: ['AI visibility', 'generative engine optimization', 'local SEO', 'business entity', 'marketing engineering', 'South Africa'],
  author: {
    '@type': 'Organization',
    name: 'Happy Hunter Digital',
    '@id': 'https://www.happyhunterdigital.com/#organization',
  },
  publisher: {
    '@type': 'Organization',
    '@id': 'https://www.happyhunterdigital.com/#organization',
  },
  mainEntityOfPage: POST_URL,
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.happyhunterdigital.com/' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.happyhunterdigital.com/blog' },
    { '@type': 'ListItem', position: 3, name: 'One Entity, Six Engines', item: POST_URL },
  ],
};

export const Article2027Outlook = () => {
  return (
    <div className="bg-ink min-h-screen pb-20 animate-fade-in pt-32">
      <PageMeta
        title="One Entity, Six Engines: 2027 Outlook | Happy Hunter Digital"
        description="What 2027 holds for AI visibility: one canonical business entity, measured AI citations, six engines in one Growth OS, and a smarter back office."
        path="/blog/one-entity-six-engines-2027"
        image={HERO_IMAGE}
        type="article"
        jsonLd={[articleSchema, faqSchema, breadcrumbSchema]}
      />

      <header className="relative pb-16 border-b border-line overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(250,204,21,0.08)_0%,transparent_50%)]"></div>
        </div>

        <div className="relative z-10 container mx-auto px-6 max-w-4xl text-center">
          <Link
            to="/blog"
            className="inline-flex text-ash hover:text-signal items-center gap-2 mb-10 uppercase text-[10px] font-black tracking-[0.2em] transition-colors"
          >
            <ArrowLeft size={16} /> Back to Blog
          </Link>

          <div className="flex justify-center mb-6">
            <div className="bg-signal/10 border border-signal/20 px-4 py-2 rounded-full inline-flex items-center gap-2">
              <OutlookMark size={18} className="text-signal" />
              <span className="text-[10px] font-black text-signal uppercase tracking-widest">2027 Outlook</span>
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-tighter text-paper leading-none text-balance">
            One Entity, <span className="text-signal">Six Engines</span>
          </h1>

          <p className="text-sm text-ash uppercase tracking-widest mb-8">
            By Happy Hunter Digital &middot; 23 Dec 2026 &middot; 9 min read
          </p>

          <img
            src={HERO_IMAGE}
            alt="Title card reading One Entity, Six Engines: where the Smart Marketing platform goes in 2027."
            className="w-full max-w-4xl mx-auto mb-8 rounded-2xl border border-line aspect-[1200/630] object-cover"
            width={1200}
            height={630}
          />

          <p className="text-lg md:text-xl text-ash font-light leading-relaxed max-w-3xl mx-auto">
            No single headline feature. A year of consolidation: one business identity, AI visibility you can
            actually measure, six engines running as one system, and a back office that closes its own loop.
          </p>
        </div>
      </header>

      <article className="container mx-auto px-6 max-w-3xl py-16 text-ash text-lg leading-relaxed space-y-8">
        <p className="text-xl font-light text-ash italic border-l-2 border-signal pl-4">
          In short: in 2027 Happy Hunter Digital is not adding more surface area. We are making the existing
          platform consistent, measurable and connected, so a South African small business can be found by
          people, recommended by AI assistants, and followed up without anyone chasing.
        </p>

        <div className="bg-graphite border border-line p-8 rounded-2xl my-10">
          <h2 className="text-signal font-bold uppercase text-xs tracking-widest mb-4 flex items-center gap-2">
            <CheckCircle2 size={16} /> Key takeaways
          </h2>
          <ul className="space-y-3 text-base text-ash list-disc pl-5">
            <li>One canonical business entity replaces the conflicting versions on our own site.</li>
            <li>AI visibility becomes a number we track weekly, not a one-off check.</li>
            <li>The six Growth OS engines get one spec each: inputs, frequency, approval, metric.</li>
            <li>The SmartCRM back office connects lead, project, hours, invoice and client portal.</li>
            <li>Consent, prerendering, secrets and dependency hygiene stay non-negotiable.</li>
          </ul>
        </div>

        <h2 className="text-3xl font-black text-paper uppercase tracking-tighter mt-12 mb-6">
          What does “one business, one identity” mean?
        </h2>
        <p>
          It means your business is described the same way everywhere: one name, one address, one phone number,
          one website, and one machine-readable identifier that ties them together. Search engines call this
          entity consistency. AI assistants experience it as confidence: when the facts agree, they can recommend
          you without hedging.
        </p>
        <p>
          Most small businesses fail this quietly. The website says one thing, the Google Business Profile another,
          Facebook a third. Each mismatch is a reason for an assistant to pick someone else. Our own site had three
          versions of the same business, which is exactly the problem we fix for clients, so we are fixing it
          first.
        </p>

        <div className="overflow-x-auto border border-line rounded-2xl bg-graphite my-10">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-line bg-white/[0.02] text-signal font-bold uppercase tracking-widest text-[10px]">
                <th className="p-4">Before</th>
                <th className="p-4">After</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              <tr>
                <td className="p-4 text-ash">Three entity definitions, two domain variants</td>
                <td className="p-4 text-paper font-bold">One canonical entity on the www domain</td>
              </tr>
              <tr>
                <td className="p-4 text-ash">A second “Pretoria Division” business</td>
                <td className="p-4 text-paper font-bold">One business; Pretoria becomes a service page</td>
              </tr>
              <tr>
                <td className="p-4 text-ash">Social profiles in different places</td>
                <td className="p-4 text-paper font-bold">Every profile linked through sameAs</td>
              </tr>
              <tr>
                <td className="p-4 text-ash">Hours and address only on Google</td>
                <td className="p-4 text-paper font-bold">The same facts in structured data</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          The practical detail for you: your structured data should match your Google Business Profile
          character for character, and every profile you own should be listed in <code className="text-signal">sameAs</code>.
          Google documents the required and recommended properties for{' '}
          <a
            href="https://developers.google.com/search/docs/appearance/structured-data/local-business"
            target="_blank"
            rel="noopener noreferrer"
            className="text-signal underline decoration-signal/40 hover:decoration-signal"
          >
            LocalBusiness structured data
          </a>
          , and the list is shorter than most people expect: address, name, then the recommended phone, URL, hours,
          geo and price range.
        </p>

        <h2 className="text-3xl font-black text-paper uppercase tracking-tighter mt-12 mb-6">
          How do you measure AI visibility?
        </h2>
        <p>
          You measure citation share: how often an assistant names you when someone asks the question your
          business should answer. One citation is trivia. A weekly number moving from 12% to 30% on the queries
          that drive revenue is a business signal.
        </p>

        <figure className="my-10">
          <img
            src={REPORT_CARD_IMAGE}
            alt="A report card with four blank rows and a yellow pen filling in the grades."
            width={1600}
            height={900}
            loading="lazy"
            className="w-full rounded-2xl border border-line"
          />
          <figcaption className="mt-3 text-xs text-ash uppercase tracking-widest">
            AI visibility is a grade you can measure. Right now, most businesses are unmarked.
          </figcaption>
        </figure>

        <p>
          Two terms are worth keeping straight. <strong className="text-paper">AEO</strong> (answer engine
          optimization) is about being the answer. <strong className="text-paper">GEO</strong> (generative engine
          optimization) is about being cited by generative tools. Both rest on the same base: crawlable pages,
          clear headings, real structured data, and an identity assistants can resolve.
        </p>
        <p>
          We already publish an <code className="text-signal">llms.txt</code> file and welcome AI crawlers in{' '}
          <code className="text-signal">robots.txt</code> while keeping client and admin areas private. The
          missing piece was memory: storing each week’s results so gaps become a to-do list instead of a feeling.
          That is the 2027 work.
        </p>

        <h2 className="text-3xl font-black text-paper uppercase tracking-tighter mt-12 mb-6">
          What are the six engines?
        </h2>
        <p>
          Six engines, one Growth OS: each engine has a job, and the cockpit decides what to do next. Here is the
          honest status, because a roadmap that claims everything is finished is just advertising.
        </p>

        <figure className="my-10">
          <img
            src={DASHBOARD_IMAGE}
            alt="A dashboard with six gauges, one per marketing engine, feeding a single view of the road ahead."
            width={1600}
            height={900}
            loading="lazy"
            className="w-full rounded-2xl border border-line"
          />
          <figcaption className="mt-3 text-xs text-ash uppercase tracking-widest">
            Six dials, one dashboard. The cockpit decides what runs next.
          </figcaption>
        </figure>

        <div className="overflow-x-auto border border-line rounded-2xl bg-graphite my-10">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-line bg-white/[0.02] text-signal font-bold uppercase tracking-widest text-[10px]">
                <th className="p-4">Engine</th>
                <th className="p-4">What it does</th>
                <th className="p-4">Today</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {engines.map((engine) => (
                <tr key={engine.name}>
                  <td className="p-4 text-paper font-bold whitespace-nowrap">{engine.name}</td>
                  <td className="p-4 text-ash">{engine.does}</td>
                  <td className="p-4">
                    <span
                      className={
                        engine.today === 'Live'
                          ? 'rounded-md bg-signal/15 px-2 py-1 text-[10px] font-black uppercase tracking-widest text-signal'
                          : 'rounded-md bg-white/5 px-2 py-1 text-[10px] font-black uppercase tracking-widest text-ash'
                      }
                    >
                      {engine.today}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p>
          The WhatsApp concierge is live: it answers from verified business facts, qualifies the enquiry and
          hands a warm lead to the team. The other five exist in pieces. 2027 is about giving each one the same
          contract: what it reads, how often it runs, what it filters, who approves, and which metric proves it
          worked. If you want the full discipline behind this, it is written up on the{' '}
          <Link
            to="/services/marketing-engineering"
            className="text-signal underline decoration-signal/40 hover:decoration-signal"
          >
            Marketing Engineering
          </Link>{' '}
          page.
        </p>

        <h2 className="text-3xl font-black text-paper uppercase tracking-tighter mt-12 mb-6">
          What is the back office growing into?
        </h2>
        <p>
          The SmartCRM modules we added this year (CRM, projects, time tracking, invoicing, HR, integrations,
          multi-tenant workspaces and a client portal) turned the platform from a website into a business. The
          next step is depth, not breadth: connecting the modules so a lead becomes a project, a project becomes
          hours, and hours become an invoice.
        </p>

        <figure className="my-10">
          <img
            src={CONTROL_ROOM_IMAGE}
            alt="A clean control room of connected modules replacing a desk scattered with notes."
            width={1600}
            height={900}
            loading="lazy"
            className="w-full rounded-2xl border border-line"
          />
          <figcaption className="mt-3 text-xs text-ash uppercase tracking-widest">
            The same work, finally wired together.
          </figcaption>
        </figure>

        <p>
          There is also a smaller detail with a bigger meaning: the workspace roadmap is currently a text box.
          Turning it into something you execute, with owners and dates, is part of the same year.
        </p>

        <h2 className="text-3xl font-black text-paper uppercase tracking-tighter mt-12 mb-6">
          Why does hygiene matter?
        </h2>
        <p>
          Because trust is a build property, not a slogan. A consent banner that actually blocks trackers until
          Accept, a CI check that fails if a vendor script slips in ungated, prerendered pages so crawlers see
          real HTML, secrets kept in the right place, dead code deleted, dependency bumps merged. None of that
          demos well. All of it is why a business owner can trust the platform with their pipeline.
        </p>
        <p>
          If you run a site of your own, the cheapest 2027 upgrade is the same one: make the boring checks automatic.
          Our{' '}
          <Link
            to="/services/seo-ai-search"
            className="text-signal underline decoration-signal/40 hover:decoration-signal"
          >
            SEO &amp; AI search
          </Link>{' '}
          and{' '}
          <Link
            to="/services/google-business-profile"
            className="text-signal underline decoration-signal/40 hover:decoration-signal"
          >
            Google Business Profile
          </Link>{' '}
          services are where this becomes concrete for a client.
        </p>

        <h2 className="text-3xl font-black text-paper uppercase tracking-tighter mt-12 mb-6">
          What to expect in 2027?
        </h2>
        <p>
          Direction, not dates. No single headline feature; a year of consolidation:
        </p>
        <ul className="space-y-3 list-disc pl-5">
          <li>One entity across the site, Google Business Profile and every social profile.</li>
          <li>Weekly AI citation tracking across ChatGPT, Claude, Perplexity and Gemini.</li>
          <li>Six engines with specs, approvals and metrics, driven by the cockpit.</li>
          <li>A back office where lead, project, hours, invoice and portal are one flow.</li>
          <li>Real releases with version numbers and notes, so “latest” means something.</li>
        </ul>
        <p>
          If you are in Pretoria or anywhere in Gauteng, the local version of that list is on the{' '}
          <Link to="/pretoria" className="text-signal underline decoration-signal/40 hover:decoration-signal">
            Pretoria page
          </Link>
          .
        </p>

        <h2 className="text-3xl font-black text-paper uppercase tracking-tighter mt-12 mb-6">
          Frequently asked questions
        </h2>
        <div className="space-y-6">
          {faqs.map((faq) => (
            <div key={faq.q} className="border-l-2 border-line pl-5">
              <h3 className="text-xl font-bold text-paper mb-2">{faq.q}</h3>
              <p className="text-base text-ash leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-3 border-t border-line pt-8 mt-12 text-ash">
          <Share2 size={16} />
          <span className="text-[10px] font-black uppercase tracking-widest">Share this outlook</span>
          <OutlookMark size={18} className="text-signal" />
        </div>
      </article>

      <div className="container mx-auto px-6 max-w-3xl border-t border-line pt-12 text-center">
        <h2 className="text-2xl font-black text-paper uppercase tracking-tighter mb-4">
          See where you stand first
        </h2>
        <p className="text-ash mb-8">
          Book a free AI visibility audit and get the gaps in plain language, before you spend on content.
        </p>
        <Link
          to="/audit"
          className="inline-block bg-signal text-ink px-10 py-4 rounded-xl font-black uppercase tracking-widest text-xs hover:bg-white transition-colors"
        >
          Run the free audit
        </Link>
      </div>
    </div>
  );
};
