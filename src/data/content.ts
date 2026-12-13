/* =========================================================================
   Swiss Garniers — content master.
   Figures reflect the company's current published information.
   Update here; every page reads from this file.
   ========================================================================= */
import type { IllustrationKind } from '../illustrations';

export const SITE = {
  name: 'Swiss Garniers',
  legal: 'Swiss Garniers Group of Companies',
  url: (import.meta.env.VITE_SITE_URL as string) || 'https://swissgarnier.com',
  tagline: 'Precision that powers better healthcare.',
  founded: 2006,
};

export type Route = { path: string; label: string; sub: string; title: string; description: string };
export const ROUTES: Route[] = [
  { path: '/', label: 'Home', sub: 'Our story in motion', title: 'Swiss Garniers · Global Pharmaceutical Manufacturing', description: 'Pharmaceutical and nutraceutical manufacturing company in India. CMO, CDMO, loan licensing and R&D across four plants, serving partners in 40+ countries.' },
  { path: '/about', label: 'About Us', sub: 'Story, vision, values', title: 'About Us · Swiss Garniers Pharmaceutical Manufacturing Group', description: 'Since 2006, Swiss Garniers has grown into a four-plant pharmaceutical and nutraceutical manufacturing group in Himachal Pradesh and Sikkim.' },
  { path: '/expertise', label: 'Our Expertise', sub: 'CMO, CDMO, loan licensing', title: 'Pharmaceutical CMO & CDMO Services · Swiss Garniers', description: 'Contract manufacturing, CDMO, loan licensing, regulatory support and packaging for pharmaceutical and nutraceutical brands.' },
  { path: '/pharmaceuticals', label: 'Pharmaceuticals', sub: 'Dosage forms & therapy areas', title: 'Pharmaceutical Contract Manufacturing · Swiss Garniers', description: 'Tablets, capsules, oral liquids, powders, ointments and more across cardiology, anti-infectives, dermatology, diabetology and other therapeutic areas.' },
  { path: '/nutraceuticals', label: 'Nutraceuticals', sub: 'Health & wellness', title: 'Nutraceutical Manufacturer in India · Swiss Garniers', description: 'Supplements, wellness products and specialised nutraceutical formulations manufactured with pharmaceutical discipline.' },
  { path: '/research-development', label: 'R&D', sub: 'Research & development', title: 'Pharmaceutical Formulation Development · Swiss Garniers R&D', description: 'Formulation and analytical development, ACTD/CTD dossiers, bioequivalence support and specialised drug-delivery systems.' },
  { path: '/manufacturing', label: 'Manufacturing', sub: 'Four plants', title: 'Pharmaceutical Manufacturing Facilities in India · Swiss Garniers', description: 'Four manufacturing plants in Himachal Pradesh and Sikkim, with interactive facility exploration.' },
  { path: '/quality', label: 'Quality', sub: 'Compliance & assurance', title: 'Quality & Regulatory Compliance · Swiss Garniers', description: 'GMP manufacturing, quality assurance, quality control and regulatory documentation for domestic and international markets.' },
  { path: '/global-presence', label: 'Global Presence', sub: 'Domestic & international', title: 'Global Presence · Pharmaceutical Exporters India · Swiss Garniers', description: 'Pharmaceutical manufacturing in India for partners across Asia, Africa, LATAM and Europe.' },
  { path: '/csr-esg', label: 'CSR & ESG', sub: 'Responsibility', title: 'CSR & ESG · Swiss Garniers', description: 'Corporate social responsibility and environmental commitments on energy, water, waste and workplace safety.' },
  { path: '/resources', label: 'Resources', sub: 'Documents & media', title: 'Resources & Media · Swiss Garniers', description: 'Company profile, quality documentation, CSR information and media enquiries.' },
  { path: '/contact', label: 'Contact', sub: 'Business enquiry', title: 'Pharmaceutical Manufacturing Partnership Enquiry · Swiss Garniers', description: 'Start a CMO, CDMO, loan licensing or R&D partnership with Swiss Garniers.' },
];
export const route = (p: string) => ROUTES.find(r => r.path === p)!;

export const STATS = [
  { n: 4, pad: 2, sup: '', label: 'Manufacturing plants across Himachal Pradesh and Sikkim' },
  { n: 18, sup: '+', label: 'Years of pharmaceutical manufacturing experience' },
  { n: 40, sup: '+', label: 'Countries reached through exports and registrations' },
  { n: 120, sup: '+', label: 'CTD / ACTD dossiers prepared' },
  { n: 700, sup: '', label: 'Formulations in the product portfolio' },
  { n: 1500, sup: '', label: 'People across plants, laboratories and offices' },
];

