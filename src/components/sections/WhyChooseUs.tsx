import React from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Compass,
  MapPinned,
  UserCheck,
  Handshake,
} from 'lucide-react';
import { RevealOnScroll } from '../ui/RevealOnScroll';
import { BUSINESS_INFO } from '../../config/businessInfo';

const REASONS = [
  {
    icon: ShieldCheck,
    title: 'Transparent Dealings',
    description:
      'Clear communication on terms, documentation, and property details with no guesswork.',
  },
  {
    icon: Compass,
    title: 'Dedicated Property Assistance',
    description:
      'Guided shortlisting, site visits, and requirement matching aligned to your priorities.',
  },
  {
    icon: MapPinned,
    title: 'Local Market Understanding',
    description:
      'Practical insight into Mira Road (East) and nearby Thane neighbourhoods.',
  },
  {
    icon: UserCheck,
    title: 'Personalized Consultation',
    description: `One-on-one attention from ${BUSINESS_INFO.owner} tailored to your budget and purpose.`,
  },
  {
    icon: Handshake,
    title: 'End-to-End Support',
    description:
      'Assistance from initial inquiry through final handover and Leave & License formalities.',
  },
];

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-[#0A1D17] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="text-center max-w-2xl mx-auto">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.12em] text-[#E6C577] mb-2.5">
            Why Choose Us
          </span>
          <h2
            className="font-bold text-white tracking-[-0.015em] leading-[1.2]"
            style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.6rem)' }}
          >
            Built on Clarity &amp; Trust
          </h2>
          <p className="mt-3 text-base text-gray-300 leading-relaxed">
            A straightforward, service-first approach designed to make every sale, purchase,
            and leasing decision smoother.
          </p>
        </RevealOnScroll>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 'some' }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
          className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5"
        >
          {REASONS.map((reason) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
                className="rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#C5973B]/50 p-6 transition-colors duration-200 flex flex-col"
              >
                <div className="w-11 h-11 rounded-full bg-[#C5973B]/15 border border-[#C5973B]/35 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-[#E6C577]" />
                </div>
                <h3 className="text-base font-semibold text-white leading-snug">
                  {reason.title}
                </h3>
                <p className="mt-2 text-sm text-gray-300/85 leading-relaxed">
                  {reason.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
