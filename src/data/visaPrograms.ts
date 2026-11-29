export type RegionKey = 'all' | 'europe' | 'fiji' | 'asia';

export interface VisaProgram {
  id: string;
  country: string;
  region: Exclude<RegionKey, 'all'>;
  regionLabel: string;
  visaCategory: string;
  permitSummary: string;
  imageUrl: string;
  imageAlt: string;
  featured?: boolean;
  description: string;
  roles: string[];
  highlights: string[];
}

export interface WorkingJobShowcase {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  imageAlt: string;
  countries: string[];
  roles: string[];
  defaultCountry: string;
  defaultRole: string;
}

export const AGENCY_INFO = {
  name: 'Future Way International Tours & Travels',
  shortName: 'Future Way',
  tagline: "Safe Migration and a Worker's Smile Are Our Ultimate Goals.",
  yearsExperience: 12,
  phoneDisplay: '+880 1849-881958',
  phoneHref: 'tel:+8801849881958',
  whatsappHref: 'https://wa.me/8801849881958',
  facebookUrl: 'https://web.facebook.com/futerwayinternational4',
  logoUrl: '/assets/aistudio/Future_Way_International_Tours___Travels_n_4554603a.png',
  heroWallpaperUrl: '/src/assets/images/hero_europe_wallpaper_1795777326865.jpg',
};

