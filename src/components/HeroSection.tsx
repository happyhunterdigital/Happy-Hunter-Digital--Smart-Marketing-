// src/components/HeroSection.tsx
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const THABO_PORTRAIT =
  'https://res.cloudinary.com/dka0498ns/image/upload/f_auto,q_auto,c_limit,w_96/v1766069617/Thabo_Leslie_Motsumi._AI_Google_my_Business_profile_optimization_Search_Everywhere_Optimation_SEO_Automation_and_Smart_digital_marketing._vncyse.png';

const WHATSAPP_URL =
  'https://wa.me/27601016673?text=Hi%20Thabo%2C%20I%27d%20like%20to%20talk%20about%20my%20business.';

// `q_auto` lets Cloudinary compress the 6.4 MB master down to ~1.4 MB for every device.
// WebM (VP9) first for Chromium/Firefox builds without H.264; MP4 covers Safari and iOS.
const HERO_VIDEO_MP4 =
  'https://res.cloudinary.com/dka0498ns/video/upload/q_auto/v1797667721/happyhunterdigital_Modifying_3D_hero_icon_animations_m7pynj.mp4';
const HERO_VIDEO_WEBM =
  'https://res.cloudinary.com/dka0498ns/video/upload/q_auto,f_webm/v1797667721/happyhunterdigital_Modifying_3D_hero_icon_animations_m7pynj.webm';
const HERO_POSTER =
  'https://res.cloudinary.com/dka0498ns/video/upload/v1797667721/happyhunterdigital_Modifying_3D_hero_icon_animations_m7pynj.jpg';

export const HeroSection: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [slowConnection, setSlowConnection] = useState(false);

  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    setSlowConnection(Boolean(conn?.saveData) || /(^|-)2g$/.test(conn?.effectiveType || ''));
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    // React does not always reflect the `muted` attribute, and autoplay needs it.
    video.muted = true;

    const tryPlay = () => {
      const playAttempt = video.play();
      if (playAttempt) playAttempt.catch(() => {});
    };

    // Save battery and mobile data: pause the loop once the hero scrolls away.
    if (typeof IntersectionObserver === 'undefined') {
      tryPlay();
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) tryPlay();
        else video.pause();
      },
      { threshold: 0.1 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  return (
    <section className="relative isolate flex min-h-[70svh] items-center overflow-hidden border-b border-line bg-ink lg:min-h-[640px]">
      {/* Hero media: the 16:9 video runs across the full hero container, looping
          silently at full brightness. `mix-blend-lighten` drops its black backdrop
          into the page canvas with no hard edges. Falls back to the poster frame
          for reduced motion. */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        {prefersReducedMotion || slowConnection ? (
          <img
            src={HERO_POSTER}
            alt=""
            className="h-full w-full object-cover mix-blend-lighten"
          />
        ) : (
          <video
            ref={videoRef}
            poster={HERO_POSTER}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            disablePictureInPicture
            disableRemotePlayback
            tabIndex={-1}
            className="h-full w-full object-cover mix-blend-lighten"
          >
            <source src={HERO_VIDEO_WEBM} type="video/webm" />
            <source src={HERO_VIDEO_MP4} type="video/mp4" />
          </video>
        )}
        {/* A soft scrim under the copy only: the artwork stays at full brightness
            on the right, and the text reads as if printed onto the same scene. */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/55 to-transparent lg:via-ink/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent lg:hidden" />
      </div>

      <div className="container mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-16 md:py-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-3 rounded-full border border-line bg-graphite/80 py-1.5 pl-1.5 pr-4 backdrop-blur-sm">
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

          <h1 className="mt-6 sm:mt-8 text-4xl md:text-6xl lg:text-7xl font-black uppercase leading-[0.95] tracking-tight text-paper [text-shadow:0_2px_28px_rgba(9,9,11,0.9)]">
            Get Found on{' '}
            <span className="border-b-4 border-signal">Google, ChatGPT, and WhatsApp</span>
          </h1>

          <p className="mt-6 sm:mt-8 max-w-2xl text-[15px] leading-relaxed sm:text-base md:text-lg text-paper/75 [text-shadow:0_1px_12px_rgba(9,9,11,1),0_0_36px_rgba(9,9,11,0.95)]">
            Websites and marketing that get South African businesses found and booked. Based in
            Pretoria, working nationwide.
          </p>

          <div className="mt-8 sm:mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Link
              to="/audit"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-signal px-6 py-3.5 text-sm font-black uppercase tracking-widest text-ink transition-colors hover:bg-signal-hover sm:px-7 sm:py-4"
            >
              Get my free report
              <ArrowRight size={18} />
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-graphite/80 px-6 py-3.5 text-sm font-bold uppercase tracking-widest text-paper backdrop-blur-sm transition-colors hover:border-line-strong sm:px-7 sm:py-4"
            >
              <MessageCircle size={18} className="text-emerald-400" />
              Chat on WhatsApp
            </a>
          </div>
          <p className="mt-4 text-xs font-medium text-ash">No jargon. No contract. Reply within minutes.</p>
          <Link
            to="/blog/profuse-beauty-case-study"
            className="mt-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-paper/70 hover:text-signal transition-colors"
          >
            Or read the Profuse Beauty case study <ArrowRight size={13} />
          </Link>

          <div className="mt-8 sm:mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium uppercase tracking-widest text-ash sm:gap-x-8 sm:gap-y-3">
            <span>POPIA &amp; GDPR Compliant</span>
            <span className="h-3 w-px bg-line" aria-hidden="true" />
            <span>Built for SA SMEs</span>
            <span className="h-3 w-px bg-line" aria-hidden="true" />
            <span>Pretoria, South Africa</span>
          </div>
        </div>
      </div>
    </section>
  );
};
