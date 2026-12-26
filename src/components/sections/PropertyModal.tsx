import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  MapPin,
  Maximize2,
  Home,
  CheckCircle2,
  MessageCircle,
  ArrowRight,
  Info,
} from 'lucide-react';
import type { PropertyListing } from '../../data/properties';
import { buildWhatsAppUrl } from '../../config/businessInfo';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

interface PropertyModalProps {
  property: PropertyListing | null;
  onClose: () => void;
  onEnquire: (property: PropertyListing) => void;
}

export const PropertyModal: React.FC<PropertyModalProps> = ({
  property,
  onClose,
  onEnquire,
}) => {
  useEffect(() => {
    if (!property) return;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [property, onClose]);

  return (
    <AnimatePresence>
      {property && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="property-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0A1D17]/70 backdrop-blur-[2px]"
          />

          {/* Modal Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl border border-[#E5E7EB]"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close property details"
              className="absolute top-3.5 right-3.5 z-20 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/95 text-[#111827] shadow-md hover:bg-[#0F513D] hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Image Header */}
            <div className="relative aspect-[16/9] w-full bg-gray-100">
              <img
                src={property.image}
                alt={property.imageAlt}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                <Badge variant={property.badgeLabel === 'For Sale' ? 'sale' : 'll'}>
                  {property.badgeLabel}
                </Badge>
                <Badge variant="demo">Demo Listing</Badge>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#C5973B]">
                {property.category}
              </span>
              <h3
                id="property-modal-title"
                className="mt-1.5 text-2xl font-bold text-[#111827] leading-tight"
              >
                {property.title}
              </h3>

              <div className="mt-2.5 flex items-center gap-1.5 text-sm text-[#4B5563]">
                <MapPin className="w-4 h-4 text-[#0F513D] shrink-0" />
                <span>{property.location}</span>
              </div>

              {/* Spec Strip */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-xl bg-[#F7F8FA] border border-[#E5E7EB] p-4">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#6B7280] font-semibold">
                    Pricing
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#0F513D]">
                    {property.priceLabel}
                  </p>
                </div>
                <div className="flex items-start gap-2 sm:border-l sm:border-[#E5E7EB] sm:pl-3">
                  <Maximize2 className="w-4 h-4 text-[#0F513D] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#6B7280] font-semibold">
                      Indicative Area
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#111827]">
                      {property.areaLabel}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2 sm:border-l sm:border-[#E5E7EB] sm:pl-3">
                  <Home className="w-4 h-4 text-[#0F513D] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#6B7280] font-semibold">
                      Configuration
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#111827]">
                      {property.configuration}
                    </p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="mt-6 text-sm sm:text-[15px] text-[#4B5563] leading-relaxed">
                {property.description}
              </p>

              {/* Highlights */}
              <div className="mt-6">
                <h4 className="text-sm font-semibold text-[#111827] mb-3">
                  Key Highlights
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {property.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm text-[#374151]">
                      <CheckCircle2 className="w-4 h-4 text-[#0F513D] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Illustrative Disclaimer */}
              <div className="mt-6 flex items-start gap-2 rounded-lg bg-[#FCF7EA] border border-[#C5973B]/35 px-3.5 py-2.5 text-xs text-[#7A5715]">
                <Info className="w-4 h-4 text-[#C5973B] shrink-0 mt-0.5" />
                <span>
                  This is an illustrative demo entry. Please contact MAANSEE PROPERTIES for
                  currently available verified options and exact pricing.
                </span>
              </div>

              {/* Actions */}
              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <Button
                  variant="primary"
                  size="md"
                  className="flex-1"
                  onClick={() => {
                    onClose();
                    onEnquire(property);
                  }}
                >
                  Enquire About This Property
                  <ArrowRight className="w-4 h-4" />
                </Button>
                <a
                  href={buildWhatsAppUrl(
                    `Hello MAANSEE PROPERTIES, I am interested in similar properties to "${property.title}" (${property.category}) near ${property.location}. Please share available verified options.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white font-medium text-sm sm:text-[15px] px-5 py-2.5 min-h-[44px] transition-colors flex-1"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Enquiry
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
