// src/components/ProcessSection.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const STEPS = [
  {
    number: '01',
    title: 'Free Online Business Health Check',
    description:
      'We scan where your business appears online - your website, Google, Facebook, and directories - and find where your information is wrong, missing or inconsistent. Free, no strings attached.',
  },
  {
    number: '02',
    title: 'Fix Your Foundation',
    description:
      'We make your business name, address, phone number and services identical everywhere, then add structured code so Google and AI assistants know exactly what you do.',
  },
  {
    number: '03',
    title: 'Create AI-Friendly Content',
    description:
      'We write articles, service pages and FAQs that AI tools like ChatGPT, Gemini and Perplexity can easily find and quote - so you get recommended, not just ranked.',
  },
  {
    number: '04',
    title: 'Automate Your Sales',
    description:
      'We set up smart chatbots and WhatsApp automation that answer questions, qualify leads and book appointments 24/7 - even when you are not at your desk.',
  },
];

export const ProcessSection: React.FC = () => {
  return (
    <section className="bg-signal py-20 md:py-28">
      <div className="container mx-auto max-w-6xl px-6">
        <div className="max-w-2xl mb-12 md:mb-16">
          <span className="inline-block text-[10px] font-black uppercase tracking-[0.25em] text-ink/70">
            How It Works
          </span>
          <h2 className="mt-3 text-3xl md:text-5xl font-black uppercase tracking-tight text-ink">
            Our 4-Step Process
          </h2>
          <p className="mt-4 text-base md:text-lg leading-relaxed text-ink/80">
            A proven, simple system to transform your business from invisible to unmissable online.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="flex flex-col rounded-xl bg-ink p-6 md:p-7 border border-ink"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-signal font-mono text-xs font-black text-ink">
                {step.number}
              </span>
              <h3 className="mt-5 text-lg font-black uppercase tracking-tight text-paper leading-snug">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ash">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <Link
            to="/audit"
            className="inline-flex items-center gap-2 rounded-lg bg-ink px-7 py-4 text-sm font-black uppercase tracking-widest text-signal transition-colors hover:bg-graphite"
          >
            Start Free Online Business Health Check
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
};
