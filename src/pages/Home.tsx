// src/pages/Home.tsx
import { HeroSection } from '../components/HeroSection';
import { ServicesSection } from '../components/ServicesSection';
import { ProcessSection } from '../components/ProcessSection';
import { SeoVsAiComparison } from '../components/SeoVsAiComparison';
import { PageMeta } from '../components/PageMeta';

export const Home = () => {
  return (
    <div className="min-h-screen bg-deep-950">
      <PageMeta
        title="Happy Hunter Digital | Websites, Google and WhatsApp Marketing for SA Businesses"
        description="Web development and marketing for South African small businesses. We build AI-ready websites, help you get found on Google and in AI answers, and turn WhatsApp into a sales channel. Based in Pretoria, working nationwide."
        path="/"
      />
      <HeroSection />
      <ServicesSection />
      <ProcessSection />
      <SeoVsAiComparison />
    </div>
  );
};