export const CAPABILITIES: { title: string; text: string; points: [string, string][]; art: IllustrationKind; to: string }[] = [
  { title: 'Global Manufacturing', text: 'Production infrastructure built for scale. Four plants, multiple dosage platforms and the supply-chain discipline to serve domestic and export markets from one partner.', points: [['Multi-plant capacity', 'Scale'], ['Domestic & export supply', 'Reach'], ['Supply-chain management', 'Control']], art: 'hall', to: '/manufacturing' },
  { title: 'Contract Manufacturing (CMO)', text: 'Your formulation, produced to specification on validated lines, released through our quality system and documented batch by batch.', points: [['Technology transfer', 'Onboard'], ['Commercial batch manufacturing', 'Produce'], ['QA release & documentation', 'Assure']], art: 'press', to: '/expertise' },
  { title: 'Development & Manufacturing (CDMO)', text: 'From concept to commercial batch. Formulation development, stability, regulatory dossiers and scale-up handled in-house, then handed straight to manufacturing.', points: [['Formulation development', 'Design'], ['ACTD / CTD dossiers', 'Register'], ['Scale-up to commercial', 'Launch']], art: 'lab', to: '/expertise' },
  { title: 'Research & Development', text: 'Formulation research, analytical development and specialised drug-delivery work, with the documentation international regulators expect.', points: [['Analytical development', 'Measure'], ['Bioequivalence support', 'Prove'], ['Specialised delivery systems', 'Innovate']], art: 'molecule', to: '/research-development' },
];

export const DOSAGE = [
  { key: 'tablet', title: 'Tablets', text: 'Immediate, modified and extended-release tablets, film-coated, uncoated and bilayer.', process: 'Granulation · compression · coating', use: 'Pharmaceutical · nutraceutical' },
  { key: 'capsule', title: 'Capsules', text: 'Hard gelatin and vegetarian capsules filled with powders, pellets and granules.', process: 'Encapsulation', use: 'Pharmaceutical · nutraceutical' },
  { key: 'powder', title: 'Powders', text: 'Dry powders for reconstitution and nutritional blends with controlled particle size.', process: 'Blending · filling', use: 'Pharmaceutical · nutraceutical' },
  { key: 'liquid', title: 'Oral liquids', text: 'Syrups, suspensions and solutions in bottle formats with calibrated dosing.', process: 'Liquid processing · filling', use: 'Pharmaceutical · nutraceutical' },
  { key: 'sachet', title: 'Sachets', text: 'Single-dose sachets for powders and granules, sealed in moisture-barrier laminates.', process: 'Form · fill · seal', use: 'Nutraceutical · pharmaceutical' },
  { key: 'ointment', title: 'Ointments', text: 'Topical ointments, creams and gels in laminated and aluminium tubes.', process: 'Semi-solid processing', use: 'Dermatology' },
  { key: 'effervescent', title: 'Effervescent', text: 'Effervescent tablets and granules made under controlled low-humidity conditions.', process: 'Low-humidity compression', use: 'Nutraceutical · pharmaceutical' },
];

export type Plant = { id: string; n: string; name: string; place: string; state: string; lat: number; lon: number; summary: string; specs: [string, string][]; highlight: string };
export const PLANTS: Plant[] = [
  { id: 'plant-1', n: '01', name: 'Plant 1', place: 'Mehatpur', state: 'Himachal Pradesh', lat: 31.42, lon: 76.29, summary: 'Where Swiss Garniers began. Our first manufacturing unit in the Mehatpur industrial area of Una district has been producing since 2006.', specs: [['Location', 'Mehatpur, Himachal Pradesh'], ['Operating since', '2006'], ['Role', 'Founding manufacturing unit']], highlight: 'Since 2006' },
  { id: 'plant-2', n: '02', name: 'Plant 2', place: 'Mehatpur', state: 'Himachal Pradesh', lat: 31.40, lon: 76.33, summary: 'A 50,000 sq ft facility producing tablets, capsules and oral liquids for domestic and export programmes.', specs: [['Location', 'Mehatpur, Himachal Pradesh'], ['Built-up area', '50,000 sq ft'], ['Dosage forms', 'Tablets · capsules · liquids']], highlight: '50,000 sq ft' },
  { id: 'plant-3', n: '03', name: 'Plant 3', place: 'Mamring', state: 'Sikkim', lat: 27.2, lon: 88.42, summary: 'A 100,000 sq ft facility on 2.7 acres in Mamring, anchoring our eastern manufacturing base in Sikkim.', specs: [['Location', 'Mamring, Sikkim'], ['Built-up area', '100,000 sq ft'], ['Land area', '2.7 acres']], highlight: '100,000 sq ft' },
  { id: 'plant-4', n: '04', name: 'Plant 4', place: 'Sikkim', state: 'Sikkim', lat: 27.26, lon: 88.55, summary: 'The largest site in the network: 273,000 sq ft on 7.30 acres, with land reserved for future expansion.', specs: [['Location', 'Sikkim'], ['Built-up area', '273,000 sq ft'], ['Land area', '7.30 acres'], ['Expansion', 'Reserved land on site']], highlight: '273,000 sq ft' },
];

