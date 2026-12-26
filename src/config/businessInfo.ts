/**
 * Single source of truth for MAANSEE PROPERTIES business details.
 *
 * CRITICAL: The physical visiting card lists "Shop No. 3" while the
 * storefront signage lists "Shop No. 2". Keep OFFICE_SHOP_NUMBER visibly
 * flagged until the owner confirms the exact unit number.
 */
export const OFFICE_SHOP_NUMBER = 'Shop No. [2/3 — Pending Confirmation]';

export const BUSINESS_INFO = {
  name: 'MAANSEE PROPERTIES',
  devanagariName: 'मानसी प्रॉपर्टीज',
  tagline: 'Trusted Real Estate Consultancy in Mira Road (East)',
  owner: 'Vivek Singh',
  category: 'Real Estate Agency / Property Consultancy',
  reraNumber: 'A51700030626',
  phoneRaw: '+919920634074',
  phoneDisplay: '+91 99206 34074',
  telHref: 'tel:+919920634074',
  whatsappNumber: '919920634074',
  email: 'maanseproperties@gmail.com',
  mailtoHref: 'mailto:maanseproperties@gmail.com',
  shopNumber: OFFICE_SHOP_NUMBER,
  addressRest:
    'Gaurav Galaxy Phase 1, Opposite Ambar Plaza Party Hall, Near Vijay Park, Mira Road (East), Thane – 401107, Maharashtra.',
  fullAddress: `${OFFICE_SHOP_NUMBER}, Gaurav Galaxy Phase 1, Opposite Ambar Plaza Party Hall, Near Vijay Park, Mira Road (East), Thane – 401107, Maharashtra.`,
  shortLocation: 'Gaurav Galaxy Phase 1, Mira Road (East), Thane',
  googleMapsUrl: 'https://maps.app.goo.gl/oC2C8Nmxzkektdc16',
  mapEmbedSrc:
    'https://maps.google.com/maps?q=19.2775406,72.8727786&t=&z=17&ie=UTF8&iwloc=&output=embed',
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMessage =
    'Hello MAANSEE PROPERTIES, I would like to enquire about a property in Mira Road (East).';
  const text = encodeURIComponent(customMessage ?? defaultMessage);
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${text}`;
}
