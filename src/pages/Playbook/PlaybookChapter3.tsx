// src/pages/Playbook/PlaybookChapter3.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PageMeta } from '../../components/PageMeta';

export const PlaybookChapter3 = () => {
  return (
    <div className="bg-[#050505] min-h-screen pt-32 pb-20 animate-fade-in font-sans">
      <PageMeta
        title="Playbook Chapter 3: AI Agents & Direct Bookings | Happy Hunter Digital"
        description="How AI chat agents answer questions and take bookings, and why keeping bookings on your own site beats paying commission to middlemen."
        path="/blog/playbook/chapter-3"
      />
      <h1 className="sr-only">2026 AI Marketing Playbook, Chapter 3: AI Agents and Direct Bookings</h1>
      <div className="container mx-auto px-6 max-w-3xl">
        <Link to="/blog/playbook" className="inline-flex text-gray-500 hover:text-yellow-500 items-center gap-2 mb-10 uppercase text-[10px] font-black tracking-[0.2em] transition-colors">
          <ArrowLeft size={16}/> Back to Playbook Menu
        </Link>

        {/* SECTION 5 */}
        <div className="mb-16 border-b border-gray-800 pb-16">
          <div className="text-yellow-500 font-black uppercase tracking-widest text-sm mb-4">05</div>
          
          <div className="mb-10 rounded-[2rem] overflow-hidden border border-gray-800 shadow-2xl relative group">
            <img 
              src="https://res.cloudinary.com/dka0498ns/image/upload/f_auto,q_auto,c_limit,w_1600/v1774977369/happyhunterdigital_AI_Agents_Live_Chat_t2u4oo.png" 
              alt="AI Agents and Live Chat" 
              className="w-full h-64 md:h-80 object-cover opacity-80 group-hover:opacity-100 transition-all duration-700 grayscale group-hover:grayscale-0" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent pointer-events-none"></div>
          </div>

          <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter mb-6">AI Agents: From Answering Questions to Solving Problems</h2>
          <p className="text-xl text-gray-400 font-medium leading-relaxed mb-8">
            The 2026 service landscape is not about chatbots that respond. It is about agents that act. There is a significant difference, and it changes everything about your cost structure.
          </p>

          <p className="text-gray-300 text-lg leading-relaxed mb-10">
            A chatbot answers questions. An agent solves problems. In 2026, the leading customer service operations have deployed agentic AI that can perform tasks across multiple business systems like checking inventory, processing refunds, and updating records without a human ever picking up the case.
          </p>

          <div className="bg-[#0a0a0a] border border-gray-800 rounded-3xl p-8 md:p-12 mb-12 shadow-2xl">
            <h3 className="text-2xl font-black text-white mb-2">AI Agent Capability Impact</h3>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-10">Business impact by AI agent capability type</p>
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <div className="w-full md:w-64 text-xs font-bold text-gray-400 uppercase tracking-widest">Common Query Resolution</div>
                <div className="flex-1 h-8 bg-gray-900 rounded-full overflow-hidden relative"><div className="h-full bg-blue-500 flex items-center px-4 text-white font-black text-xs" style={{ width: '70%' }}>70% auto-resolved</div></div>
              </div>
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <div className="w-full md:w-64 text-xs font-bold text-gray-400 uppercase tracking-widest">Cost Optimisation vs Human</div>
                <div className="flex-1 h-8 bg-gray-900 rounded-full overflow-hidden relative"><div className="h-full bg-yellow-500 flex items-center px-4 text-black font-black text-xs" style={{ width: '90%' }}>90%+ reduction</div></div>
              </div>
            </div>
          </div>

          <h3 className="text-2xl font-black text-white mb-4">The "Human-in-the-Loop" Protocol</h3>
          <p className="text-gray-300 text-lg leading-relaxed mb-8">
            The best organisations use AI for the routine and keep human agents specifically for risk points like crisis management, high-value negotiations, and sensitive situations. Total automation strips away the empathy required for premium service.
          </p>
        </div>

        {/* SECTION 6 */}
        <div className="mb-16 border-b border-gray-800 pb-16">
          <div className="text-yellow-500 font-black uppercase tracking-widest text-sm mb-4">06</div>
          
          <div className="mb-10 rounded-[2rem] overflow-hidden border border-gray-800 shadow-2xl relative group">
            <img 
              src="https://res.cloudinary.com/dka0498ns/image/upload/f_auto,q_auto,c_limit,w_1600/v1774977591/happyhunterdigital_Direct_Bookings_t8xreh.png" 
              alt="Direct Bookings Optimization" 
              className="w-full h-64 md:h-80 object-cover opacity-80 group-hover:opacity-100 transition-all duration-700 grayscale group-hover:grayscale-0" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent pointer-events-none"></div>
          </div>

          <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter mb-6">Direct Bookings: Stop Paying 25% Commission</h2>
          <p className="text-xl text-gray-400 font-medium leading-relaxed mb-8">
            For hospitality and service businesses, the OTA dependency trap is haemorrhaging margins. In 2026, the smart money is investing in direct booking infrastructure.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-[#0a0a0a] border border-gray-800 p-8 rounded-3xl text-center shadow-xl">
              <span className="text-4xl font-black text-yellow-500 block mb-4">5.5%</span>
              <span className="text-xs text-gray-400 font-medium uppercase tracking-widest leading-relaxed">Conversion rate for optimised direct engines</span>
            </div>
            <div className="bg-[#0a0a0a] border border-gray-800 p-8 rounded-3xl text-center shadow-xl">
              <span className="text-4xl font-black text-yellow-500 block mb-4">70%</span>
              <span className="text-xs text-gray-400 font-medium uppercase tracking-widest leading-relaxed">of all bookings now happen on mobile</span>
            </div>
            <div className="bg-[#0a0a0a] border border-gray-800 p-8 rounded-3xl text-center shadow-xl">
              <span className="text-4xl font-black text-red-500 block mb-4">25%</span>
              <span className="text-xs text-gray-400 font-medium uppercase tracking-widest leading-relaxed">Max OTA commission brands are reclaiming</span>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center pt-8">
          <Link to="/blog/playbook/chapter-2" className="text-gray-500 hover:text-white text-xs font-bold uppercase tracking-widest transition-colors flex items-center gap-2">
            <ArrowLeft size={16}/> Previous
          </Link>
          <Link to="/blog/playbook/chapter-4" className="bg-yellow-500 text-black px-8 py-4 rounded-xl font-black uppercase tracking-widest text-xs hover:bg-white transition-all flex items-center gap-2">
            Next: Lead Magnets & Ethics <ArrowRight size={16}/>
          </Link>
        </div>
      </div>
    </div>
  );
};
