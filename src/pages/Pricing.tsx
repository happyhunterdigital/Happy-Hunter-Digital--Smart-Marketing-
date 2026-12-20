// src/pages/Pricing.tsx
import { ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { categories } from './CoreServices/CoreServices';

export const Pricing = () => {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: 'Happy Hunter Digital services and pricing',
    provider: { '@type': 'ProfessionalService', name: 'Happy Hunter Digital' },
    itemListElement: categories.flatMap((category) =>
      category.services.map((service) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: service.title, description: service.desc },
        priceCurrency: 'ZAR',
        price: service.price,
        url: `https://www.happyhunterdigital.com/services/${category.slug}`,
      })),
    ),
  };

  return (
    <div className="min-h-screen bg-[#050505]">
      <PageMeta
        title="Services & Pricing | Happy Hunter Digital"
        description="Transparent starting prices for websites, SEO, Google Business Profile, WhatsApp marketing, chatbots and marketing engineering. Every price is listed with what is included."
        path="/pricing"
        jsonLd={jsonLd}
      />

      <div className="container mx-auto max-w-6xl px-6 pt-32 pb-24">
        <header className="max-w-3xl mb-16">
          <p className="text-amber-400 text-xs font-black uppercase tracking-[0.3em] mb-5">Pricing</p>
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none text-white mb-6">
            Clear prices, <span className="text-amber-500">no surprises</span>
          </h1>
          <p className="text-gray-400 text-lg leading-relaxed">
            These are our published starting prices. Each service page explains exactly what is included. If your
            project needs something custom, we quote it in writing before any work starts.
          </p>
        </header>

        <div className="space-y-16">
          {categories.map((category) => (
            <section key={category.slug} aria-labelledby={`${category.slug}-heading`}>
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/10 pb-4 mb-6">
                <h2 id={`${category.slug}-heading`} className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white">
                  {category.title}
                </h2>
                <Link
                  to={`/services/${category.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-amber-400 hover:text-white transition-colors"
                >
                  Full details <ArrowRight size={14} />
                </Link>
              </div>
              <ul className="grid md:grid-cols-2 gap-4">
                {category.services.map((service) => (
                  <li
                    key={service.id}
                    className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:border-amber-500/30 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-bold text-white leading-snug">{service.title}</h3>
                        {service.isPopular && (
                          <span className="inline-flex items-center gap-1 mt-2 text-[10px] font-black uppercase tracking-widest text-amber-400">
                            <Check size={11} /> Most popular
                          </span>
                        )}
                      </div>
                      <p className="text-amber-400 font-bold text-sm whitespace-nowrap text-right">{service.price}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <div className="mt-20 rounded-3xl border border-amber-500/20 bg-amber-500/5 p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white mb-3">Not sure what you need?</h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            Run the free online business health check and we will tell you what is actually broken before you spend
            anything.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/audit"
              className="inline-flex items-center gap-2 bg-amber-500 text-black font-black uppercase tracking-widest text-xs rounded-xl px-6 py-4 hover:bg-amber-400 transition-colors"
            >
              Free health check <ArrowRight size={14} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 border border-white/20 text-white font-black uppercase tracking-widest text-xs rounded-xl px-6 py-4 hover:border-amber-400 hover:text-amber-400 transition-colors"
            >
              Ask a question
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
