import React from 'react';
import { ArrowUpRight, CheckCircle2, TrendingUp, Users, Globe, BarChart3, Trash2 } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Link } from 'react-router-dom';

type CaseStudy = {
  client: string;
  logo?: string;
  website: string;
  industry: string;
  challenge: string;
  solution: string;
  results: { metric: string; value: string; icon: React.ReactNode }[];
  testimonial?: string;
  testimonialAuthor?: string;
  caseStudy?: string;
};

const CASE_STUDIES: CaseStudy[] = [
  {
    client: "Skubalisto",
    logo: "https://res.cloudinary.com/dka0498ns/image/upload/f_auto,q_auto,c_limit,w_1600/v1770623694/IMG-20260209-WA0025_zgpgf7.jpg",
    website: "https://skubalisto.com",
    industry: "Art & Muralism",
    challenge: "Famous on the streets but invisible online. No structured data meant AI tools like ChatGPT couldn't find or recommend them.",
    solution: "We added special data tags to the website and optimized the Google Business Profile so AI tools can find and recommend Skubalisto when people search for local artists.",
    results: [
      { metric: "AI Mentions", value: "47+", icon: <Globe size={16} /> },
      { metric: "Google Verified", value: "Yes", icon: <CheckCircle2 size={16} /> },
      { metric: "Website Traffic", value: "+320%", icon: <TrendingUp size={16} /> },
    ],
    testimonial: "I was famous on the streets but invisible online. Thabo made the internet know who I am.",
    testimonialAuthor: "Skumbuzo 'Skubalisto' Salman, Founder"
  },
  {
    client: "IntegratedWellth Solutions",
    logo: "https://res.cloudinary.com/dka0498ns/image/upload/f_auto,q_auto,c_limit,w_1600/v1765747667/Integrated_Wellth_Solutions_Logo_bodmyc1_iiervl.png",
    website: "https://www.integratedwellth.co.za",
    industry: "Financial Intelligence",
    challenge: "High traffic but zero sales. Visitors couldn't understand what the company actually does.",
    solution: "We clarified their messaging and deployed an AI chatbot that qualifies leads automatically, plus added structured data to their website.",
    results: [
      { metric: "Qualified Leads", value: "+300%", icon: <Users size={16} /> },
      { metric: "Sales Conversion", value: "+180%", icon: <BarChart3 size={16} /> },

    ],
    testimonial: "The AI chatbot acts as a 24/7 receptionist. I only speak to pre-qualified leads now.",
    testimonialAuthor: "CEO, IntegratedWellth"
  },
  {
    client: "Khongoloti Academy",
    logo: "https://res.cloudinary.com/dka0498ns/image/upload/f_auto,q_auto,c_limit,w_1600/v1762927791/logo_Khongoloti_1_e4k887.png",
    website: "https://khongoloti.co.za",
    industry: "B2B Education",
    challenge: "Confusing messaging caused potential students to drop off. Google Business Profile was under-optimized.",
    solution: "We restructured their online presence with clear content, FAQ sections, WhatsApp automation for lead capture, and Google Business Profile optimization.",
    results: [
      { metric: "Student Enquiries", value: "+215%", icon: <Users size={16} /> },
      { metric: "Google Views", value: "+400%", icon: <Globe size={16} /> },
      { metric: "Enrollment Rate", value: "+85%", icon: <TrendingUp size={16} /> },
    ],
    testimonial: "Our enquiries went through the roof. Students find us before they even know they need us.",
    testimonialAuthor: "Director, Rose Mageza"
  },
  {
    client: "Ludo League South Africa",
    logo: "https://res.cloudinary.com/dkyg07qvv/image/upload/f_auto,q_auto,c_limit,w_1600/v1776949471/The_Ludo_League_Logo_p2pzvn.jpg",
    website: "https://ludoleague.co.za",
    industry: "Gaming & Entertainment",
    challenge: "No digital presence at all. Needed a complete online system built from scratch.",
    solution: "Built everything from the ground up: custom websites, social media, content, WhatsApp automation, and full online presence.",
    results: [
      { metric: "Systems Built", value: "Complete", icon: <Globe size={16} /> },
      { metric: "WhatsApp Bot", value: "Live", icon: <Users size={16} /> },
      { metric: "Custom Website", value: "Hand-built", icon: <TrendingUp size={16} /> },
    ],
    testimonial: "Everything was built from nothing. Social, web, automation, chatbots — the full digital engine.",
    testimonialAuthor: "Joe Setladi, Founder"
  },
  {
    client: "Profuse Beauty Cosmetics",
    website: "https://profusebeauty.co.za",
    industry: "Luxury Beauty",
    challenge: "The online store looked fine from the outside, but it was quietly compromised: hidden code on every page, 4,507 fake spam posts and three unauthorised administrator accounts. On top of that there was no cookie consent, no legal pages, and the customer account page didn't work.",
    solution: "We backed everything up, removed the hidden code at its source, deleted the spam and rogue accounts, added a proper Accept/Decline cookie choice, published six legal pages, repaired the account and checkout journey, cleaned the 60-product catalogue and rebuilt the search foundation. Every fix was then checked against the live site.",
    results: [
      { metric: "Spam Posts Removed", value: "4,507", icon: <Trash2 size={16} /> },
      { metric: "Sitemap URLs", value: "4,881 → 107", icon: <Globe size={16} /> },
      { metric: "Checks Passing", value: "45", icon: <CheckCircle2 size={16} /> },
    ],
    caseStudy: "/blog/profuse-beauty-case-study"
  }
];

