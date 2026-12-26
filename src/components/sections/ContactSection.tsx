import React, { useEffect, useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  User,
  MessageCircle,
  Send,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../../config/businessInfo';
import { Button } from '../ui/Button';
import { RevealOnScroll } from '../ui/RevealOnScroll';

export interface PrefilledEnquiry {
  propertyType?: string;
  purpose?: string;
  message?: string;
  nonce: number;
}

interface ContactSectionProps {
  prefilled: PrefilledEnquiry | null;
}

const PROPERTY_TYPE_OPTIONS = [
  'Residential Flat',
  'Commercial Shop',
  'Industrial Gala',
  'Residential Plot',
  'Commercial Plot',
  'Leave & License (L.L. Basis)',
  'General Property Enquiry',
];

const PURPOSE_OPTIONS = ['Buy', 'Sell', 'Leave & License / Rent'];

export const ContactSection: React.FC<ContactSectionProps> = ({ prefilled }) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [propertyType, setPropertyType] = useState(PROPERTY_TYPE_OPTIONS[0]);
  const [purpose, setPurpose] = useState(PURPOSE_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ fullName?: string; phone?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!prefilled) return;
    if (prefilled.propertyType) {
      const match = PROPERTY_TYPE_OPTIONS.find((opt) =>
        opt.toLowerCase().includes(prefilled.propertyType!.toLowerCase().split(' ')[0])
      );
      if (match) setPropertyType(match);
    }
    if (prefilled.purpose) {
      setPurpose(prefilled.purpose);
    }
    if (prefilled.message) {
      setMessage(prefilled.message);
    }
    setSubmitted(false);
  }, [prefilled]);

  const validate = () => {
    const next: { fullName?: string; phone?: string } = {};
    if (!fullName.trim()) {
      next.fullName = 'Please enter your full name.';
    }
    const digits = phone.replace(/\D/g, '');
    const indianMobileValid =
      /^[6-9]\d{9}$/.test(digits) || /^91[6-9]\d{9}$/.test(digits);
    if (!digits) {
      next.phone = 'Please enter your phone number.';
    } else if (!indianMobileValid) {
      next.phone = 'Please enter a valid 10-digit Indian mobile number.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildInquiryMessage = () => {
    const name = fullName.trim();
    const num = phone.trim();
    const extra = message.trim();
    const base = `Hello MAANSEE PROPERTIES, I am ${name} (${num}) and I am looking to ${purpose} — ${propertyType}.`;
    return extra ? `${base} ${extra}` : base;
  };

  const whatsappInquiryHref = buildWhatsAppUrl(buildInquiryMessage());
  const mailtoInquiryHref = `mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(
    `Property Inquiry: ${propertyType} (${purpose}) - ${fullName.trim()}`
  )}&body=${encodeURIComponent(buildInquiryMessage())}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const handleEdit = () => {
    setSubmitted(false);
  };

  return (
    <section id="contact" className="py-16 md:py-24 lg:py-28 bg-[#F7F8FA] scroll-mt-[76px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="max-w-2xl mb-12">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.12em] text-[#C5973B] mb-2.5">
            Get In Touch
          </span>
          <h2
            className="font-bold text-[#111827] tracking-[-0.015em] leading-[1.2]"
            style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)' }}
          >
            Contact {BUSINESS_INFO.name}
          </h2>
          <p className="mt-3 text-base text-[#4B5563] leading-relaxed">
            Call us directly, visit our office near Vijay Park, or send your requirement on
            WhatsApp or email for a prompt response.
          </p>
        </RevealOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Left Column: Business Info Card */}
          <RevealOnScroll className="lg:col-span-5 flex flex-col">
            <div className="flex-1 rounded-xl bg-[#0A1D17] text-white p-7 sm:p-9 flex flex-col justify-between shadow-lg">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-[#C5973B]/40 px-3.5 py-1.5 text-xs font-semibold text-[#E6C577] mb-6">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>RERA Reg. {BUSINESS_INFO.reraNumber}</span>
                </div>

                <h3 className="text-2xl font-bold text-white leading-snug">
                  Direct Property Consultation
                </h3>
                <p className="mt-2 text-sm text-gray-300/85 leading-relaxed">
                  Speak with us regarding current verified inventory, site visits, or listing
                  your property.
                </p>

                <ul className="mt-8 space-y-5 text-sm">
                  <li className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-lg bg-white/8 border border-white/10 flex items-center justify-center shrink-0">
                      <User className="w-4 h-4 text-[#E6C577]" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-gray-400">
                        Contact Person
                      </p>
                      <p className="mt-0.5 text-base font-semibold text-white">
                        {BUSINESS_INFO.owner}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-lg bg-white/8 border border-white/10 flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4 text-[#E6C577]" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-gray-400">
                        Phone Number
                      </p>
                      <a
                        href={BUSINESS_INFO.telHref}
                        className="mt-0.5 inline-block text-base font-semibold text-white hover:text-[#E6C577] transition-colors"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-lg bg-white/8 border border-white/10 flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4 text-[#E6C577]" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-gray-400">
                        Email Address
                      </p>
                      <a
                        href={BUSINESS_INFO.mailtoHref}
                        className="mt-0.5 inline-block text-sm sm:text-[15px] font-medium text-white hover:text-[#E6C577] transition-colors break-all"
                      >
                        {BUSINESS_INFO.email}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-lg bg-white/8 border border-white/10 flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 text-[#E6C577]" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-gray-400">
                        Office Address
                      </p>
                      <p className="mt-0.5 text-sm text-gray-200 leading-relaxed">
                        <span className="font-semibold text-[#E6C577]">
                          {BUSINESS_INFO.shopNumber}
                        </span>
                        , {BUSINESS_INFO.addressRest}
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="mt-9 pt-6 border-t border-white/10">
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#C5973B] hover:bg-[#A67C29] text-[#0A1D17] hover:text-white font-semibold text-sm sm:text-[15px] px-5 py-3.5 min-h-[50px] transition-colors shadow-sm"
                >
                  <MapPin className="w-5 h-5" />
                  Get Directions on Google Maps
                </a>
              </div>
            </div>
          </RevealOnScroll>

          {/* Right Column: Interactive Enquiry Form (Mahalaxmi-style WhatsApp / Email dispatch) */}
          <RevealOnScroll delay={0.1} className="lg:col-span-7">
            <div className="h-full rounded-xl bg-white border border-[#E5E7EB] p-7 sm:p-9 shadow-sm flex flex-col">
              {submitted ? (
                <div className="flex flex-1 min-h-[360px] flex-col items-center justify-center text-center py-6">
                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#EDF5F2] text-[#0F513D] border border-[#0F513D]/15">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#111827]">
                    Ready to Send, {fullName.trim() || 'Friend'}!
                  </h3>
                  <p className="mt-3 max-w-md text-sm sm:text-[15px] text-[#4B5563] leading-relaxed">
                    Choose WhatsApp or Email below to send your pre-filled inquiry for{' '}
                    <span className="font-semibold text-[#0F513D]">
                      {propertyType} ({purpose})
                    </span>{' '}
                    directly to {BUSINESS_INFO.name}.
                  </p>
                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={whatsappInquiryHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm px-6 py-3 min-h-[46px] shadow-sm transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send on WhatsApp
                    </a>
                    <a
                      href={mailtoInquiryHref}
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F513D] hover:bg-[#093A2B] text-white font-semibold text-sm px-6 py-3 min-h-[46px] shadow-sm transition-colors"
                    >
                      <Mail className="h-4 w-4" />
                      Send via Email
                    </a>
                    <Button variant="outline" size="md" onClick={handleEdit}>
                      Edit Inquiry
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <div>
                    <h3 className="text-xl font-bold text-[#111827]">
                      Request a Callback
                    </h3>
                    <p className="mt-1.5 text-sm text-[#4B5563]">
                      Fill in your details below and send directly via WhatsApp or email — or
                      call us on{' '}
                      <a
                        href={BUSINESS_INFO.telHref}
                        className="font-semibold text-[#0F513D] underline decoration-[#C5973B] underline-offset-2 hover:text-[#093A2B]"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                      .
                    </p>
                  </div>

                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="mt-6 flex flex-1 flex-col gap-5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Full Name */}
                      <div>
                        <label
                          htmlFor="enquiry-name"
                          className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#374151] mb-1.5"
                        >
                          Your Name <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="enquiry-name"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => {
                            setFullName(e.target.value);
                            if (errors.fullName)
                              setErrors((p) => ({ ...p, fullName: undefined }));
                          }}
                          placeholder="e.g., Rahul Sharma"
                          className={`w-full min-h-[46px] rounded-lg border px-3.5 text-sm text-[#111827] bg-white focus:outline-none focus:ring-2 transition-colors ${
                            errors.fullName
                              ? 'border-red-400 focus:ring-red-200'
                              : 'border-[#E5E7EB] focus:border-[#0F513D] focus:ring-[#0F513D]/15'
                          }`}
                        />
                        {errors.fullName && (
                          <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                        )}
                      </div>

                      {/* Phone Number */}
                      <div>
                        <label
                          htmlFor="enquiry-phone"
                          className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#374151] mb-1.5"
                        >
                          Phone Number <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="enquiry-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            if (errors.phone)
                              setErrors((p) => ({ ...p, phone: undefined }));
                          }}
                          placeholder="e.g., 98XXXXXXXX"
                          className={`w-full min-h-[46px] rounded-lg border px-3.5 text-sm text-[#111827] bg-white focus:outline-none focus:ring-2 transition-colors ${
                            errors.phone
                              ? 'border-red-400 focus:ring-red-200'
                              : 'border-[#E5E7EB] focus:border-[#0F513D] focus:ring-[#0F513D]/15'
                          }`}
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Property Category */}
                      <div>
                        <label
                          htmlFor="enquiry-type"
                          className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#374151] mb-1.5"
                        >
                          Property Category
                        </label>
                        <select
                          id="enquiry-type"
                          value={propertyType}
                          onChange={(e) => setPropertyType(e.target.value)}
                          className="w-full min-h-[46px] rounded-lg border border-[#E5E7EB] px-3.5 text-sm text-[#111827] bg-white focus:border-[#0F513D] focus:outline-none focus:ring-2 focus:ring-[#0F513D]/15 transition-colors"
                        >
                          {PROPERTY_TYPE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Purpose */}
                      <div>
                        <label
                          htmlFor="enquiry-purpose"
                          className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#374151] mb-1.5"
                        >
                          Purpose
                        </label>
                        <select
                          id="enquiry-purpose"
                          value={purpose}
                          onChange={(e) => setPurpose(e.target.value)}
                          className="w-full min-h-[46px] rounded-lg border border-[#E5E7EB] px-3.5 text-sm text-[#111827] bg-white focus:border-[#0F513D] focus:outline-none focus:ring-2 focus:ring-[#0F513D]/15 transition-colors"
                        >
                          {PURPOSE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Message */}
                    <div className="flex flex-1 flex-col">
                      <label
                        htmlFor="enquiry-message"
                        className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#374151] mb-1.5"
                      >
                        Brief Message
                      </label>
                      <textarea
                        id="enquiry-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about your preferred location, configuration, or budget..."
                        className="min-h-[120px] w-full flex-1 rounded-lg border border-[#E5E7EB] px-3.5 py-3 text-sm text-[#111827] bg-white focus:border-[#0F513D] focus:outline-none focus:ring-2 focus:ring-[#0F513D]/15 transition-colors resize-none"
                      />
                    </div>

                    <Button type="submit" variant="primary" size="lg" className="w-full">
                      <Send className="w-4 h-4" />
                      Continue to Send Inquiry
                    </Button>
                  </form>

                  {/* 3-Step Footer Strip Inside Form Card */}
                  <div className="mt-6 grid grid-cols-1 gap-3 border-t border-[#E5E7EB] pt-5 sm:grid-cols-3">
                    <div className="rounded-lg bg-[#F7F8FA] px-3.5 py-2.5 border border-[#E5E7EB]">
                      <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#C5973B]">
                        Step 1
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-[#111827]">
                        Fill your details
                      </p>
                    </div>
                    <div className="rounded-lg bg-[#F7F8FA] px-3.5 py-2.5 border border-[#E5E7EB]">
                      <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#C5973B]">
                        Step 2
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-[#111827]">
                        Send via WhatsApp / Email
                      </p>
                    </div>
                    <div className="rounded-lg bg-[#F7F8FA] px-3.5 py-2.5 border border-[#E5E7EB]">
                      <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#C5973B]">
                        Step 3
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-[#111827]">
                        Get prompt callback
                      </p>
                    </div>
                  </div>
                </>
              )}
            </div>
          </RevealOnScroll>
        </div>

        {/* Embedded Google Map */}
        <RevealOnScroll className="mt-10 overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] px-5 py-4">
            <div className="flex items-start sm:items-center gap-2.5">
              <MapPin className="w-5 h-5 text-[#0F513D] shrink-0 mt-0.5 sm:mt-0" />
              <div>
                <h3 className="text-sm sm:text-[15px] font-bold text-[#111827]">
                  {BUSINESS_INFO.shortLocation} – 401107
                </h3>
                <p className="text-xs text-[#4B5563]">
                  {BUSINESS_INFO.shopNumber}, {BUSINESS_INFO.addressRest}
                </p>
              </div>
            </div>

            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F513D] hover:text-[#093A2B]"
            >
              Open in Google Maps
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <iframe
            title="MAANSEE PROPERTIES Office Location Map"
            src={BUSINESS_INFO.mapEmbedSrc}
            className="h-72 sm:h-80 w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </RevealOnScroll>
      </div>
    </section>
  );
};
