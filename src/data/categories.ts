export type PropertyCategoryId =
  | 'Residential Flat'
  | 'Commercial Shop'
  | 'Industrial Gala'
  | 'Residential Plot'
  | 'Commercial Plot'
  | 'Leave & License';

export interface PropertyCategory {
  id: PropertyCategoryId;
  filterGroup: string;
  title: string;
  shortLabel: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const PROPERTY_CATEGORIES: PropertyCategory[] = [
  {
    id: 'Residential Flat',
    filterGroup: 'Residential Flats',
    title: 'Residential Flats',
    shortLabel: '1 BHK, 2 BHK & Spacious Homes',
    description: 'Thoughtfully shortlisted family apartments for sale and purchase across Mira Road (East).',
    image:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Contemporary residential apartment towers with clean architectural balconies',
  },
  {
    id: 'Commercial Shop',
    filterGroup: 'Commercial Shops',
    title: 'Commercial Shops',
    shortLabel: 'Retail & Business Storefronts',
    description: 'High-visibility ground-floor shops and storefronts suited for retail, clinics, and offices.',
    image:
      'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Modern commercial retail complex and glass storefront architecture',
  },
  {
    id: 'Industrial Gala',
    filterGroup: 'Industrial Galas',
    title: 'Industrial Galas',
    shortLabel: 'Workshops & Warehousing',
    description: 'Functional industrial units, godowns, and workshop galas with practical loading access.',
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Clean modern warehouse and industrial storage interior',
  },
  {
    id: 'Residential Plot',
    filterGroup: 'Plots',
    title: 'Residential Plots',
    shortLabel: 'Development Land Parcels',
    description: 'Well-positioned land parcels suitable for future residential planning and construction.',
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Open sunlit land parcel surrounded by greenery for residential development',
  },
  {
    id: 'Commercial Plot',
    filterGroup: 'Plots',
    title: 'Commercial Plots',
    shortLabel: 'Strategic Business Land',
    description: 'Prime commercial land opportunities tailored for business establishments and projects.',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Modern glass commercial towers representing commercial development opportunities',
  },
  {
    id: 'Leave & License',
    filterGroup: 'Leave & License',
    title: 'Leave & License (L.L. Basis)',
    shortLabel: 'Rental & Leasing Solutions',
    description: 'Smooth residential and commercial leasing on Leave & License basis with clear documentation.',
    image:
      'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Handover of property keys representing Leave and License rental consultancy',
  },
];

export const FILTER_TABS = [
  'All',
  'Residential Flats',
  'Commercial Shops',
  'Industrial Galas',
  'Plots',
  'Leave & License',
] as const;

export type FilterTab = (typeof FILTER_TABS)[number];

export const LOCATIONS = [
  'All Locations',
  'Mira Road East',
  'Gaurav Galaxy',
  'Vijay Park',
] as const;

export type LocationFilter = (typeof LOCATIONS)[number];

export type PurposeFilter = 'All' | 'Buy / Sale' | 'Leave & License';