const jsonLdCases = CASE_STUDIES.map(c => ({
  "@context": "https://schema.org",
  "@type": "CaseStudy",
  "name": `${c.client} Case Study - Happy Hunter Digital`,
  "description": `${c.client} (${c.industry}) case study: ${c.solution}`,
  "about": { "@type": "Organization", "name": c.client },
  "provider": { "@type": "Organization", "name": "Happy Hunter Digital" },
  "result": c.results.map(r => `${r.metric}: ${r.value}`).join(', ')
}));

export const Work = () => (
  <div className="min-h-screen bg-[#050505]">
    <PageMeta
      title="Our Work & Client Results | Happy Hunter Digital"
      description="Real results for real South African businesses. See how we helped Skubalisto, IntegratedWellth, Khongoloti Academy, and more get found online and grow revenue."
      path="/work"
      jsonLd={jsonLdCases}
    />

    <div className="container mx-auto px-6 pt-32 pb-20">
      <div className="max-w-4xl mx-auto mb-20 text-center">
        <span className="inline-block px-4 py-1.5 rounded-full bg-amber-500/10 text-amber-400 text-xs font-bold uppercase tracking-[0.2em] mb-6">
          Portfolio
        </span>
        <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6 text-white leading-none">
          Verified <span className="text-amber-500 italic">Results</span>
        </h1>
          <p className="text-gray-400 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
          Every project follows the same process: find what's broken, fix it, and prove it works with real results.
          </p>
      </div>

      <div className="grid gap-16 max-w-6xl mx-auto">
        {CASE_STUDIES.map((study, i) => (
          <article
            key={i}
            className="bg-white/[0.02] border border-white/5 rounded-3xl overflow-hidden hover:border-amber-500/20 transition-all duration-500 group"
            itemScope
            itemType="https://schema.org/CaseStudy"
          >
            <div className="flex flex-col lg:flex-row">
              <div className="lg:w-2/5 p-8 lg:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/5">
                <div>
                  <div className="flex items-center gap-4 mb-6">
                    {study.logo ? (
                      <img
                        src={study.logo}
                        alt={`${study.client} logo`}
                        className="h-14 w-auto object-contain rounded-xl bg-white/5 p-2"
                        loading="lazy"
                      />
                    ) : (
                      <div
                        className="h-14 w-14 shrink-0 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 font-black text-lg"
                        aria-hidden="true"
                      >
                        {study.client.split(/\s+/).map((word) => word[0]).join('').slice(0, 2).toUpperCase()}
                      </div>
                    )}
                    <div>
                      <h2 className="text-2xl font-black text-white" itemProp="name">{study.client}</h2>
                      <p className="text-amber-500 font-bold uppercase tracking-widest text-[10px] mt-1">{study.industry}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <p className="text-red-400 font-black uppercase text-[10px] tracking-widest mb-1">Challenge</p>
                      <p className="text-gray-400 text-sm leading-relaxed" itemProp="description">{study.challenge}</p>
                    </div>
                    <div>
                      <p className="text-amber-400 font-black uppercase text-[10px] tracking-widest mb-1">Solution</p>
                      <p className="text-gray-300 text-sm leading-relaxed">{study.solution}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <a
                    href={study.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-gray-500 hover:text-amber-400 transition-colors"
                  >
                    Visit Live Site <ArrowUpRight size={14} />
                  </a>
                  {study.caseStudy && (
                    <Link
                      to={study.caseStudy}
                      className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-amber-400 hover:text-white transition-colors"
                    >
                      Read the Case Study <ArrowUpRight size={14} />
                    </Link>
                  )}
                </div>
              </div>

              <div className="lg:w-3/5 p-8 lg:p-10">
                <div className="grid grid-cols-3 gap-4 mb-8">
                  {study.results.map((r, idx) => (
                    <div key={idx} className="text-center p-4 bg-white/[0.02] rounded-2xl border border-white/5">
                      <div className="flex justify-center mb-2 text-amber-500/60">{r.icon}</div>
                      <p className="text-2xl font-black text-white" itemProp="result">{r.value}</p>
                      <p className="text-[10px] text-gray-500 uppercase tracking-wider mt-1">{r.metric}</p>
                    </div>
                  ))}
                </div>

                {study.testimonial && (
                  <blockquote className="p-6 bg-amber-500/5 border border-amber-500/10 rounded-2xl">
                    <p className="text-white font-medium italic text-lg leading-relaxed mb-3">
                      "{study.testimonial}"
                    </p>
                    <cite className="text-amber-500 text-xs font-bold uppercase tracking-widest not-italic">
                      — {study.testimonialAuthor}
                    </cite>
                  </blockquote>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-24 p-12 bg-white/[0.02] border border-amber-500/20 rounded-3xl text-center max-w-4xl mx-auto">
        <h2 className="text-3xl font-black text-white uppercase tracking-tighter mb-4">
          Your Business <span className="text-amber-500">Next?</span>
        </h2>
        <p className="text-gray-400 mb-8 max-w-xl mx-auto">
          Get a free AI Visibility Audit. We'll show you exactly what's stopping ChatGPT, Gemini, and Google AI from recommending your business.
        </p>
        <Link
          to="/audit"
          className="inline-flex items-center gap-2 px-8 py-4 bg-amber-500 text-black font-black uppercase tracking-widest text-sm rounded-xl hover:bg-amber-400 transition-all hover:scale-[1.02]"
        >
          Start Free Audit
        </Link>
      </div>
    </div>
  </div>
);
