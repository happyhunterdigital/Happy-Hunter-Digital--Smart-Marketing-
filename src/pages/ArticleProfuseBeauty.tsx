import React from 'react';
import { PageMeta } from '../components/PageMeta';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Cookie,
  Gauge,
  KeyRound,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trash2,
  UserRound,
  Wrench,
} from 'lucide-react';

const ARTICLE_URL = 'https://www.happyhunterdigital.com/blog/profuse-beauty-case-study';
const COOKIE_SHOT =
  'https://res.cloudinary.com/dkyg07qvv/image/upload/f_auto,q_auto,c_limit,w_1200/v1797768970/ProfuseBeauty_Cookie_banner_placement_zhs3hq.png';
const COOKIE_SHOT_OG =
  'https://res.cloudinary.com/dkyg07qvv/image/upload/v1797768970/ProfuseBeauty_Cookie_banner_placement_zhs3hq.png';

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${ARTICLE_URL}#article`,
  headline:
    "Profuse Beauty Case Study: Rebuilding an Online Store That Was Working Against Its Owners",
  description:
    "How Happy Hunter Digital cleaned up Profuse Beauty's online store: hidden code removed at the source, 4,507 spam posts deleted, cookie consent added, legal pages published, the customer journey repaired and the search foundation rebuilt.",
  author: {
    '@type': 'Person',
    name: 'Thabo Leslie Motsumi',
    jobTitle: 'Growth Strategist & Founder, Happy Hunter Digital',
  },
  publisher: {
    '@type': 'Organization',
    name: 'Happy Hunter Digital',
    url: 'https://www.happyhunterdigital.com',
  },
  mainEntityOfPage: ARTICLE_URL,
  datePublished: '2026-12-16',
  dateModified: '2026-12-16',
  about: [
    { '@type': 'Organization', name: 'Profuse Beauty', url: 'https://profusebeauty.co.za' },
    { '@type': 'Thing', name: 'Website security and remediation' },
    { '@type': 'Thing', name: 'Cookie consent and POPIA compliance' },
    { '@type': 'Thing', name: 'Search visibility' },
  ],
};

const Stat = ({ num, label }: { num: string; label: string }) => (
  <div className="text-center p-5 bg-white/[0.02] rounded-2xl border border-white/5">
    <p className="text-2xl md:text-3xl font-black text-white">{num}</p>
    <p className="text-[10px] text-gray-500 uppercase tracking-wider mt-1">{label}</p>
  </div>
);

