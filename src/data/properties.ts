import type { PropertyCategoryId } from './categories';

export interface PropertyListing {
  id: string;
  title: string;
  category: PropertyCategoryId;
  filterGroup: Exclude<
    'Residential Flats' | 'Commercial Shops' | 'Industrial Galas' | 'Plots' | 'Leave & License',
    never
  >;
  purpose: 'Buy / Sale' | 'Leave & License';
  badgeLabel: 'For Sale' | 'Leave & License';
  location: string;
  locationKey: 'Mira Road East' | 'Gaurav Galaxy' | 'Vijay Park';
  priceLabel: string;
  areaLabel: string;
  configuration: string;
  summary: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

/**
 * Clearly labeled illustrative demo property listings.
 * Contact MAANSEE PROPERTIES directly for current verified inventory.
 */
export const DEMO_PROPERTIES: PropertyListing[] = [
  {
    id: 'demo-res-2bhk-gaurav',
    title: 'Spacious 2 BHK Family Apartment',
    category: 'Residential Flat',
    filterGroup: 'Residential Flats',
    purpose: 'Buy / Sale',
    badgeLabel: 'For Sale',
    location: 'Gaurav Galaxy Phase 1, Mira Road (E)',
    locationKey: 'Gaurav Galaxy',
    priceLabel: 'Price on Request',
    areaLabel: 'Approx. 950 sq.ft (Indicative)',
    configuration: '2 BHK • 2 Bathrooms',
    summary:
      'Well-ventilated apartment concept near everyday conveniences, schools, and local connectivity.',
    description:
      'Illustrative sample listing representing a well-proportioned 2 BHK residence in the Gaurav Galaxy neighbourhood. Features bright living-dining space, practical kitchen layout, and convenient access to Mira Road (East) transit and daily essentials. Contact Vivek Singh for currently available verified options.',
    highlights: [
      'Cross-ventilated living and bedroom layout',
      'Near Ambar Plaza Party Hall & Vijay Park',
      'Gated residential complex environment',
      'Assistance with agreement & transfer formalities',
    ],
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Bright contemporary residential apartment living space exterior view',
  },
  {
    id: 'demo-res-1bhk-vijay',
    title: 'Modern 1 BHK Residence',
    category: 'Residential Flat',
    filterGroup: 'Residential Flats',
    purpose: 'Buy / Sale',
    badgeLabel: 'For Sale',
    location: 'Near Vijay Park, Mira Road (E)',
    locationKey: 'Vijay Park',
    priceLabel: 'Price on Request',
    areaLabel: 'Approx. 610 sq.ft (Indicative)',
    configuration: '1 BHK • 1–2 Bathrooms',
    summary:
      'Practical compact home ideal for first-time buyers and small families seeking calm surroundings.',
    description:
      'Illustrative demo entry showcasing a thoughtfully planned 1 BHK apartment near Vijay Park, Mira Road (East). Well suited for end-users looking for convenient daily commuting and strong neighbourhood livability. Reach out directly for verified current inventory and exact pricing.',
    highlights: [
      'Efficient floor plan with minimal wasted space',
      'Well-connected to shops, clinics & transit',
      'Natural daylight in living area',
      'End-to-end sale & purchase guidance',
    ],
    image:
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Sunlit modern 1 BHK apartment living room interior',
  },
  {
    id: 'demo-comm-shop-main',
    title: 'Corner Commercial Retail Shop',
    category: 'Commercial Shop',
    filterGroup: 'Commercial Shops',
    purpose: 'Buy / Sale',
    badgeLabel: 'For Sale',
    location: 'Mira Road (East), Thane',
    locationKey: 'Mira Road East',
    priceLabel: 'Price on Request',
    areaLabel: 'Approx. 350 sq.ft (Indicative)',
    configuration: 'Ground Floor • Glass Frontage',
    summary:
      'Street-facing retail space suitable for medical stores, boutiques, offices, or service outlets.',
    description:
      'Illustrative commercial shop listing demonstrating the types of high-footfall retail storefronts consulted on by MAANSEE PROPERTIES in Mira Road (East). Designed for clear signage visibility and easy customer walk-in. Contact us to review active commercial spaces.',
    highlights: [
      'Prominent street-level frontage for branding',
      'Suitable for retail, showroom, or office setup',
      'Surrounded by established residential catchment',
      'Transparent title & transaction coordination',
    ],
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Clean contemporary commercial shop and business office interior',
  },
  {
    id: 'demo-ind-gala',
    title: 'Industrial Gala / Workshop Unit',
    category: 'Industrial Gala',
    filterGroup: 'Industrial Galas',
    purpose: 'Buy / Sale',
    badgeLabel: 'For Sale',
    location: 'Mira Road (East) Industrial Belt',
    locationKey: 'Mira Road East',
    priceLabel: 'Price on Request',
    areaLabel: 'Approx. 1,200 sq.ft (Indicative)',
    configuration: 'High Ceiling • Utility Ready',
    summary:
      'Functional industrial unit well suited for warehousing, light manufacturing, or distribution.',
    description:
      'Illustrative demo listing for an industrial gala serving businesses requiring practical storage, workshop space, or logistics access near Mira Road (East) and Thane corridors. Get in touch for verified industrial availability and exact site specifications.',
    highlights: [
      'Clear working height for storage or machinery',
      'Easy goods loading and unloading access',
      'Industrial power provision feasibility',
      'Dedicated consultation for business buyers',
    ],
    image:
      'https://images.unsplash.com/photo-1565610222536-ef125c59da2e?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Spacious industrial gala and clean warehousing interior',
  },
  {
    id: 'demo-plot-res',
    title: 'Residential & Commercial Plot Opportunity',
    category: 'Residential Plot',
    filterGroup: 'Plots',
    purpose: 'Buy / Sale',
    badgeLabel: 'For Sale',
    location: 'Mira Road (East) & Vicinity',
    locationKey: 'Mira Road East',
    priceLabel: 'Price on Request',
    areaLabel: 'On Enquiry (Indicative)',
    configuration: 'Land Parcel • Development Use',
    summary:
      'Illustrative land parcel option for buyers exploring long-term residential or commercial projects.',
    description:
      'Sample plot listing highlighting our consultancy support for both residential and commercial land transactions. We assist clients with requirement matching, site visits, and structured communication between buyers and sellers. Contact MAANSEE PROPERTIES for live verified plots.',
    highlights: [
      'Residential & commercial plot advisory',
      'Site visit coordination on appointment',
      'Clear documentation discussion upfront',
      'Direct guidance from Vivek Singh',
    ],
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Open green land plot under clear daylight sky',
  },
  {
    id: 'demo-ll-2bhk',
    title: '2 BHK Flat on Leave & License (L.L.)',
    category: 'Leave & License',
    filterGroup: 'Leave & License',
    purpose: 'Leave & License',
    badgeLabel: 'Leave & License',
    location: 'Gaurav Galaxy / Vijay Park Area',
    locationKey: 'Gaurav Galaxy',
    priceLabel: 'Rent on Request',
    areaLabel: 'Approx. 880 sq.ft (Indicative)',
    configuration: 'L.L. Basis • Family / Working Professionals',
    summary:
      'Well-maintained residential rental option on standard Leave & License terms with smooth handover.',
    description:
      'Illustrative Leave & License listing for families or working professionals seeking a well-located residence in Mira Road (East). Our agency supports smooth tenant-owner coordination and standard L.L. agreement formalities. Enquire for currently open rental homes.',
    highlights: [
      'Standard Leave & License (L.L.) basis terms',
      'Convenient access to Vijay Park & main road',
      'Clean, move-in ready apartment options',
      'Clear brokerage & agreement guidance',
    ],
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Well-lit contemporary apartment interior suitable for Leave and License rental',
  },
];
