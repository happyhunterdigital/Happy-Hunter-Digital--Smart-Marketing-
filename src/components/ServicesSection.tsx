// src/components/ServicesSection.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const PILLARS = [
  {
    number: '01',
    title: 'AI-Ready Websites',
    tag: 'Fast & Mobile-First',
    description:
      'Fast, mobile-first websites engineered to rank on Google and be recommended by AI tools like ChatGPT and Gemini.',
    href: '/services/web-development',
  },
  {
    number: '02',
    title: 'Google & AI Search Visibility',
    tag: 'Local Dominance',
    description:
      'Consistent business information everywhere, plus structured data that tells Google and AI assistants exactly what you do.',
    href: '/services/marketing-engineering',
  },
  {
    number: '03',
    title: 'WhatsApp & AI Chatbot Automation',
    tag: '24/7 Lead Capture',
    description:
      'AI chatbots and WhatsApp automation that answer questions, qualify leads and book appointments while you sleep.',
    href: '/services',
  },
  {
    number: '04',
    title: 'Content & Growth Engineering',
    tag: 'Authority & Trust',
    description:
      'Articles, service pages and FAQs written so AI tools can find and quote you - the content that compounds into authority.',
    href: '/smart-news',
  },
];

export const ServicesSection: React.FC = () => {
  return (
    <section className="relative bg-ink py-20 md:py-28 border-b border-line">
      <div className="container mx-auto max-w-6xl px-6">
        <div className="max-w-2xl mb-12 md:mb-16">
          <span className="inline-flex items-center rounded-md bg-signal/10 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-signal">
            Web Development &amp; Marketing Engineering
          </span>
          <h2 className="mt-5 text-3xl md:text-5xl font-black uppercase tracking-tight text-paper">
            The 3 Levers That Bring Customers
          </h2>
          <p className="mt-4 text-base md:text-lg leading-relaxed text-ash">
            Web development and marketing engineering, from fixing your business info to
            automating your sales - the essential foundation for getting found by Google, AI, and
            your next customer.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
          {PILLARS.map((pillar) => (
            <Link
              key={pillar.number}
              to={pillar.href}
              className="group flex flex-col rounded-xl border border-line bg-graphite p-6 md:p-8 transition-colors hover:border-line-strong"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs font-bold tracking-widest text-signal">
                  {pillar.number}
                </span>
                <span className="rounded-md bg-signal/10 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.15em] text-signal">
                  {pillar.tag}
                </span>
              </div>
              <h3 className="mt-6 text-xl md:text-2xl font-black uppercase tracking-tight text-paper">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm md:text-base leading-relaxed text-ash">
                {pillar.description}
              </p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-paper transition-colors group-hover:text-signal">
                Learn more
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
