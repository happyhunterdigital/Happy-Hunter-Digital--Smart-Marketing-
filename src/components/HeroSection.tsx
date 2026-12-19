// src/components/HeroSection.tsx
import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HoverIgniteGrid } from './HoverIgniteGrid';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const THABO_PORTRAIT =
  'https://res.cloudinary.com/dka0498ns/image/upload/v1766069617/Thabo_Leslie_Motsumi._AI_Google_my_Business_profile_optimization_Search_Everywhere_Optimation_SEO_Automation_and_Smart_digital_marketing._vncyse.png';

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

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    // React does not always reflect the `muted` attribute, and autoplay needs it.
    video.muted = true;
    const playAttempt = video.play();
    if (playAttempt) playAttempt.catch(() => {});
  }, [prefersReducedMotion]);

  return (
    <section className="relative isolate overflow-hidden border-b border-line bg-ink">
      {/* Hero media: the 16:9 video runs across the full hero container, looping
          silently. `mix-blend-lighten` drops its black backdrop into the page canvas
          with no hard edges. Falls back to the poster frame for reduced motion. */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        {prefersReducedMotion ? (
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
            tabIndex={-1}
            className="h-full w-full object-cover mix-blend-lighten"
          >
            <source src={HERO_VIDEO_WEBM} type="video/webm" />
            <source src={HERO_VIDEO_MP4} type="video/mp4" />
          </video>
        )}
        {/* Keep the headline legible without hiding the neon artwork on the right. */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="container mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3 rounded-full border border-line bg-graphite py-1.5 pl-1.5 pr-4">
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

            <h1 className="mt-8 max-w-3xl text-4xl md:text-6xl lg:text-7xl font-black uppercase leading-[0.95] tracking-tight text-paper">
              Can Customers Find Your Business on{' '}
              <span className="border-b-4 border-signal">Google, ChatGPT, and WhatsApp?</span>
            </h1>

            <p className="mt-8 max-w-2xl text-base md:text-lg leading-relaxed text-ash">
              We are an AI-first web development and marketing engineering team. We help South
              African businesses show up everywhere their customers are searching — Google search,
              AI chatbots like ChatGPT and Gemini, Google Maps, and WhatsApp. Based in Pretoria,
              serving SMEs across Johannesburg and South Africa.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link
                to="/audit"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-signal px-7 py-4 text-sm font-black uppercase tracking-widest text-ink transition-colors hover:bg-signal-hover"
              >
                Get Your Free Online Health Check
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/blog/profuse-beauty-case-study"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-graphite px-7 py-4 text-sm font-bold uppercase tracking-widest text-paper transition-colors hover:border-line-strong"
              >
                Read the Case Study
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs font-medium uppercase tracking-widest text-ash">
              <span>POPIA &amp; GDPR Compliant</span>
              <span className="h-3 w-px bg-line" aria-hidden="true" />
              <span>Built for SA SMEs</span>
              <span className="h-3 w-px bg-line" aria-hidden="true" />
              <span>Pretoria, South Africa</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HoverIgniteGrid />
          </div>
        </div>
      </div>
    </section>
  );
};
