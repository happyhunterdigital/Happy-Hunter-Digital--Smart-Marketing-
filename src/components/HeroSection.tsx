// src/components/HeroSection.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const THABO_PORTRAIT =
  'https://res.cloudinary.com/dka0498ns/image/upload/v1766069617/Thabo_Leslie_Motsumi._AI_Google_my_Business_profile_optimization_Search_Everywhere_Optimation_SEO_Automation_and_Smart_digital_marketing._vncyse.png';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative bg-ink border-b border-line overflow-hidden">
      <div className="container mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="inline-flex items-center gap-3 rounded-full border border-line bg-graphite py-1.5 pl-1.5 pr-4">
          <img
            src={THABO_PORTRAIT}
            alt="Thabo Leslie Motsumi"
            width={24}
            height={24}
            className="h-6 w-6 rounded-full object-cover"
          />
          <span className="flex items-center gap-2 text-xs font-medium text-ash">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            Thabo typically replies in 8 min
          </span>
        </div>

        <h1 className="mt-8 max-w-4xl text-4xl md:text-6xl lg:text-7xl font-black uppercase leading-[0.95] tracking-tight text-paper">
          Can Customers Find Your Business on{' '}
          <span className="border-b-4 border-signal">Google, ChatGPT, and WhatsApp?</span>
        </h1>

        <p className="mt-8 max-w-2xl text-base md:text-lg leading-relaxed text-ash">
          We are an AI-first web development and marketing engineering team. We help South African
          businesses show up everywhere their customers are searching — Google search, AI chatbots
          like ChatGPT and Gemini, Google Maps, and WhatsApp. Based in Pretoria, serving SMEs across
          Johannesburg and South Africa.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <Link
            to="/audit"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-signal px-7 py-4 text-sm font-black uppercase tracking-widest text-ink transition-colors hover:bg-signal-hover"
          >
            Get Your Free Online Health Check
            <ArrowRight size={18} />
          </Link>
          <Link
            to="/blog/profuse-beauty-case-study"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-graphite px-7 py-4 text-sm font-bold uppercase tracking-widest text-paper transition-colors hover:border-line-strong"
          >
            Read the Case Study
          </Link>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs font-medium uppercase tracking-widest text-ash">
          <span>POPIA &amp; GDPR Compliant</span>
          <span className="h-3 w-px bg-line" aria-hidden="true" />
          <span>Built for SA SMEs</span>
          <span className="h-3 w-px bg-line" aria-hidden="true" />
          <span>Pretoria, South Africa</span>
        </div>
      </div>
    </section>
  );
};
