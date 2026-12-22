// src/pages/Blog.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ArrowRight, BrainCircuit, Globe, Target, Database, Search, ShieldCheck, Zap } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { OutlookMark } from '../components/OutlookMark';

export const blogPosts = [
  {
    id: "one-entity-six-engines-2027",
    category: "2027 Outlook",
    title: "One Entity, Six Engines: Where the Smart Marketing Platform Goes in 2027",
    excerpt: "No single headline feature. A year of consolidation: one business identity, AI visibility you can measure, six engines running as one system, and a back office that closes its own loop.",
    query: "What will change for AI marketing and small business visibility in 2027?",
    date: "Dec 2026",
    readTime: "9 min read",
    icon: <OutlookMark size={24} className="text-yellow-500" />
  },
  {
    id: "profuse-beauty-case-study",
    category: "Case Study",
    title: "A Store That Was Working Against Its Owners: The Profuse Beauty Story",
    excerpt: "Hidden code on every page, 4,507 spam posts and a customer account page that didn't work. What we found on Profuse Beauty's online store, what we repaired, and how it stands now.",
    query: "My website looks fine but something feels wrong. How do I know if it is broken or has been broken into?",
    date: "Dec 2026",
    readTime: "10 min read",
    icon: <ShieldCheck size={24} className="text-yellow-500" />
  },
  {
    id: "web-development-engineering",
    category: "Web Development & Engineering",
    title: "Web Development & Engineering: Your Owned, AI-Ready Growth Asset",
    excerpt: "Rented ads keep getting more expensive while AI citations often come from outside the top 10 results. How engineered sites with structured data get cited by ChatGPT and convert better.",
    query: "Why does my business website not bring customers from Google or ChatGPT?",
    date: "Sep 2026",
    readTime: "12 min read",
    icon: <Database size={24} className="text-yellow-500" />
  },
  {
    id: "playbook",
    category: "2026 Playbook",
    title: "The 2026 Digital Marketing Playbook",
    excerpt: "Your Competitors Are Already Using These Strategies. Are You? The complete playbook for AI-powered personalization, conversational commerce, and the trust-driven future.",
    query: "What are the essential digital marketing strategies for 2026?",
    date: "April 2026",
    readTime: "15 min read",
    icon: <BookOpen size={24} className="text-yellow-500" />,
    isPlaybook: true
  },
  {
    id: "local-search-2026", // NEW CASE STUDY
    category: "Local Search",
    title: "The Evolution of Local Search in 2026: Entity Alignment & Authentic Video",
    excerpt: "Local search is governed by dynamic Entity Authority, not static keywords. Google now prioritizes high-velocity social signals and raw, owner-shot video over traditional citations.",
    query: "How does Google's local Map Pack work in 2026?",
    date: "May 2026",
    readTime: "8 min read",
    icon: <Target size={24} className="text-yellow-500" />
  },
  {
    id: "beyond-the-blue-link",
    category: "Getting Found Online",
    title: "Beyond the Blue Link: Why Ranking on Page One is Obsolete in 2026",
    excerpt: "Static websites are liabilities. We reframe your website as an 'AI-ready digital asset' and discuss the necessity of RAG-ready formatting for LLM ingestion to prevent invisibility.",
    query: "How do I build a website that works with AI search engines like ChatGPT?",
    date: "Mar 2026",
    readTime: "5 min read",
    icon: <Database size={24} className="text-yellow-500" />
  },
  {
    id: "entity-architect",
    category: "Trust Synchronization",
    title: "Your Google Business Profile is NOT Enough: The Critical Step to Becoming an AI-Verified Entity",
    excerpt: "Many small businesses stay invisible to AI search without a verified Google Business Profile. Here are the practical steps to claim, verify and strengthen yours.",
    query: "I'm a local business in Pretoria. How do I make sure people can find me online?",
    date: "Mar 2026",
    readTime: "4 min read",
    icon: <ShieldCheck size={24} className="text-yellow-500" />
  },
  {
    id: "ai-megaphone",
    category: "AI Visibility (AEO)",
    title: "Confused AI = Invisible Business: Dominating Zero-Click Search Strategies for 2026",
    excerpt: "Traditional search rewarded keywords. AI answers reward clear, structured content. Here is how to write so ChatGPT, Gemini and Perplexity recommend you in their answers.",
    query: "Why isn't my business showing up in Google's AI Overviews?",
    date: "Feb 2026",
    readTime: "6 min read",
    icon: <Search size={24} className="text-yellow-500" />
  },
  {
    id: "revenue-brain",
    category: "AI Automation",
    title: "The Revenue Brain: Automating Lead Qualification with Agentic AI for South African SMEs",
    excerpt: "Intelligent AI Receptionists that qualify leads 24/7. See how a Sandton financial advisor converted after-hours inquiries into booked consultations, increasing qualified leads by 25%.",
    query: "Can AI automate my sales process and book appointments for me?",
    date: "Feb 2026",
    readTime: "5 min read",
    icon: <Zap size={24} className="text-yellow-500" />
  },
  {
    id: "synthesis",
    category: "GTM Strategy",
    title: "Synthesis: A Comprehensive 2026 Go-to-Market Strategy",
    excerpt: "How the Trust Anchor, AI Megaphone, and Revenue Brain converge into a self-reinforcing revenue loop.",
    query: "What is the best digital marketing strategy for 2026?",
    date: "Jan 2026",
    readTime: "7 min read",
    icon: <Globe size={24} className="text-yellow-500" />
  }
];

