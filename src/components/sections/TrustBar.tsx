import React from 'react';
import { ShieldCheck, FileCheck2, MapPin, UserCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../../config/businessInfo';
import { RevealOnScroll } from '../ui/RevealOnScroll';

const PILLARS = [
  {
    icon: ShieldCheck,
    title: 'RERA Registered',
    subtitle: `Reg. No. ${BUSINESS_INFO.reraNumber}`,
  },
  {
    icon: FileCheck2,
    title: 'Sale & Purchase',
    subtitle: 'End-to-end transaction support',
  },
  {
    icon: MapPin,
    title: 'Local Market Focus',
    subtitle: 'Mira Road (East) & Thane',
  },
  {
    icon: UserCheck,
    title: 'Direct Consultation',
    subtitle: 'Personalized property guidance',
  },
];

export const TrustBar: React.FC = () => {
  return (
    <section
      aria-label="Trust and Credibility"
      className="bg-[#F7F8FA] border-b border-[#E5E7EB] py-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-6 lg:gap-0 lg:divide-x lg:divide-[#E5E7EB]">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <RevealOnScroll
                key={pillar.title}
                delay={idx * 0.06}
                className="flex flex-col sm:flex-row items-center sm:items-start lg:justify-center text-center sm:text-left gap-3.5 lg:px-6"
              >
                <div className="w-11 h-11 rounded-full bg-[#EDF5F2] border border-[#0F513D]/15 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[#0F513D]" />
                </div>
                <div>
                  <h2 className="text-sm sm:text-[15px] font-semibold text-[#111827] leading-snug">
                    {pillar.title}
                  </h2>
                  <p className="mt-0.5 text-xs sm:text-[13px] text-[#4B5563]">
                    {pillar.subtitle}
                  </p>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
};
