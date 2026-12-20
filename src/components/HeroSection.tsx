// src/components/HeroSection.tsx
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, MessageCircle } from 'lucide-react';

const WHATSAPP_URL =
  'https://wa.me/27601016673?text=Hi%20Thabo%2C%20I%27d%20like%20to%20talk%20about%20my%20business.';

export const HeroSection: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationId = 0;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      time += 0.003;
      const w = canvas.width;
      const h = canvas.height;

      const gradient = ctx.createRadialGradient(
        w * (0.3 + Math.sin(time) * 0.2 + mouseRef.current.x * 0.3),
        h * (0.4 + Math.cos(time * 0.7) * 0.2 + mouseRef.current.y * 0.3),
        0,
        w * 0.5,
        h * 0.5,
        w * 0.8
      );

      gradient.addColorStop(0, 'rgba(234, 179, 8, 0.15)');
      gradient.addColorStop(0.3, 'rgba(251, 146, 60, 0.08)');
      gradient.addColorStop(0.6, 'rgba(239, 68, 68, 0.04)');
      gradient.addColorStop(1, 'rgba(10, 10, 15, 0)');

      ctx.fillStyle = '#0a0a0f';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);

      const gradient2 = ctx.createRadialGradient(
        w * (0.7 + Math.cos(time * 0.8) * 0.15),
        h * (0.6 + Math.sin(time * 0.5) * 0.15),
        0,
        w * 0.5,
        h * 0.5,
        w * 0.6
      );

      gradient2.addColorStop(0, 'rgba(251, 191, 36, 0.06)');
      gradient2.addColorStop(1, 'rgba(10, 10, 15, 0)');
      ctx.fillStyle = gradient2;
      ctx.fillRect(0, 0, w, h);

      if (!reduceMotion) animationId = requestAnimationFrame(draw);
    };
    draw();
    setIsLoaded(true);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    mouseRef.current = {
      x: e.clientX / window.innerWidth,
      y: e.clientY / window.innerHeight
    };
  };

  return (
    <section
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      <canvas ref={canvasRef} className="absolute inset-0 z-0" style={{ filter: 'blur(60px)' }} aria-hidden="true" />
      <div className="absolute top-20 left-10 w-72 h-72 bg-amber-500/5 rounded-full blur-3xl motion-safe:animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl motion-safe:animate-pulse" style={{ animationDelay: '2s' }} />

      <div className={`relative z-10 container mx-auto px-6 text-center transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 mb-8 cursor-default">
          <span className="w-2 h-2 rounded-full bg-amber-400" aria-hidden="true" />
          <span className="text-xs font-medium text-gray-300 tracking-wide">Pretoria, South Africa · Working nationwide</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-[0.95] mb-8 text-white text-balance">
          Get Found on <span className="relative inline-block">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-red-400">
              Google, ChatGPT and WhatsApp
            </span>
            <svg className="absolute -bottom-2 left-0 w-full h-4" viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0,6 Q75,0 150,6 T300,6" stroke="url(#amber-gradient)" strokeWidth="3" fill="none" strokeLinecap="round" className="motion-safe:animate-draw" />
              <defs>
                <linearGradient id="amber-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#fbbf24" />
                  <stop offset="100%" stopColor="#f97316" />
                </linearGradient>
              </defs>
            </svg>
          </span>
        </h1>

        <p className="max-w-xl mx-auto text-base md:text-xl text-gray-300 leading-relaxed mb-10">
          Websites and marketing that help South African businesses get found and get booked.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/audit"
            className="group relative w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-black font-black uppercase tracking-widest text-sm rounded-2xl overflow-hidden transition-all hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(251,191,36,0.3)] focus-visible:ring-4 focus-visible:ring-amber-300/60"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              <Search size={18} />
              Get my free report
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </Link>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group w-full sm:w-auto flex items-center justify-center gap-3 px-6 py-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/15 text-white hover:bg-white/10 transition-all"
          >
            <MessageCircle size={18} className="text-[#25D366]" />
            <span className="text-sm font-semibold">Chat on WhatsApp</span>
          </a>
        </div>

        <p className="mt-4 text-xs text-gray-400">No jargon. No contract. Reply within minutes.</p>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-gray-400 text-xs">
          <span>Small businesses across South Africa</span>
          <span className="hidden sm:block h-4 w-px bg-gray-800" aria-hidden="true" />
          <span>Pretoria, South Africa</span>
          <span className="hidden sm:block h-4 w-px bg-gray-800" aria-hidden="true" />
          <span>POPIA &amp; GDPR compliant</span>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 motion-safe:animate-bounce" aria-hidden="true">
        <span className="text-[10px] uppercase tracking-widest">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-gray-600 to-transparent" />
      </div>
    </section>
  );
};