export const VISA_PROGRAMS: VisaProgram[] = [
  {
    id: 'bulgaria',
    country: 'Bulgaria',
    region: 'europe',
    regionLabel: 'Europe',
    visaCategory: 'Work Visa & 3-Year TRC Card',
    permitSummary: '3 Years TRC Eligibility · Direct Work Permit',
    imageUrl: '/src/assets/images/country_bulgaria_1795776088148.jpg',
    imageAlt: 'Sofia city center and Alexander Nevsky Cathedral in Bulgaria',
    featured: true,
    description:
      'Long-term European employment pathways across warehouse logistics, restaurants, slaughterhouses, construction, and agriculture with 3-year Temporary Residence Card (TRC) processing.',
    roles: [
      'Warehouse Job',
      'Restaurant Job',
      'Slaughterhouse Job',
      'Construction Working Job',
      'Agriculture Job',
      '3 Years TRC Card',
    ],
    highlights: [
      'Full dossier preparation & work permit filing',
      '3-Year Temporary Residence Card (TRC) pathway',
      'Verified employer contract documentation',
    ],
  },
  {
    id: 'moldova',
    country: 'Moldova',
    region: 'europe',
    regionLabel: 'Europe',
    visaCategory: 'Work Visa',
    permitSummary: 'Skilled Trade & Hospitality Placements',
    imageUrl: '/src/assets/images/country_moldova_1795776088521.jpg',
    imageAlt: 'Central boulevard and historic architecture in Chisinau, Moldova',
    featured: true,
    description:
      'Structured European work visa placements for garment workers, electricians, welders, kitchen helpers, and dishwashers with complete embassy filing support.',
    roles: [
      'Garment Workers',
      'Electricians',
      'Welders',
      'Kitchen Helpers',
      'Dishwashers',
    ],
    highlights: [
      'Trade skill assessment & invitation processing',
      'Embassy interview & document verification',
      'Pre-departure orientation for Bangladeshi workers',
    ],
  },
  {
    id: 'fiji',
    country: 'Fiji',
    region: 'fiji',
    regionLabel: 'Pacific Islands',
    visaCategory: 'Work Visa',
    permitSummary: 'Technical & Hospitality Placements',
    imageUrl: '/src/assets/images/country_fiji_1795776088264.jpg',
    imageAlt: 'Coastal harbor and lush hills in Fiji',
    featured: true,
    description:
      'Direct overseas employment visa guidance for electricians, dishwashers, and kitchen helpers seeking stable contracts in Fiji.',
    roles: [
      'Electrician',
      'Dishwasher',
      'Kitchen Helper',
    ],
    highlights: [
      'Employer sponsorship verification',
      'Complete travel & entry permit handling',
      'Dedicated departure coordination',
    ],
  },
  {
    id: 'europe-all',
    country: 'All Europe Visas',
    region: 'europe',
    regionLabel: 'Europe & Schengen',
    visaCategory: 'Work, Residence & Travel Visas',
    permitSummary: 'Pan-European Advisory · 12+ Years Experience',
    imageUrl: '/src/assets/images/country_europe_1795776089214.jpg',
    imageAlt: 'European metropolitan skyline and river bridge at dusk',
    featured: false,
    description:
      'Comprehensive European visa consultancy covering all categories of Europe work permits, Schengen tourist & visit visas, student visas, business travel, and residence renewals.',
    roles: [
      'European Work Permit',
      'Schengen Tourist & Visit Visa',
      'Study Abroad & Student Visa',
      'Construction & Factory Trades',
      'TRC & Residence Filing',
    ],
    highlights: [
      'Country-specific legal checklist & translation support',
      'Transparent timeline & fee guidance',
      '12+ years of European migration track record',
    ],
  },
  {
    id: 'thailand',
    country: 'Thailand',
    region: 'asia',
    regionLabel: 'Southeast Asia',
    visaCategory: 'Work, Tourist & Medical Visas',
    permitSummary: 'Fast-Track Filing · Travel & Employment',
    imageUrl: '/src/assets/images/country_thailand_1795776089161.jpg',
    imageAlt: 'Bangkok skyline along the Chao Phraya river in Thailand',
    description:
      'Complete visa processing for Thailand covering employment permits, medical travel, tourism, and business visits.',
    roles: [
      'Work & Employment Visa',
      'Tourist & Medical Visa',
      'Business Travel Visa',
    ],
    highlights: [
      'Accurate embassy submission & ticketing',
      'Hotel & itinerary documentation support',
    ],
  },
  {
    id: 'dubai',
    country: 'Dubai (UAE)',
    region: 'asia',
    regionLabel: 'Middle East',
    visaCategory: 'Employment & Visit Visas',
    permitSummary: 'Skilled Trades · Logistics & Hospitality',
    imageUrl: '/src/assets/images/country_dubai_1795776090815.jpg',
    imageAlt: 'Dubai financial district skyline and modern metro line in UAE',
    description:
      'Reliable UAE employment and visit visa coordination for Bangladeshi workers across technical trades, hospitality, and commercial services.',
    roles: [
      'Skilled & Technical Trades',
      'Hospitality & Kitchen Staff',
      'Warehouse & Delivery Roles',
      'UAE Visit Visa',
    ],
    highlights: [
      'Direct entry permit verification',
      'Flight & accommodation coordination',
    ],
  },
  {
    id: 'singapore',
    country: 'Singapore',
    region: 'asia',
    regionLabel: 'Southeast Asia',
    visaCategory: 'Work & Visit Visas',
    permitSummary: 'Technical & Marine · Verified Pathways',
    imageUrl: '/src/assets/images/country_singapore_1795776090000.jpg',
    imageAlt: 'Singapore Marina Bay skyline and commercial port harbor',
    description:
      'Structured visa advisory for Singapore work passes, technical trade placements, and short-term travel documentation.',
    roles: [
      'Technical & Construction Trades',
      'Marine & Shipyard Roles',
      'Singapore Tourist & Visit Visa',
    ],
    highlights: [
      'IPA & documentation compliance checks',
      'Pre-departure briefing & flight booking',
    ],
  },
  {
    id: 'saudi-arabia',
    country: 'Saudi Arabia',
    region: 'asia',
    regionLabel: 'Middle East',
    visaCategory: 'Employment & Travel Visas',
    permitSummary: 'Work Permits · Verified Manpower Processing',
    imageUrl: '/src/assets/images/country_saudi_arabia_1795776090592.jpg',
    imageAlt: 'Riyadh modern financial district skyline in Saudi Arabia',
    description:
      'Trusted Saudi Arabian work visa and travel processing backed by 12+ years of Bangladeshi manpower and migration experience.',
    roles: [
      'Construction & Technical Labor',
      'Electrical & Welding Trades',
      'Hospitality & Service Staff',
      'Saudi Travel & Visit Support',
    ],
    highlights: [
      'End-to-end medical & embassy attestation support',
      'Verified employer contract review',
    ],
  },
  {
    id: 'malaysia',
    country: 'Malaysia',
    region: 'asia',
    regionLabel: 'Southeast Asia',
    visaCategory: 'Work & Travel Visas',
    permitSummary: 'Manufacturing, Construction & Services',
    imageUrl: '/src/assets/images/country_malaysia_1795776090500.jpg',
    imageAlt: 'Kuala Lumpur Petronas Towers and city skyline in Malaysia',
    description:
      'Dependable Malaysian employment visa and visitor permit assistance for factory, construction, hospitality, and service sector workers.',
    roles: [
      'Factory & Manufacturing Jobs',
      'Construction & Plantation Work',
      'Hospitality & Service Roles',
      'Malaysia Visit Visa',
    ],
    highlights: [
      'Transparent calling visa guidance',
      'Complete ticketing & departure support',
    ],
  },
];

