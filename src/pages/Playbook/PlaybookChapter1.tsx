// src/pages/Playbook/PlaybookChapter1.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PageMeta } from '../../components/PageMeta';

export const PlaybookChapter1 = () => {
  return (
    <div className="bg-[#050505] min-h-screen pt-32 pb-20 animate-fade-in font-sans">
      <PageMeta
        title="Playbook Chapter 1: AI Personalization | Happy Hunter Digital"
        description="Why one-size-fits-all marketing is over, and how small businesses can use AI to make every customer feel understood."
        path="/blog/playbook/chapter-1"
      />
      <h1 className="sr-only">2026 AI Marketing Playbook, Chapter 1: AI Personalization</h1>
      <div className="container mx-auto px-6 max-w-3xl">
        <Link to="/blog/playbook" className="inline-flex text-gray-500 hover:text-yellow-500 items-center gap-2 mb-10 uppercase text-[10px] font-black tracking-[0.2em] transition-colors">
          <ArrowLeft size={16}/> Back to Playbook Menu
        </Link>

        {/* SECTION 1 */}
        <div className="mb-16 border-b border-gray-800 pb-16">
          <div className="text-yellow-500 font-black uppercase tracking-widest text-sm mb-4">01</div>
          
          <div className="mb-10 rounded-[2rem] overflow-hidden border border-gray-800 shadow-2xl relative group">
            <img 
              src="https://res.cloudinary.com/dka0498ns/image/upload/f_auto,q_auto,c_limit,w_1600/v1774976201/_A_cinematic_high-contrast_image_of_a_person_working_confidently_at_a_sleek_desk_setup_with_multiple_screens_think_dynamic_forward-looking_energy._cknr5x.png" 
              alt="AI Personalization" 
              className="w-full h-64 md:h-80 object-cover opacity-80 group-hover:opacity-100 transition-all duration-700 grayscale group-hover:grayscale-0" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent pointer-events-none"></div>
          </div>

          <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter mb-6">AI Personalization: The End of "One Size Fits All"</h2>
          <p className="text-xl text-gray-400 font-medium leading-relaxed mb-8">
            Mass marketing is over. In 2026, your customers do not just prefer personalised experiences. They expect them as the baseline.
          </p>

          <p className="text-gray-300 text-lg leading-relaxed mb-10">
            Think about the last time you felt like a brand truly <b>got</b> you. That feeling did not happen by accident. It was engineered by AI. In 2026, that engineering has become so sophisticated that the gap between brands adapting and those stagnating has become a canyon.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-[#0a0a0a] border border-gray-800 p-8 rounded-3xl text-center shadow-xl">
              <span className="text-5xl font-black text-yellow-500 block mb-4">75%</span>
              <span className="text-xs text-gray-400 font-medium uppercase tracking-widest leading-relaxed">of consumers are more likely to buy from brands that personalise content</span>
            </div>
            <div className="bg-[#0a0a0a] border border-gray-800 p-8 rounded-3xl text-center shadow-xl">
              <span className="text-5xl font-black text-yellow-500 block mb-4">48%</span>
              <span className="text-xs text-gray-400 font-medium uppercase tracking-widest leading-relaxed">of organisations prioritising hyper-personalisation exceed revenue targets</span>
            </div>
            <div className="bg-[#0a0a0a] border border-gray-800 p-8 rounded-3xl text-center shadow-xl">
              <span className="text-4xl font-black text-yellow-500 block mb-4 mt-2">Real-time</span>
              <span className="text-xs text-gray-400 font-medium uppercase tracking-widest leading-relaxed">is the new standard. Static segments are obsolete.</span>
            </div>
          </div>

          <h3 className="text-2xl font-black text-white mb-4">From Audience Segments to Individual Conversations</h3>
          <p className="text-gray-300 text-lg leading-relaxed mb-8">
            The old method was to put people in buckets. The new method leverages AI systems that know when a specific individual browses products, abandons a cart, and opens emails. It responds to all of that automatically and in real time.
          </p>
          
          <div className="overflow-x-auto bg-[#0a0a0a] rounded-3xl border border-gray-800 shadow-2xl mb-12">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-900 border-b border-gray-800 text-yellow-500">
                  <th className="p-6 font-bold uppercase tracking-widest text-xs">Dimension</th>
                  <th className="p-6 font-bold uppercase tracking-widest text-xs">2024 Legacy State</th>
                  <th className="p-6 font-bold uppercase tracking-widest text-xs">2026 Agentic State</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800 text-sm text-gray-300">
                <tr className="hover:bg-gray-900/30 transition-colors">
                  <td className="p-6 font-bold text-white">Primary Data Driver</td><td className="p-6">Third-party cookies & broad cohorts</td><td className="p-6 text-yellow-500">First-party & zero-party data you own</td>
                </tr>
                <tr className="hover:bg-gray-900/30 transition-colors">
                  <td className="p-6 font-bold text-white">Execution Speed</td><td className="p-6">Scheduled batch processing</td><td className="p-6 text-yellow-500">Instantaneous, real-time adaptation</td>
                </tr>
                <tr className="hover:bg-gray-900/30 transition-colors">
                  <td className="p-6 font-bold text-white">Content Logic</td><td className="p-6">Pre-defined rule-based templates</td><td className="p-6 text-yellow-500">Generative, context-aware assembly</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-2xl font-black text-white mb-4">The Privacy Paradox</h3>
          <p className="text-gray-300 text-lg leading-relaxed mb-8">
            Consumers want personalisation that feels seamless, but they are deeply suspicious of the data collection required to make it happen.
          </p>

          <div className="p-8 bg-green-500/10 border-l-4 border-green-500 rounded-r-3xl">
            <h4 className="text-green-500 font-black uppercase tracking-widest text-xs mb-2">The Happy Hunter Take</h4>
            <p className="text-white text-base font-medium">
              The brands winning this paradox are not fighting it. They are solving it head-on with Privacy-by-Design. That means building data minimisation and anonymisation into your AI architecture from day one and being transparent about what you collect and why. Trust is your most bankable asset.
            </p>
          </div>
        </div>

        {/* SECTION 2 */}
        <div className="mb-16 border-b border-gray-800 pb-16">
          <div className="text-yellow-500 font-black uppercase tracking-widest text-sm mb-4">02</div>
          
          <div className="mb-10 rounded-[2rem] overflow-hidden border border-gray-800 shadow-2xl relative group">
            <img 
              src="https://res.cloudinary.com/dka0498ns/image/upload/f_auto,q_auto,c_limit,w_1600/v1774976519/happyhunterdigital_Email_Marketing_zqxmk4.png" 
              alt="Email Marketing Renaissance" 
              className="w-full h-64 md:h-80 object-cover opacity-80 group-hover:opacity-100 transition-all duration-700 grayscale group-hover:grayscale-0" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent pointer-events-none"></div>
          </div>

          <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter mb-6">Email Marketing's Comeback Story</h2>
          <p className="text-xl text-gray-400 font-medium leading-relaxed mb-8">
            In 2026, email is the highest-ROI channel in the toolkit, provided you have moved beyond the static broadcast.
          </p>

          <p className="text-gray-300 text-lg leading-relaxed mb-8">
            With third-party cookies gone, the scramble for owned data channels has been fierce. The channel that emerged on top is email. Not the batch-blast, one-size-fits-all email of 2018. It is a sophisticated, interactive, AI-optimised email that functions as a full e-commerce experience inside the inbox.
          </p>

          <div className="my-10 p-8 bg-yellow-500/10 border-l-4 border-yellow-500 rounded-r-3xl">
            <p className="text-white text-lg font-medium italic">
              "Email is no longer a broadcast tower. In 2026, it is a two-way conversation, a storefront, and a loyalty engine all inside a single send."
            </p>
          </div>

          <div className="bg-[#0a0a0a] border border-gray-800 rounded-3xl p-8 md:p-12 mb-12 shadow-2xl">
            <h3 className="text-2xl font-black text-white mb-2">Email Performance: Standard vs Interactive</h3>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-10">Industry averages vs impact of interactive elements</p>
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <div className="w-full md:w-64 text-xs font-bold text-gray-400 uppercase tracking-widest">B2C Conv Rate (Standard)</div>
                <div className="flex-1 h-8 bg-gray-900 rounded-full overflow-hidden relative"><div className="h-full bg-yellow-500/50 flex items-center px-4 text-white font-black text-xs" style={{ width: '28%' }}>2.8%</div></div>
              </div>
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <div className="w-full md:w-64 text-xs font-bold text-gray-400 uppercase tracking-widest">B2C Conv Rate (Interactive)</div>
                <div className="flex-1 h-8 bg-gray-900 rounded-full overflow-hidden relative"><div className="h-full bg-green-500 flex items-center px-4 text-black font-black text-xs" style={{ width: '35%' }}>3.5%</div></div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center pt-8">
          <span className="text-gray-600 text-xs font-bold uppercase tracking-widest">End of Chapter 1</span>
          <Link to="/blog/playbook/chapter-2" className="bg-yellow-500 text-black px-8 py-4 rounded-xl font-black uppercase tracking-widest text-xs hover:bg-white transition-all flex items-center gap-2">
            Next: WhatsApp & Content <ArrowRight size={16}/>
          </Link>
        </div>
      </div>
    </div>
  );
};
