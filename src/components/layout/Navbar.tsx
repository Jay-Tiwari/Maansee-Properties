import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, MessageCircle, ShieldCheck } from 'lucide-react';
import { BrandLogo } from '../ui/BrandLogo';
import { Button } from '../ui/Button';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../../config/businessInfo';

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About Us', href: '#about' },
  // { id: 'properties', label: 'Properties', href: '#properties' },
  { id: 'services', label: 'Our Services', href: '#services' },
  { id: 'contact', label: 'Contact Us', href: '#contact' },
] as const;

interface NavbarProps {
  onEnquireClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onEnquireClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const scrollToSection = (href: string) => {
    setMobileOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 h-[76px] transition-all duration-300 ${
          scrolled
            ? 'bg-white/97 backdrop-blur-md border-b border-[#E5E7EB] shadow-[0_2px_16px_-4px_rgba(10,29,23,0.06)]'
            : 'bg-gradient-to-b from-[#0A1D17]/75 to-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Left: Official Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#home');
            }}
            className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5973B] rounded-md"
            aria-label="MAANSEE PROPERTIES Home"
          >
            <BrandLogo variant={scrolled ? 'dark' : 'light'} size="md" />
          </a>

          {/* Center: Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1"
            onMouseLeave={() => setHoveredId(null)}
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              const isHighlighted = hoveredId ? hoveredId === link.id : isActive;

              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.href);
                  }}
                  onMouseEnter={() => setHoveredId(link.id)}
                  className={`relative px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-200 ${
                    scrolled
                      ? isHighlighted
                        ? 'text-[#0F513D]'
                        : 'text-[#374151] hover:text-[#0F513D]'
                      : isHighlighted
                      ? 'text-white'
                      : 'text-white/85 hover:text-white'
                  }`}
                >
                  {link.label}
                  {isHighlighted && (
                    <motion.span
                      layoutId="nav-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className={`absolute left-4 right-4 -bottom-0.5 h-[2px] rounded-full ${
                        scrolled ? 'bg-[#0F513D]' : 'bg-[#C5973B]'
                      }`}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right: Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <Button
              variant={scrolled ? 'primary' : 'gold'}
              size="sm"
              onClick={onEnquireClick}
              className="px-5 py-2.5 min-h-[42px]"
            >
              Enquire Now
            </Button>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg transition-colors cursor-pointer ${
              scrolled
                ? 'text-[#111827] hover:bg-gray-100'
                : 'text-white hover:bg-white/15'
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Slide-Over Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[60] bg-[#0A1D17]/60 backdrop-blur-[2px] lg:hidden"
            />
            <motion.aside
              key="mobile-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              aria-label="Mobile Navigation"
              className="fixed top-0 right-0 bottom-0 z-[70] w-[85%] max-w-[340px] bg-white shadow-2xl flex flex-col lg:hidden"
            >
              <div className="flex items-center justify-between px-5 h-[76px] border-b border-[#E5E7EB]">
                <BrandLogo variant="dark" size="sm" />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#111827] hover:bg-gray-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="px-5 py-4 bg-[#FCF7EA] border-b border-[#C5973B]/20 flex items-center gap-2 text-xs font-semibold text-[#8C661A]">
                <ShieldCheck className="w-4 h-4 text-[#C5973B] shrink-0" />
                <span>RERA Registered • {BUSINESS_INFO.reraNumber}</span>
              </div>

              <nav className="flex-1 overflow-y-auto px-4 py-5 space-y-1">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(link.href);
                      }}
                      className={`flex items-center justify-between px-4 py-3.5 rounded-lg text-[15px] font-medium transition-colors ${
                        isActive
                          ? 'bg-[#EDF5F2] text-[#0F513D] font-semibold'
                          : 'text-[#111827] hover:bg-gray-50'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C5973B]" />
                      )}
                    </a>
                  );
                })}
              </nav>

              <div className="p-5 border-t border-[#E5E7EB] space-y-3 bg-[#F7F8FA]">
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={BUSINESS_INFO.telHref}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[46px] rounded-lg border border-[#E5E7EB] bg-white text-sm font-medium text-[#111827] hover:border-[#0F513D] hover:text-[#0F513D] transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    Call
                  </a>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 min-h-[46px] rounded-lg bg-[#16A34A] text-sm font-medium text-white hover:bg-[#15803D] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp
                  </a>
                </div>
                <Button
                  variant="primary"
                  size="md"
                  className="w-full"
                  onClick={() => {
                    setMobileOpen(false);
                    onEnquireClick();
                  }}
                >
                  Enquire Now
                </Button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
