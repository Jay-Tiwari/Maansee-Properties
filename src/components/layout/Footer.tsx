import React from 'react';
import { Phone, Mail, MapPin, ShieldCheck, User } from 'lucide-react';
import { BrandLogo } from '../ui/BrandLogo';
import { BUSINESS_INFO } from '../../config/businessInfo';
import { PROPERTY_CATEGORIES, type FilterTab } from '../../data/categories';

interface FooterProps {
  onSelectCategory: (filterGroup: FilterTab) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectCategory }) => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="bg-[#0A1D17] text-gray-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <BrandLogo variant="light" size="lg" />
            <p className="text-sm text-gray-300/85 leading-relaxed max-w-xs">
              Dedicated real estate consultancy in Mira Road (East), Thane for residential,
              commercial, industrial, plot, and Leave &amp; License requirements.
            </p>
            <p className="text-xs text-[#C5973B]/90 tracking-wide">
              {BUSINESS_INFO.devanagariName}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/8 border border-[#C5973B]/40 px-3.5 py-1.5 text-xs font-semibold text-[#E6C577]">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>RERA No. {BUSINESS_INFO.reraNumber}</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-white mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm">
              {[
                { label: 'Home', id: 'home' },
                { label: 'About Us', id: 'about' },
                // { label: 'Properties', id: 'properties' },
                { label: 'Our Services', id: 'services' },
                { label: 'Contact Us', id: 'contact' },
              ].map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(item.id);
                    }}
                    className="text-gray-300/85 hover:text-[#E6C577] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Property Categories */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-white mb-5">
              Property Categories
            </h3>
            <ul className="space-y-3 text-sm">
              {PROPERTY_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat.filterGroup as FilterTab)}
                    className="text-left text-gray-300/85 hover:text-[#E6C577] transition-colors cursor-pointer"
                  >
                    {cat.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-white mb-5">
              Contact Info
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-2.5">
                <User className="w-4 h-4 text-[#C5973B] shrink-0 mt-0.5" />
                <span className="text-white font-medium">{BUSINESS_INFO.owner}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#C5973B] shrink-0 mt-0.5" />
                <a
                  href={BUSINESS_INFO.telHref}
                  className="text-gray-300/90 hover:text-[#E6C577] transition-colors"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#C5973B] shrink-0 mt-0.5" />
                <a
                  href={BUSINESS_INFO.mailtoHref}
                  className="text-gray-300/90 hover:text-[#E6C577] transition-colors break-all"
                >
                  {BUSINESS_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C5973B] shrink-0 mt-0.5" />
                <span className="text-gray-300/85 leading-relaxed">
                  {BUSINESS_INFO.fullAddress}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-[#071511]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-400">
          <p>© 2026 {BUSINESS_INFO.name}. All rights reserved.</p>
          <p>
            RERA Registered Real Estate Consultancy (No.{' '}
            <span className="text-[#E6C577] font-medium">{BUSINESS_INFO.reraNumber}</span>)
          </p>
        </div>
      </div>
    </footer>
  );
};