const IssueCard = ({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) => (
  <div className="p-6 rounded-2xl bg-[#111827] border border-white/5 hover:border-amber-500/20 transition-colors">
    <div className="text-amber-500 mb-3">{icon}</div>
    <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
    <p className="text-sm text-gray-400 leading-relaxed">{children}</p>
  </div>
);

const Step = ({ n, title, children }: { n: string; title: string; children: React.ReactNode }) => (
  <li className="relative pl-12 pb-8 border-l border-white/10 last:border-l-0 last:pb-0">
    <span className="absolute -left-5 top-0 w-10 h-10 rounded-full bg-amber-500 text-black font-black flex items-center justify-center text-sm">
      {n}
    </span>
    <h3 className="text-lg font-bold text-white mb-2 pt-1">{title}</h3>
    <p className="text-sm text-gray-400 leading-relaxed">{children}</p>
  </li>
);

export const ArticleProfuseBeauty = () => {
  return (
    <div className="bg-[#050505] min-h-screen pb-20 animate-fade-in">
      <PageMeta
        title="Profuse Beauty Case Study: Rebuilding a Compromised Online Store | Happy Hunter Digital"
        description="How we cleaned up Profuse Beauty's online store: hidden code removed, 4,507 spam posts deleted, cookie consent added, legal pages published, the customer journey repaired and the search foundation rebuilt."
        path="/blog/profuse-beauty-case-study"
        image={COOKIE_SHOT_OG}
        jsonLd={articleSchema}
      />

      <header className="relative pt-12 pb-16 border-b border-gray-800 overflow-hidden bg-[#0a0a0a]">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(251,191,36,0.08)_0%,transparent_50%)]"></div>
        </div>
        <div className="relative z-10 container mx-auto px-6 max-w-4xl text-center">
          <Link
            to="/blog"
            className="inline-flex text-gray-400 hover:text-yellow-500 items-center gap-2 mb-10 uppercase text-[10px] font-black tracking-[0.2em] transition-colors"
          >
            <ArrowLeft size={16} /> Back to Blog
          </Link>

          <div className="flex justify-center mb-6">
            <div className="bg-amber-500/10 border border-amber-500/20 px-4 py-2 rounded-full inline-flex items-center gap-2">
              <ShieldCheck size={14} className="text-amber-400" />
              <span className="text-[10px] font-black text-amber-400 uppercase tracking-widest">
                Client Case Study · Profuse Beauty
              </span>
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 uppercase tracking-tighter text-white leading-none text-balance">
            A Store That Was <span className="text-yellow-500">Working Against</span> Its Owners
          </h1>

          <img
            src="https://res.cloudinary.com/dkyg07qvv/image/upload/v1797615047/blogprofuse-beauty-case-studySalon_owner_looking_at_smartphone_elqvad.jpg"
            alt="Salon owner checking her online store on a smartphone"
            className="w-full max-w-4xl mx-auto mb-8 rounded-2xl border border-white/10 aspect-video object-cover"
            width={1280}
            height={720}
          />
          <p className="text-lg md:text-xl text-gray-400 font-light leading-relaxed max-w-3xl mx-auto">
            Profuse Beauty's online shop looked normal from the outside. Underneath, it was
            compromised, tracking visitors without permission and quietly pushing customers away.
            This is what we found, what we repaired, and where the store stands now.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10 max-w-3xl mx-auto">
            <Stat num="4,507" label="Spam posts removed" />
            <Stat num="0" label="Hidden trackers left" />
            <Stat num="4,881 → 107" label="Pages in the sitemap" />
            <Stat num="45" label="Checks passing" />
          </div>
        </div>
      </header>

      <article className="container mx-auto px-6 max-w-3xl py-16 text-gray-300 text-lg leading-relaxed space-y-8">
        <div className="p-6 md:p-8 rounded-2xl bg-amber-500/[0.06] border border-amber-500/20">
          <p className="text-amber-400 font-black uppercase text-[10px] tracking-widest mb-3">
            The short version
          </p>
          <p className="text-white/90 leading-relaxed">
            A cosmetics store was running on a website that had been quietly broken into. Hidden
            code on every page, thousands of fake posts and three extra administrator accounts
            were only part of it. There was no cookie choice for visitors, no legal pages, and the
            customer account page didn't work. We backed everything up, removed the problem at its
            source, closed the gaps and rebuilt what was broken. The work was checked afterwards,
            item by item, against the live site.
          </p>
        </div>

        <h2 className="text-3xl font-black text-white uppercase tracking-tighter mt-12 mb-6">
          What we walked into
        </h2>
        <p>
          The first surprise was how normal the store looked. A shopper would have seen pretty
          product photos and a working basket. The problems were underneath, in five groups.
        </p>

        <h3 className="text-xl font-bold text-white mt-8 mb-4 flex items-center gap-3">
          <AlertTriangle size={20} className="text-red-400" /> 1. The site had been broken into
        </h3>
        <div className="grid md:grid-cols-2 gap-4 my-6">
          <IssueCard icon={<KeyRound size={22} />} title="Hidden code on every page">
            Every page was silently sending visitor information to servers nobody at Profuse
            Beauty controlled. The code was written to hide itself whenever a security tool came
            looking.
          </IssueCard>
          <IssueCard icon={<Trash2 size={22} />} title="4,507 fake posts">
            Gambling and pharmacy spam was published under a fake administrator named
            &ldquo;xploit&rdquo; between 20 and 28 August. It inflated the list of pages search
            engines crawl from a normal size to 4,881 addresses.
          </IssueCard>
          <IssueCard icon={<UserRound size={22} />} title="Three strangers with keys">
            Three administrator accounts existed that the owners had never created. Two were made
            on the same day, months after the spam started.
          </IssueCard>
          <IssueCard icon={<ShieldCheck size={22} />} title="A second suspicious file">
            A dormant file sat next to the hidden code. Nobody could explain where it came from,
            so it was removed as a precaution.
          </IssueCard>
        </div>

        <h3 className="text-xl font-bold text-white mt-8 mb-4 flex items-center gap-3">
          <AlertTriangle size={20} className="text-red-400" /> 2. The legal basics were missing
        </h3>
        <ul className="list-disc pl-6 space-y-2 text-gray-400">
          <li>
            <strong className="text-white">No cookie choice at all.</strong> A marketing tool fired
            33 requests and stored identifying information before a visitor could choose
            anything. Under South Africa's privacy law (POPIA), that is not allowed.
          </li>
          <li>
            <strong className="text-white">No live legal pages.</strong> Privacy, terms and returns
            existed only as drafts or dead links. The privacy link at checkout led to a page that
            didn't exist.
          </li>
          <li>
            <strong className="text-white">Conflicting contact details.</strong> Two different
            WhatsApp numbers competed on the same site, and the Instagram link pointed to an
            expiring story instead of the profile.
          </li>
          <li>
            <strong className="text-white">Advertised payment that didn't exist.</strong> The
            footer mentioned PayPal while only PayFast was actually set up.
          </li>
        </ul>

        <h3 className="text-xl font-bold text-white mt-8 mb-4 flex items-center gap-3">
          <AlertTriangle size={20} className="text-orange-400" /> 3. The customer journey was broken
        </h3>
        <ul className="list-disc pl-6 space-y-2 text-gray-400">
          <li>
            <strong className="text-white">The account page didn't work.</strong> Customers who
            tried to check their orders or addresses were sent to an affiliate login page
            instead.
          </li>
          <li>
            <strong className="text-white">Checkout added friction.</strong> The company name was
            forced on every order, delivery costs only appeared late, and there was no delivery
            or trust information on the product pages.
          </li>
          <li>
            <strong className="text-white">Fake social proof.</strong> Popups claimed &ldquo;X
            people are viewing this&rdquo; and showed invented recent purchases with made-up
            locations.
          </li>
        </ul>

        <h3 className="text-xl font-bold text-white mt-8 mb-4 flex items-center gap-3">
          <AlertTriangle size={20} className="text-orange-400" /> 4. The shop misrepresented its own products
        </h3>
        <div className="grid md:grid-cols-2 gap-4 my-6">
          <IssueCard icon={<ShoppingBag size={22} />} title="Leftover lingerie addresses">
            Five cosmetics were sold under old lingerie web addresses, with emoji in titles and
            &ldquo;pallet&rdquo; typos. Eight products had empty descriptions and thirty shared
            just five boilerplate texts.
          </IssueCard>
          <IssueCard icon={<Sparkles size={22} />} title="Star ratings that contradicted the reviews">
            Fourteen rated products showed stars that disagreed with what customers actually
            wrote. One product showed 1.5 stars next to glowing reviews.
          </IssueCard>
        </div>

        <h3 className="text-xl font-bold text-white mt-8 mb-4 flex items-center gap-3">
          <AlertTriangle size={20} className="text-gray-400" /> 5. Speed, search and readability
        </h3>
        <ul className="list-disc pl-6 space-y-2 text-gray-400">
          <li>
            <strong className="text-white">Slow pages.</strong> Server response times of 3 to 6
            seconds, and a product page took 15.5 seconds under load. No caching was active.
          </li>
          <li>
            <strong className="text-white">Search engines couldn't tell the pages apart.</strong>{' '}
            One identical description on every page, a homepage title five times too long, and no
            organisation details for search engines to understand who Profuse Beauty is.
          </li>
          <li>
            <strong className="text-white">Hard to read for some visitors.</strong> Gold text on
            gold backgrounds measured as low as 2.06:1 contrast, pinch-to-zoom was disabled, and
            several links simply said &ldquo;Click Here&rdquo;.
          </li>
        </ul>

        <h2 className="text-3xl font-black text-white uppercase tracking-tighter mt-16 mb-6">
          Why a store can look fine and still be broken
        </h2>
        <p>
          Break-ins on small business websites are rarely dramatic. A stolen password or an old,
          un-updated plugin gives someone a key. They then hide, create their own accounts, and use
          the site's reputation to push spam or track visitors. The owner keeps receiving orders,
          so nothing looks wrong. Meanwhile, the site is quietly working against the business:
          customers get redirected away from their own accounts, search engines are fed thousands
          of unrelated pages, and visitor data is collected without consent.
        </p>
        <p>
          That is why we treat it as more than a cleanup. It is a repair of trust: the visitor's
          trust, the customer's trust, and the search engine's trust.
        </p>

        <h2 className="text-3xl font-black text-white uppercase tracking-tighter mt-16 mb-6">
          The repair, step by step
        </h2>
        <ul className="my-8">
          <Step n="0" title="A full backup before anything else">
            Before a single file or post was deleted, the whole database was backed up. Every later
            step could be undone.
          </Step>
          <Step n="1" title="Find the hidden code and remove it at the source">
            We traced the tracking code to a file disguised as a normal part of the site. Both
            suspicious files were deleted outright, not just hidden. The code was also stripped
            from the page output as a second line of defence.
          </Step>
          <Step n="2" title="Clear the fake content and the extra accounts">
            4,507 spam posts were deleted in batches, together with 144 spam categories. The three
            rogue administrator accounts were deleted, leaving only the owner's own accounts.
          </Step>
          <Step n="3" title="Close the easy ways back in">
            Older entry points that attackers commonly use were turned off. Author lists and
            software version details that help someone probe a site were disabled.
          </Step>
          <Step n="4" title="Give visitors a real choice">
            A first-party cookie banner now offers <em>Accept</em> and <em>Decline</em>. The choice
            is stored with a timestamp, and can be changed later through &ldquo;Cookie
            settings&rdquo;. Marketing and analytics tools are blocked until Accept is clicked:
            nothing loads before a choice, and Accept takes effect immediately without a reload.
          </Step>
          <Step n="5" title="Publish the legal pages">
            Six pages were written and published: privacy policy, terms, returns and the rest. The
            terms page was connected to checkout so the agreement box actually works, and every
            dead footer link now points to a real page.
          </Step>
          <Step n="6" title="Repair the customer journey">
            The account page was fixed so customers can reach their own orders and addresses. The
            company field at checkout became optional. Delivery and trust information was added to
            product, basket and checkout pages. The fake social-proof popups and viewing counts
            were switched off, and four wrong star ratings were corrected.
          </Step>
          <Step n="7" title="Clean the catalogue">
            All 60 product titles and web addresses were cleaned, with the old addresses
            redirecting to the new ones. Descriptions and short descriptions were drafted for all
            60 products, in neutral, claim-safe language for the owner to review.
          </Step>
          <Step n="8" title="Rebuild the search foundation">
            Each key page got its own title and description. Product categories were given proper
            identities, filter and utility pages were told not to appear in search, and
            organisation details were added so search engines understand the business behind the
            store.
          </Step>
          <Step n="9" title="Make it easier to read and use">
            Pinch-to-zoom was restored, the logo link was labelled, &ldquo;Click Here&rdquo; labels
            were made meaningful, and the homepage finally has a proper main heading.
          </Step>
          <Step n="10" title="Check the work against the live site">
            An automated acceptance script plus manual browser tests covered the hidden code,
            spam, account page, legal pages, consent behaviour, search basics, product details,
            redirects and the checkout flow (without placing a real payment).
          </Step>
        </ul>

        <figure className="rounded-2xl overflow-hidden border border-white/10 bg-white/[0.02]">
          <img
            src={COOKIE_SHOT}
            alt="Profuse Beauty's cookie banner on the live store, offering Accept All and Decline before any optional analytics or marketing script loads"
            width={1200}
            height={630}
            loading="lazy"
            decoding="async"
            className="w-full h-auto"
          />
          <figcaption className="text-xs text-gray-500 leading-relaxed p-4 border-t border-white/5">
            The live cookie banner on profusebeauty.co.za. Visitors get Accept All and Decline, and nothing optional
            loads before they choose.
          </figcaption>
        </figure>

        <div className="p-6 md:p-8 rounded-2xl bg-[#111827] border border-white/10 my-10">
          <p className="text-white font-bold uppercase text-[10px] tracking-widest mb-3 text-amber-400">
            An honest note
          </p>
          <p className="text-sm text-gray-400 leading-relaxed">
            Twice during the repair, a tool we used briefly damaged the homepage template data. We
            caught it immediately both times, restored the exact original from revisions, changed
            our method, and re-checked the result. The homepage renders exactly as before: 40
            sections and 72 elements. No content was lost.
          </p>
        </div>

        <h2 className="text-3xl font-black text-white uppercase tracking-tighter mt-16 mb-6">
          How the store stands now
        </h2>
        <div className="overflow-x-auto border border-white/5 rounded-2xl bg-white/[0.01] mb-6">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-white/5 bg-white/[0.02] text-amber-500 font-bold uppercase tracking-widest text-[10px]">
                <th className="p-4">What</th>
                <th className="p-4">Before</th>
                <th className="p-4">Now</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-gray-400">
              {[
                ['Hidden tracking code', 'On every page', 'Gone, removed at the source'],
                ['Fake spam posts', '4,507', '0'],
                ['Pages in the sitemap', '4,881', '107'],
                ['Administrator accounts', '5, three not ours', '2 owner accounts only'],
                ['Cookie choice', 'None, trackers ran first', 'Accept / Decline, nothing before Accept'],
                ['Legal pages', 'None live', '6 published'],
                ['Customer account page', 'Sent to an affiliate login', 'Works normally'],
                ['Product web addresses', '5 lingerie addresses', 'Clean addresses, old ones redirect'],
                ['Dead footer links', '10', '0'],
                ['Automated checks', 'Not run', '45 passing'],
              ].map(([what, before, now]) => (
                <tr key={what}>
                  <td className="p-4 font-bold text-white">{what}</td>
                  <td className="p-4">{before}</td>
                  <td className="p-4 text-gray-300">{now}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className="text-3xl font-black text-white uppercase tracking-tighter mt-16 mb-6">
          What is still on the list
        </h2>
        <p>
          Not everything can be fixed from inside a website's admin area, and we say so plainly.
          The remaining items need hosting, domain or business access, or a decision from the
          owner:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-gray-400">
          <li>Changing every password, enabling two-step login, and re-issuing payment keys.</li>
          <li>Storing a backup somewhere other than the same server.</li>
          <li>Server-level speed work: compression, caching and a newer connection protocol.</li>
          <li>
            Confirming control of the domain name, which is currently registered in another
            company's name and expires in February 2027.
          </li>
          <li>Strengthening email protection so impersonation is harder.</li>
          <li>
            Attorney review of the legal templates, plus three business details still marked
            &ldquo;to confirm&rdquo;.
          </li>
          <li>Owner review of the 60 drafted product descriptions and the remaining content decisions.</li>
        </ul>

        <h2 className="text-3xl font-black text-white uppercase tracking-tighter mt-16 mb-6">
          Three things every business owner should take from this
        </h2>
        <div className="grid md:grid-cols-3 gap-4 my-8">
          <div className="p-6 rounded-2xl bg-[#111827] border border-white/5">
            <Gauge className="text-amber-500 mb-4" size={24} />
            <h3 className="text-white font-bold mb-2">A site that works is not a site that is safe</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Orders arriving do not mean the site is healthy. Someone needs to look underneath,
              regularly.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-[#111827] border border-white/5">
            <Cookie className="text-amber-500 mb-4" size={24} />
            <h3 className="text-white font-bold mb-2">Privacy is a practical obligation</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Tracking before a visitor agrees is a legal exposure, not a technical detail. A
              simple, honest choice is the standard.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-[#111827] border border-white/5">
            <Wrench className="text-amber-500 mb-4" size={24} />
            <h3 className="text-white font-bold mb-2">Small breaks quietly cost customers</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              A dead account page or a fake popup won't crash a store. It just makes people leave.
            </p>
          </div>
        </div>

        <div className="p-8 md:p-10 rounded-3xl bg-gradient-to-br from-[#111827] to-[#0a0a0a] border border-amber-500/20 text-center my-12">
          <Search className="text-amber-500 mx-auto mb-4" size={32} />
          <h3 className="text-2xl font-black text-white uppercase tracking-tight mb-3">
            What is hiding in your website?
          </h3>
          <p className="text-sm text-gray-400 max-w-xl mx-auto mb-6">
            We start every project the same way: by looking. A free online business health check
            shows what search engines and AI tools can see, and what they can't.
          </p>
          <Link
            to="/audit"
            className="inline-flex items-center gap-2 bg-amber-500 text-black px-8 py-3 rounded-xl font-black uppercase tracking-widest text-xs hover:bg-white transition-all"
          >
            Start a Free Health Check <ArrowRight size={14} />
          </Link>
        </div>

        <div className="border-t border-gray-800 pt-8 flex items-center gap-3 text-sm text-gray-500">
          <CheckCircle2 size={16} className="text-amber-500 shrink-0" />
          <span>
            Client: Profuse Beauty (profusebeauty.co.za). Work delivered by Happy Hunter Digital,
            Smart Marketing, December 2026.
          </span>
        </div>
      </article>
    </div>
  );
};
