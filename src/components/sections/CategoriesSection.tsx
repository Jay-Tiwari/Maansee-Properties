import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PROPERTY_CATEGORIES, type FilterTab } from '../../data/categories';
import { RevealOnScroll } from '../ui/RevealOnScroll';

interface CategoriesSectionProps {
  onSelectCategory: (filterGroup: FilterTab) => void;
}

export const CategoriesSection: React.FC<CategoriesSectionProps> = ({
  onSelectCategory,
}) => {
  return (
    <section id="services" className="py-16 md:py-24 lg:py-28 bg-white scroll-mt-[76px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="max-w-2xl">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.12em] text-[#C5973B] mb-2.5">
            Our Expertise
          </span>
          <h2
            className="font-bold text-[#111827] tracking-[-0.015em] leading-[1.2]"
            style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)' }}
          >
            Comprehensive Property Solutions
          </h2>
          <p className="mt-3 text-base text-[#4B5563] leading-relaxed">
            Sale, purchase, and Leave &amp; License consultancy across Mira Road (East)
            tailored to homeowners, investors, and businesses.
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
          className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
        >
          {PROPERTY_CATEGORIES.map((category) => (
            <motion.button
              key={category.id}
              type="button"
              onClick={() => onSelectCategory(category.filterGroup as FilterTab)}
              variants={{
                hidden: { opacity: 0, y: 22 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              className="group text-left flex flex-col bg-white rounded-xl border border-[#E5E7EB] overflow-hidden card-hover-shadow cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F513D]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100">
                <img
                  src={category.image}
                  alt={category.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1D17]/30 via-transparent to-transparent" />
              </div>

              <div className="flex-1 flex flex-col p-6">
                <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0F513D]">
                  {category.shortLabel}
                </span>
                <h3 className="mt-1.5 text-xl font-semibold text-[#111827] group-hover:text-[#0F513D] transition-colors">
                  {category.title}
                </h3>
                <p className="mt-2 text-sm text-[#4B5563] leading-relaxed flex-1">
                  {category.description}
                </p>
                <div className="mt-5 pt-4 border-t border-[#E5E7EB] flex items-center gap-1.5 text-sm font-semibold text-[#0F513D]">
                  <span>View Listings</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
