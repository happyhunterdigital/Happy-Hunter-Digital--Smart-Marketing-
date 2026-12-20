import React from 'react';
import { Linkedin, Mail, Target, CheckCircle2 } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';

const ICP_ITEMS = [
  "South African businesses with R1M-R50M annual revenue",
  "Service-based businesses (legal, medical, financial, trades)",
  "Businesses with physical locations needing local customers",
  "Companies frustrated with agencies that look busy but don't deliver results",
  "Businesses ready to invest in a digital presence that actually works",
];

export const Founders = () => (
  <div className="container mx-auto px-6 py-16 min-h-[85vh] animate-fade-in">
    <PageMeta
      title="About Thabo Motsumi | Happy Hunter Digital"
      description="Meet Thabo Leslie Motsumi, founder of Happy Hunter Digital. A digital marketing strategist helping South African businesses get found by Google, AI, and new customers."
      path="/about"
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "Person",
        "name": "Thabo Leslie Motsumi",
        "jobTitle": "Growth Strategist",
        "worksFor": { "@type": "Organization", "name": "Happy Hunter Digital" },
        "url": "https://www.happyhunterdigital.com/about",
        "sameAs": [
          "https://www.linkedin.com/in/thabomotsumi",
          "https://x.com/HappyHunter35"
        ]
      }}
    />
    <div className="max-w-6xl mx-auto">
      <div className="grid md:grid-cols-12 gap-12 items-start">
        <div className="md:col-span-7 space-y-8">
          <div>
            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight text-paper mb-2 leading-[0.95]">
              Thabo Leslie <br /><span className="border-b-4 border-signal">Motsumi</span>
            </h1>
            <p className="text-ash uppercase tracking-widest font-bold text-xs mt-5">Founder, Happy Hunter Digital · Pretoria</p>
          </div>

          <div className="space-y-6 text-ash leading-relaxed text-base md:text-lg border-l-2 border-line pl-6">
            <p>
              Thabo started <span className="font-bold text-paper">happyhunterdigital</span> to help South African small businesses get found online without the jargon. He begins every project by looking: at the website, the Google listing, and what AI tools say about the business. Then he fixes what's costing customers.
            </p>
            <p>
              In 2026, the rules changed. ChatGPT, Gemini, and Google AI Overviews don't care about your Instagram posts. They care about whether your business information is correct, consistent, and easy for them to find and understand. That's what we focus on now.
            </p>
            <p>
              We help your business show up everywhere your customers are looking — Google search, Google Maps, AI chatbots, and WhatsApp. When someone in Johannesburg or Pretoria asks "who's the best plumber near me," or asks ChatGPT for a recommendation, we make sure your business is the answer.
            </p>
            <p>
              Unlike other agencies, we don't just publish content and hope for the best. We fix the foundation: your website, your Google listing, your reviews, and your customer communication — all working together so nothing gets lost in the gaps.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-4">
            <a href="https://www.linkedin.com/in/thabomotsumi" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-graphite border border-line rounded-lg hover:text-signal hover:border-line-strong transition-colors font-bold text-sm uppercase tracking-wider text-paper">
              <Linkedin size={18} /> LinkedIn
            </a>
            <a href="mailto:motsumitl@happyhunterdigital.com" className="flex items-center gap-2 px-6 py-3 bg-graphite border border-line rounded-lg hover:text-signal hover:border-line-strong transition-colors font-bold text-sm uppercase tracking-wider text-paper">
              <Mail size={18} /> Email
            </a>
            <a href="https://wa.me/27601016673?text=Hi%20Thabo%2C%20I%27d%20like%20to%20talk%20about%20my%20business." target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-[#25D366]/10 border border-[#25D366]/40 text-[#25D366] rounded-xl hover:bg-[#25D366] hover:text-black transition-all font-bold text-sm uppercase tracking-wider">
              Chat to Thabo on WhatsApp
            </a>
          </div>
        </div>

        <div className="md:col-span-5">
          <div className="aspect-[3/4] bg-graphite border border-line rounded-xl overflow-hidden relative">
            <img
              src="https://res.cloudinary.com/dka0498ns/image/upload/f_auto,q_auto,c_limit,w_800/v1766069617/Thabo_Leslie_Motsumi._AI_Google_my_Business_profile_optimization_Search_Everywhere_Optimation_SEO_Automation_and_Smart_digital_marketing._vncyse.png"
              alt="Thabo Leslie Motsumi, founder of Happy Hunter Digital"
              width={800}
              height={1067}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 border-t border-line bg-ink p-5">
              <p className="font-black uppercase tracking-wider text-signal text-lg leading-none">Thabo Leslie Motsumi</p>
              <p className="text-[9px] text-ash font-bold uppercase tracking-[0.2em] mt-2">Founder</p>
            </div>
          </div>
        </div>
      </div>

      {/* ICP Section */}
      <div className="mt-20 max-w-4xl">
        <div className="bg-graphite border border-line rounded-xl p-8 md:p-12">
          <div className="flex items-center gap-4 mb-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-signal/10">
              <Target className="text-signal" size={22} />
            </div>
            <div>
              <h2 className="text-xl font-black text-paper uppercase tracking-tight">Who We Help</h2>
              <p className="text-ash text-xs uppercase tracking-widest font-bold">The businesses that benefit most from our work</p>
            </div>
          </div>
          <ul className="space-y-3">
            {ICP_ITEMS.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-ash text-sm md:text-base">
                <CheckCircle2 size={16} className="text-signal shrink-0 mt-0.5" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </div>
);