export const WORKING_JOB_SHOWCASE: WorkingJobShowcase[] = [
  {
    id: 'warehouse-logistics',
    title: 'Warehouse & Logistics',
    subtitle: 'Inventory, packaging, forklift & distribution hub roles',
    imageUrl: '/src/assets/images/job_warehouse_1795776091383.jpg',
    imageAlt: 'Logistics workers checking inventory inside a modern European warehouse',
    countries: ['Bulgaria', 'All Europe', 'Dubai (UAE)'],
    roles: ['Warehouse Job', 'Warehouse & Delivery Roles'],
    defaultCountry: 'Bulgaria',
    defaultRole: 'Warehouse Job',
  },
  {
    id: 'hospitality-kitchen',
    title: 'Restaurant, Kitchen & Dishwashing',
    subtitle: 'Commercial kitchen helpers, dishwashers & restaurant staff',
    imageUrl: '/src/assets/images/job_hospitality_kitchen_1795776091884.jpg',
    imageAlt: 'Kitchen helpers and dishwashers working in a stainless steel commercial kitchen',
    countries: ['Bulgaria', 'Moldova', 'Fiji', 'Dubai (UAE)'],
    roles: ['Restaurant Job', 'Kitchen Helper', 'Dishwasher'],
    defaultCountry: 'Moldova',
    defaultRole: 'Kitchen Helpers',
  },
  {
    id: 'construction-trades',
    title: 'Construction, Electrician & Welder',
    subtitle: 'Site construction workers, industrial electricians & certified welders',
    imageUrl: '/src/assets/images/job_construction_trades_1795776092133.jpg',
    imageAlt: 'Construction workers, electricians, and welders on a commercial building site',
    countries: ['Bulgaria', 'Moldova', 'Fiji', 'Singapore', 'Saudi Arabia'],
    roles: ['Construction Working Job', 'Electricians', 'Welders'],
    defaultCountry: 'Bulgaria',
    defaultRole: 'Construction Working Job',
  },
  {
    id: 'agriculture-food-garment',
    title: 'Agriculture, Food Processing & Garment',
    subtitle: 'Greenhouse agriculture, slaughterhouse & garment manufacturing teams',
    imageUrl: '/src/assets/images/job_agriculture_food_1795776093698.jpg',
    imageAlt: 'Workers harvesting fresh produce in a clean commercial greenhouse facility',
    countries: ['Bulgaria', 'Moldova', 'Malaysia'],
    roles: ['Agriculture Job', 'Slaughterhouse Job', 'Garment Workers'],
    defaultCountry: 'Bulgaria',
    defaultRole: 'Agriculture Job',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Initial Assessment & Role Matching',
    description:
      'Discuss your skills, passport status, and preferred country—Bulgaria, Moldova, Fiji, Europe, or Asia—to confirm the right visa category.',
  },
  {
    number: '02',
    title: 'Document & Trade Verification',
    description:
      'Our team audits your passport, trade certificates, police clearance, and medical records so every file meets destination embassy standards.',
  },
  {
    number: '03',
    title: 'Work Permit & Embassy Filing',
    description:
      'We coordinate employer sponsorship, work permit approvals, visa stamping, and 3-year TRC eligibility paperwork with full transparency.',
  },
  {
    number: '04',
    title: 'Pre-Departure Briefing & Travel',
    description:
      'Receive flight ticketing, arrival orientation, and ongoing post-visa support so your transition abroad is safe, lawful, and stress-free.',
  },
];