export const REGIONS = [
  { key: 'asia', title: 'Asia', lat: 15, lon: 105, text: 'South-East and Central Asian markets, supported with ACTD dossiers and product registrations.' },
  { key: 'africa', title: 'Africa', lat: 2, lon: 22, text: 'Markets across the continent, served through registrations and distribution partners.' },
  { key: 'latam', title: 'LATAM', lat: -12, lon: -62, text: 'Latin American markets, supported with CTD documentation and country-specific registrations.' },
  { key: 'europe', title: 'Europe', lat: 50, lon: 12, text: 'European business development with documentation built to regional regulatory expectations.' },
  { key: 'india', title: 'India', lat: 22, lon: 79, text: 'Our home market: third-party manufacturing, loan licensing and CDMO programmes for Indian brands.' },
];

export const THERAPY = [
  { title: 'Cardiology', text: 'Cardiovascular and anti-hypertensive therapies.', tags: ['Chronic'] },
  { title: 'Anti-infective', text: 'Antibacterial, antifungal and antiparasitic therapies.', tags: ['Acute'] },
  { title: 'Dermatology', text: 'Topical and oral therapies for skin conditions.', tags: ['Topical', 'Chronic'] },
  { title: 'Diabetology', text: 'Oral anti-diabetic and metabolic therapies.', tags: ['Chronic'] },
  { title: 'Gastroenterology', text: 'Acid-related, digestive and hepatic therapies.', tags: ['Acute', 'Chronic'] },
  { title: 'Neuropsychiatry', text: 'Therapies for the central nervous system.', tags: ['Chronic'] },
  { title: 'Orthopaedics', text: 'Bone, joint and musculoskeletal therapies.', tags: ['Chronic'] },
  { title: 'Pain management', text: 'Analgesic and anti-inflammatory therapies.', tags: ['Acute', 'Topical'] },
];

export const JOURNEY: [string, string, IllustrationKind][] = [
  ['Research & formulation', 'Pre-formulation studies, excipient compatibility and prototype formulations designed for the commercial line.', 'molecule'],
  ['Product development', 'Process optimisation, pilot batches and scale-up planning.', 'lab'],
  ['Analytical testing & documentation', 'Method development, validation, stability programmes and dossier compilation.', 'dossier'],
  ['Manufacturing & production', 'Commercial batches on validated lines across tablets, capsules, liquids and more.', 'press'],
  ['Quality assurance', 'In-process controls, QC testing and batch documentation reviewed before release.', 'qc'],
  ['Packaging & distribution', 'Primary and secondary packaging, then dispatch to domestic and export partners.', 'packaging'],
];

export const MILESTONES = [
  { mark: '2006', title: 'The first plant', text: 'Manufacturing begins at Mehatpur, in Himachal Pradesh.' },
  { mark: 'Growth', title: 'A second Mehatpur facility', text: 'Plant 2 adds tablets, capsules and oral liquids at scale.' },
  { mark: 'East', title: 'Expansion to Sikkim', text: 'Plant 3 in Mamring builds an eastern manufacturing base.' },
  { mark: 'World', title: 'International markets', text: 'Dossiers and registrations open markets across Asia, Africa, LATAM and Europe.' },
  { mark: 'Scale', title: 'Plant 4', text: 'The largest site in the network, with land reserved to grow.' },
  { mark: 'Today', title: 'Four plants. 40+ countries.', text: 'A manufacturing partner to pharmaceutical and nutraceutical brands worldwide.' },
];

