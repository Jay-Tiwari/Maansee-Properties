import React from 'react';
import { ShieldCheck, CheckCircle2, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../../config/businessInfo';
import { RevealOnScroll } from '../ui/RevealOnScroll';

const HIGHLIGHTS = [
  `Verified RERA-registered brokerage (${BUSINESS_INFO.reraNumber})`,
  'Dedicated support for both Buyers and Sellers',
  'Residential, Commercial, Industrial & Leave & License expertise',
  'Grounded local presence at Gaurav Galaxy Phase 1, Mira Road (East)',
];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-16 md:py-24 lg:py-28 bg-[#F7F8FA] scroll-mt-[76px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Asymmetric architectural collage + floating RERA card */}
          <RevealOnScroll className="lg:col-span-6 relative">
            <div className="grid grid-cols-12 gap-4 items-end">
              <div className="col-span-8 rounded-xl overflow-hidden shadow-md aspect-[4/5] bg-gray-200">
                <img
                  src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=80"
                  alt="Modern residential architecture reflecting quality real estate standards"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="col-span-4 space-y-4">
                <div className="rounded-xl overflow-hidden shadow-md aspect-[3/4] bg-gray-200">
                  <img
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=700&q=80"
                    alt="Contemporary commercial building facade"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-xl bg-[#0F513D] p-4 text-white hidden sm:block">
                  <MapPin className="w-5 h-5 text-[#E6C577] mb-2" />
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/75">
                    Based In
                  </p>
                  <p className="mt-0.5 text-sm font-semibold leading-snug">
                    Mira Road (East), Thane
                  </p>
                </div>
              </div>
            </div>

            {/* Floating gold-accented RERA card */}
            <div className="mt-5 sm:mt-0 sm:absolute sm:-bottom-6 sm:left-6 sm:right-auto bg-white rounded-xl border border-[#C5973B]/40 shadow-[0_14px_35px_-8px_rgba(10,29,23,0.16)] p-4 sm:p-5 flex items-center gap-3.5 max-w-xs">
              <div className="w-11 h-11 rounded-lg bg-[#FCF7EA] border border-[#C5973B]/30 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6 text-[#C5973B]" />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#8C661A]">
                  RERA Registered
                </p>
                <p className="text-base font-bold text-[#111827] tracking-wide">
                  {BUSINESS_INFO.reraNumber}
                </p>
              </div>
            </div>
          </RevealOnScroll>

          {/* Right: Authentic Brand Story */}
          <RevealOnScroll delay={0.1} className="lg:col-span-6 lg:pl-4">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.12em] text-[#C5973B] mb-2.5">
              About {BUSINESS_INFO.name}
            </span>
            <h2
              className="font-bold text-[#111827] tracking-[-0.015em] leading-[1.2]"
              style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.6rem)' }}
            >
              Grounded Guidance for Every Property Decision
            </h2>
            <p className="mt-2 text-sm font-medium text-[#0F513D]">
              {BUSINESS_INFO.devanagariName} • Mira Road (East), Thane
            </p>

            <p className="mt-5 text-base text-[#4B5563] leading-[1.7] max-w-[65ch]">
              Led by <span className="font-semibold text-[#111827]">{BUSINESS_INFO.owner}</span>,{' '}
              <span className="font-semibold text-[#111827]">{BUSINESS_INFO.name}</span> is a
              RERA-registered real estate agency and property consultancy committed to clear,
              dependable assistance in Mira Road (East), Thane.
            </p>
            <p className="mt-4 text-base text-[#4B5563] leading-[1.7] max-w-[65ch]">
              Whether you are purchasing a family flat, securing a commercial shopfront,
              exploring industrial galas or plots, or finalizing a Leave &amp; License agreement,
              we focus on practical local insight, transparent communication, and personalized
              attention from first inquiry through final handover.
            </p>

            <ul className="mt-7 space-y-3.5">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0F513D] shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-[15px] text-[#1F2937] font-medium">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
};