const POST_IMAGES: Record<string, string> = {
  'one-entity-six-engines-2027': 'https://res.cloudinary.com/dkyg07qvv/image/upload/v1797979106/happyhunterdigital-one-entity-six-engines-og-1200x630.jpg_rhhnya.png',
  'profuse-beauty-case-study': 'https://res.cloudinary.com/dkyg07qvv/image/upload/v1797615047/blogprofuse-beauty-case-studySalon_owner_looking_at_smartphone_elqvad.jpg',
  'web-development-engineering': 'https://res.cloudinary.com/dkyg07qvv/image/upload/v1797615211/blogweb-development-engineering_Business_owner_reviewing_website__293bde0f_opvgqe.jpg',
  'playbook': 'https://res.cloudinary.com/dkyg07qvv/image/upload/v1797615310/smart-newsplaybook_v3ckj7.jpg',
  'local-search-2026': 'https://res.cloudinary.com/dkyg07qvv/image/upload/v1797615411/bloglocal-search-2026_c5oyn6.jpg',
  'beyond-the-blue-link': 'https://res.cloudinary.com/dkyg07qvv/image/upload/v1797615531/blogbeyond-the-blue-link_npjgpw.jpg',
  'entity-architect': 'https://res.cloudinary.com/dkyg07qvv/image/upload/v1797615632/blogentity-architect_wepxjt.jpg',
  'ai-megaphone': 'https://res.cloudinary.com/dkyg07qvv/image/upload/v1797615779/blogai-megaphone_fsex97.jpg',
  'revenue-brain': 'https://res.cloudinary.com/dkyg07qvv/image/upload/v1797615952/blogrevenue-brain_stnhbq.jpg',
  'synthesis': 'https://res.cloudinary.com/dkyg07qvv/image/upload/v1797616120/blogsynthesis_xrymto.jpg',
};

export const Blog = () => {
  return (
    <div className="container mx-auto px-6 py-12 animate-fade-in min-h-screen">
      <PageMeta
        title="Blog | Practical Guides for South African Businesses | Happy Hunter Digital"
        description="Plain-language guides on getting found online, AI search visibility, and growing a South African small business."
        path="/blog"
      />
      <div className="max-w-2xl mb-12 md:mb-16">
        <span className="inline-flex items-center rounded-md bg-signal/10 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-signal">
          Blog
        </span>
        <h1 className="mt-5 text-4xl md:text-6xl font-black uppercase tracking-tight mb-5 text-paper leading-none">
          Insights &amp; <span className="border-b-4 border-signal">Guides</span>
        </h1>
        <p className="text-base md:text-lg leading-relaxed text-ash">
          Practical guides on getting found online and growing your business — no jargon, just what actually works.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-7xl">
        {blogPosts.map((post) => (
          <Link
            key={post.id}
            to={post.isPlaybook ? `/blog/playbook` : `/blog/${post.id}`}
            className="group flex flex-col bg-graphite border border-line rounded-xl overflow-hidden transition-colors hover:border-line-strong"
          >
            <div className="aspect-video bg-ink border-b border-line overflow-hidden">
              {POST_IMAGES[post.id] && (
                <img
                  src={POST_IMAGES[post.id]}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              )}
            </div>

            <div className="flex flex-col flex-grow p-6">
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="flex items-center gap-2">
                  {post.icon}
                  <span className="rounded-md bg-signal/10 px-2.5 py-1 text-[9px] font-black uppercase tracking-widest text-signal">
                    {post.category}
                  </span>
                </span>
                <span className="text-[9px] font-bold uppercase tracking-widest text-ash">
                  {post.date} · {post.readTime}
                </span>
              </div>

              <h2 className="text-lg md:text-xl font-black uppercase leading-snug tracking-tight text-paper transition-colors group-hover:text-signal">
                {post.title}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-ash flex-grow">
                {post.excerpt}
              </p>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-5">
                <span className="text-[10px] italic text-ash line-clamp-1">“{post.query}”</span>
                <span className="flex shrink-0 items-center gap-1 text-[10px] font-black uppercase tracking-widest text-signal">
                  {post.category === 'Case Study' ? 'Read Case Study' : 'Read Guide'} <ArrowRight size={12} />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="max-w-7xl mt-16 md:mt-24 bg-signal rounded-xl p-8 md:p-14">
        <BrainCircuit size={40} className="text-ink mb-6" />
        <h2 className="text-3xl md:text-5xl font-black text-ink uppercase tracking-tight mb-4">
          The State of AI Visibility <br />for Gauteng SMEs 2026
        </h2>
        <p className="text-ink/80 max-w-2xl leading-relaxed mb-8">
          Our latest local report looks at the real cost of being invisible online. We used what we see across the businesses we work with to show why showing up in AI answers is no longer optional.
        </p>
        <Link to="/audit" className="inline-block bg-ink text-signal px-10 py-4 rounded-lg font-black uppercase tracking-widest text-xs hover:bg-graphite transition-colors">
          Check your business free
        </Link>
      </div>
    </div>
  );
};
