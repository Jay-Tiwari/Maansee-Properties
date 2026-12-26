import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Info, RotateCcw, ArrowRight, SearchX } from 'lucide-react';
import {
  FILTER_TABS,
  type FilterTab,
  type LocationFilter,
  type PurposeFilter,
} from '../../data/categories';
import { DEMO_PROPERTIES, type PropertyListing } from '../../data/properties';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { RevealOnScroll } from '../ui/RevealOnScroll';

interface FeaturedPropertiesProps {
  activeTab: FilterTab;
  purposeFilter: PurposeFilter;
  locationFilter: LocationFilter;
  onTabChange: (tab: FilterTab) => void;
  onResetFilters: () => void;
  onViewDetails: (property: PropertyListing) => void;
  onEnquireProperty: (property: PropertyListing) => void;
  onCustomRequest: () => void;
}

export const FeaturedProperties: React.FC<FeaturedPropertiesProps> = ({
  activeTab,
  purposeFilter,
  locationFilter,
  onTabChange,
  onResetFilters,
  onViewDetails,
  onEnquireProperty,
  onCustomRequest,
}) => {
  const [isFiltering, setIsFiltering] = useState(false);

  // Brief tasteful skeleton transition when filters change
  useEffect(() => {
    setIsFiltering(true);
    const t = window.setTimeout(() => setIsFiltering(false), 220);
    return () => window.clearTimeout(t);
  }, [activeTab, purposeFilter, locationFilter]);

  const filtered = DEMO_PROPERTIES.filter((item) => {
    const matchTab = activeTab === 'All' || item.filterGroup === activeTab;
    const matchPurpose = purposeFilter === 'All' || item.purpose === purposeFilter;
    const matchLocation =
      locationFilter === 'All Locations' || item.locationKey === locationFilter;
    return matchTab && matchPurpose && matchLocation;
  });

  const hasActiveFilters =
    activeTab !== 'All' ||
    purposeFilter !== 'All' ||
    locationFilter !== 'All Locations';

  return (
    <section id="properties" className="py-16 md:py-24 lg:py-28 bg-white scroll-mt-[76px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.12em] text-[#C5973B] mb-2.5">
              Featured Listings
            </span>
            <h2
              className="font-bold text-[#111827] tracking-[-0.015em] leading-[1.2]"
              style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)' }}
            >
              Explore Property Opportunities
            </h2>

            {/* Demo data disclaimer badge */}
            <div className="mt-4 inline-flex items-start gap-2 rounded-lg bg-[#FCF7EA] border border-[#C5973B]/35 px-3.5 py-2 text-xs sm:text-[13px] text-[#7A5715]">
              <Info className="w-4 h-4 text-[#C5973B] shrink-0 mt-0.5" />
              <span>
                Note: Sample listings shown below are illustrative demo entries. Contact
                us directly for current verified inventory.
              </span>
            </div>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F513D] hover:text-[#093A2B] self-start md:self-end cursor-pointer shrink-0"
            >
              <RotateCcw className="w-4 h-4" />
              Reset Filters
            </button>
          )}
        </RevealOnScroll>

        {/* Active extra filter chips from Hero search */}
        {(purposeFilter !== 'All' || locationFilter !== 'All Locations') && (
          <div className="mt-5 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-[#6B7280] font-medium">Active search filters:</span>
            {purposeFilter !== 'All' && (
              <Badge variant="primary">Purpose: {purposeFilter}</Badge>
            )}
            {locationFilter !== 'All Locations' && (
              <Badge variant="primary">Location: {locationFilter}</Badge>
            )}
          </div>
        )}

        {/* Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter properties by category"
          className="mt-8 flex flex-wrap items-center gap-2 pb-2"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onTabChange(tab)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer border ${
                  isActive
                    ? 'bg-[#0F513D] text-white border-[#0F513D] shadow-xs'
                    : 'bg-[#F7F8FA] text-[#4B5563] border-[#E5E7EB] hover:border-[#0F513D]/50 hover:text-[#0F513D]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Loading Skeleton State */}
        {isFiltering ? (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {[0, 1, 2].map((n) => (
              <div
                key={n}
                className="rounded-xl border border-[#E5E7EB] overflow-hidden bg-white"
              >
                <div className="aspect-[4/3] w-full skeleton-shimmer" />
                <div className="p-6 space-y-3">
                  <div className="h-3 w-24 rounded skeleton-shimmer" />
                  <div className="h-5 w-3/4 rounded skeleton-shimmer" />
                  <div className="h-4 w-1/2 rounded skeleton-shimmer" />
                  <div className="h-10 w-full rounded skeleton-shimmer mt-4" />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          /* Empty State */
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-10 rounded-xl border border-[#E5E7EB] bg-[#F7F8FA] p-10 sm:p-14 text-center max-w-xl mx-auto"
          >
            <div className="w-12 h-12 rounded-full bg-white border border-[#E5E7EB] flex items-center justify-center mx-auto mb-4">
              <SearchX className="w-6 h-6 text-[#6B7280]" />
            </div>
            <h3 className="text-lg font-semibold text-[#111827]">
              No sample listings match these filters
            </h3>
            <p className="mt-2 text-sm text-[#4B5563] leading-relaxed">
              Our live inventory changes frequently. Reset your filters or send us your
              exact requirement and we will assist you directly.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button variant="primary" size="md" onClick={onResetFilters}>
                <RotateCcw className="w-4 h-4" />
                Reset Filters
              </Button>
              <Button variant="outline" size="md" onClick={onCustomRequest}>
                Request Custom Property
              </Button>
            </div>
          </motion.div>
        ) : (
          /* Property Cards Grid */
          <motion.div
            layout
            className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((property) => (
                <motion.article
                  key={property.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex flex-col bg-white rounded-xl border border-[#E5E7EB] overflow-hidden card-hover-shadow"
                >
                  {/* Image */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
                    <img
                      src={property.image}
                      alt={property.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3">
                      <Badge variant={property.badgeLabel === 'For Sale' ? 'sale' : 'll'}>
                        {property.badgeLabel}
                      </Badge>
                    </div>
                    <div className="absolute top-3 right-3">
                      <Badge variant="demo">Demo Listing</Badge>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="flex-1 flex flex-col p-6">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#C5973B]">
                      {property.category}
                    </span>
                    <h3 className="mt-1.5 text-lg font-semibold text-[#111827] leading-snug">
                      {property.title}
                    </h3>

                    <div className="mt-2 flex items-center gap-1.5 text-sm text-[#4B5563]">
                      <MapPin className="w-4 h-4 text-[#0F513D] shrink-0" />
                      <span className="truncate">{property.location}</span>
                    </div>

                    <div className="mt-4 flex items-baseline justify-between gap-2 pb-4 border-b border-[#E5E7EB]">
                      <span className="text-base font-bold text-[#0F513D]">
                        {property.priceLabel}
                      </span>
                      <span className="text-xs text-[#6B7280] font-medium">
                        {property.configuration}
                      </span>
                    </div>

                    <p className="mt-4 text-sm text-[#4B5563] leading-relaxed line-clamp-2 flex-1">
                      {property.summary}
                    </p>

                    {/* Actions */}
                    <div className="mt-5 grid grid-cols-2 gap-2.5">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onViewDetails(property)}
                      >
                        View Details
                      </Button>
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => onEnquireProperty(property)}
                      >
                        Enquire Now
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                      </Button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
};
