import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { BUSINESS_INFO } from '../../config/businessInfo';

interface HeroSectionProps {
  onExploreClick: () => void;
  onContactClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreClick,
  onContactClick,
}) => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex flex-col justify-center min-h-[85vh] bg-[#0A1D17] pt-[76px]"
    >
      {/* Background Photo with Parallax */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.img
          style={{ y: bgY }}
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=85"
          alt="Modern luxury residential architecture in twilight"
          className="w-full h-[115%] -top-[5%] relative object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(10, 29, 23, 0.90) 0%, rgba(10, 29, 23, 0.72) 52%, rgba(10, 29, 23, 0.45) 100%)',
          }}
        />
      </div>

      {/* Main Content Stack */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex flex-col justify-center py-16 sm:py-24 lg:py-28">
        <div className="max-w-3xl">
          {/* Trust Eyebrow Badge */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 rounded-full bg-[#0A1D17]/75 border border-white/20 px-4 py-1.5 backdrop-blur-sm mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#C5973B]" />
            <span className="text-xs sm:text-[13px] font-medium text-white/95 tracking-wide">
              RERA Registered Consultancy • {BUSINESS_INFO.reraNumber}
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="font-bold text-white tracking-[-0.02em] leading-[1.1]"
            style={{ fontSize: 'clamp(2.25rem, 5vw, 4rem)' }}
          >
            Trusted Property Solutions in{' '}
            <span className="text-[#E6C577]">Mira Road</span> &amp; Beyond
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 text-base sm:text-lg text-white/85 leading-relaxed max-w-[60ch]"
          >
            Dedicated real estate consultancy for Residential Flats, Commercial Shops,
            Industrial Galas, Plots, and Leave &amp; License properties.
          </motion.p>

          {/* CTA Row */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
          >
            <Button variant="gold" size="lg" onClick={onExploreClick}>
              Explore Properties
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Button>
            <Button variant="outlineLight" size="lg" onClick={onContactClick}>
              Contact Us
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
