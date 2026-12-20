import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, X as XIcon } from 'lucide-react';

const COMPARISONS: { aspect: string; traditional: string; aiReady: string; metric?: string }[] = [
  { aspect: "Content Format", traditional: "Blog posts for humans", aiReady: "Structured pages + clear answers" },
  { aspect: "Search Visibility", traditional: "Rank on Google page 1", aiReady: "Mentioned by ChatGPT & Gemini" },
  { aspect: "Technical Setup", traditional: "Basic HTML website", aiReady: "Structured data code for AI" },
  { aspect: "Lead Capture", traditional: "Contact form (hours wait)", aiReady: "24/7 chatbot + WhatsApp replies" },
  { aspect: "Local Search", traditional: "Just a Google listing", aiReady: "Correct info everywhere online" },
  { aspect: "Conversion Rate", traditional: "Low, slow follow-up", aiReady: "Higher when replies are instant" },
  { aspect: "Time to First Lead", traditional: "Months of SEO ramp", aiReady: "Weeks once the basics are fixed" },
  { aspect: "Competitive Edge", traditional: "Same template as everyone", aiReady: "Complete, consistent presence" },
];

export const SeoVsAiComparison: React.FC = () => {
  return (
    <section className="bg-ink py-20 md:py-28">
      <div className="container mx-auto max-w-6xl px-6">
        <div className="max-w-2xl mb-12 md:mb-16">
          <span className="inline-flex items-center rounded-md bg-signal/10 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-signal">
            What Changed in 2026
          </span>
          <h2 className="mt-5 text-3xl md:text-5xl font-black uppercase tracking-tight text-paper">
            Old SEO vs <span className="text-signal">AI-First Marketing</span>
          </h2>
          <p className="mt-4 text-base md:text-lg leading-relaxed text-ash">
            What worked in 2024 won't get you found in 2026. AI tools like ChatGPT and Google's AI
            Overviews now answer customer questions directly. Here's the difference.
          </p>
        </div>

        <div className="max-w-4xl">
          <div className="rounded-xl border border-line bg-graphite overflow-hidden">
            <div className="grid grid-cols-3 border-b border-line">
              <div className="p-4 text-[10px] font-black uppercase tracking-widest text-ash">What Changed</div>
              <div className="p-4 text-[10px] font-black uppercase tracking-widest text-center bg-red-500/[0.08] text-red-400">Old Approach</div>
              <div className="p-4 text-[10px] font-black uppercase tracking-widest text-signal text-center bg-signal/[0.06]">AI-First Approach</div>
            </div>
            {COMPARISONS.map((row, i) => (
              <div key={i} className="grid grid-cols-3 border-b border-line last:border-b-0 transition-colors hover:bg-white/[0.02]">
                <div className="p-4 text-sm font-bold text-paper flex items-center">{row.aspect}</div>
                <div className="p-4 text-sm text-ash flex items-center gap-2 bg-red-500/[0.08]">
                  <XIcon size={14} className="text-red-500 shrink-0" />
                  <span>{row.traditional}</span>
                </div>
                <div className="p-4 text-sm text-ash flex items-center gap-2 bg-signal/[0.06]">
                  <Check size={14} className="text-signal shrink-0" />
                  <span>
                    {row.metric && <strong className="text-signal font-bold">{row.metric} </strong>}
                    {row.aiReady}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <p className="text-ash text-xs text-center mt-6">
            Client results vary by business, market and how much work is done. Ask us for the evidence behind any number we quote.
          </p>

          <div className="mt-12">
            <Link
              to="/audit"
              className="inline-flex items-center gap-2 rounded-lg bg-signal px-7 py-4 text-sm font-black uppercase tracking-widest text-ink transition-colors hover:bg-signal-hover"
            >
              Find Out Where You Stand <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