export const EXPERTISE: { title: string; text: string; art: IllustrationKind; points: string[] }[] = [
  { title: 'Global manufacturing', text: 'Four plants and multiple dosage platforms, scheduled as one network. Capacity is allocated across sites so your programme has room to grow.', art: 'hall', points: ['Multi-site capacity planning', 'Domestic and export supply', 'Supply-chain management'] },
  { title: 'Contract manufacturing (CMO)', text: 'You own the formulation and the brand. We manufacture to your specification on validated lines, with full batch documentation and QA release.', art: 'press', points: ['Technology transfer', 'Commercial batch manufacturing', 'Batch records and certificates of analysis'] },
  { title: 'Development & manufacturing (CDMO)', text: 'Start with an idea or a reference product. We develop the formulation, run stability, compile the dossier and move straight into commercial manufacturing.', art: 'lab', points: ['Formulation and process development', 'Stability studies', 'Scale-up and validation'] },
  { title: 'Loan licensing', text: 'Manufacture under your licence in our facilities, supported by our infrastructure, people and quality systems.', art: 'campus', points: ['Licence-holder partnerships', 'Dedicated production planning', 'Regulatory coordination'] },
  { title: 'Product development', text: 'New formats, line extensions and differentiated products for pharmaceutical and nutraceutical brands.', art: 'capsules', points: ['Unique dosage formats', 'Specialised delivery systems', 'Nutraceutical formulation'] },
  { title: 'Regulatory support', text: 'Dossiers and documentation that help your product clear registration in domestic and export markets.', art: 'dossier', points: ['ACTD / CTD dossiers', 'Bioequivalence study support', 'Country-specific documentation'] },
  { title: 'Packaging solutions', text: 'Primary and secondary packaging matched to dosage form, market and climate zone.', art: 'packaging', points: ['Blister, strip and bottle', 'Sachets and tubes', 'Export-ready packaging'] },
  { title: 'Partnership process', text: 'A clear, documented path from first conversation to first commercial batch.', art: 'partnership', points: ['Enquiry and confidentiality agreement', 'Technical evaluation and proposal', 'Technology transfer, validation and supply'] },
];

export const VALUES = [
  ['Integrity', 'Transparent data and honest documentation.'],
  ['Quality', 'Built into every process, not inspected in at the end.'],
  ['Partnership', 'Long-term relationships over single orders.'],
  ['Innovation', 'Better formulations and better processes.'],
  ['Responsibility', 'To patients, people and the environment.'],
  ['Excellence', 'Precision as a daily habit.'],
];

export const CSR = [
  { title: 'Corporate social responsibility', text: 'Programmes for the communities around our plants in Himachal Pradesh and Sikkim.', icon: 'people' },
  { title: 'Environmental care', text: 'Goals for energy, water and waste, tracked site by site.', icon: 'leaf' },
  { title: 'Employee development', text: 'Training and growth paths across plants, laboratories and offices.', icon: 'growth' },
  { title: 'Workplace safety', text: 'Safety systems designed for people in production environments.', icon: 'shield' },
  { title: 'Community initiatives', text: 'Health and education support close to where we operate.', icon: 'home' },
  { title: 'ESG commitments', text: 'Environmental, social and governance goals reported with measurable data.', icon: 'target' },
] as const;

export const COUNTRIES = ['India', 'Afghanistan', 'Bangladesh', 'Bhutan', 'Cambodia', 'Indonesia', 'Kazakhstan', 'Malaysia', 'Myanmar', 'Nepal', 'Philippines', 'Sri Lanka', 'Uzbekistan', 'Vietnam', 'Cameroon', 'Côte d’Ivoire', 'Ethiopia', 'Ghana', 'Kenya', 'Nigeria', 'South Africa', 'Tanzania', 'Uganda', 'Zambia', 'Bolivia', 'Brazil', 'Chile', 'Colombia', 'Ecuador', 'Guatemala', 'Peru', 'Germany', 'Netherlands', 'Poland', 'United Kingdom', 'United Arab Emirates', 'Saudi Arabia', 'United States', 'Other'];
export const DIAL: Record<string, string> = { India: '+91', Afghanistan: '+93', Bangladesh: '+880', Bhutan: '+975', Cambodia: '+855', Indonesia: '+62', Kazakhstan: '+7', Malaysia: '+60', Myanmar: '+95', Nepal: '+977', Philippines: '+63', 'Sri Lanka': '+94', Uzbekistan: '+998', Vietnam: '+84', Cameroon: '+237', 'Côte d’Ivoire': '+225', Ethiopia: '+251', Ghana: '+233', Kenya: '+254', Nigeria: '+234', 'South Africa': '+27', Tanzania: '+255', Uganda: '+256', Zambia: '+260', Bolivia: '+591', Brazil: '+55', Chile: '+56', Colombia: '+57', Ecuador: '+593', Guatemala: '+502', Peru: '+51', Germany: '+49', Netherlands: '+31', Poland: '+48', 'United Kingdom': '+44', 'United Arab Emirates': '+971', 'Saudi Arabia': '+966', 'United States': '+1' };
