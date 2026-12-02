export type SectionId =
  | 'overview'
  | 'business-model'
  | 'compliance'
  | 'budget'
  | 'packages'
  | 'brand-digital'
  | 'acquisition'
  | 'partnerships'
  | 'roadmap';

export interface ServiceVertical {
  id: string;
  name: string;
  category: 'Core Revenue' | 'Volume Driver' | 'High Margin';
  avgTicketInr: number;
  marginPct: number;
  estProfitPerBookingInr: number;
  workingCapitalNote: string;
  chennaiDemand: string;
}

export interface CustomerSegment {
  id: string;
  segment: string;
  chennaiHubs: string;
  preferredProducts: string;
  avgGroupSpendInr: string;
  peakSeason: string;
  acquisitionHook: string;
  priority: 'Primary' | 'Secondary' | 'Growth';
}

export type ComplianceClassification =
  | 'Verified Statutory / Regulatory'
  | 'Conditional Statutory Requirement'
  | 'Recommended Operational Best Practice'
  | 'CA / Legal Verification Advised';

export interface ComplianceItem {
  id: string;
  title: string;
  classification: ComplianceClassification;
  authority: string;
  whenRequired: string;
  estimatedCostInr: string;
  timeline: string;
  details: string;
  actionStep: string;
}

export interface BudgetLineItem {
  item: string;
  category: 'CapEx (One-Time)' | 'OpEx (Monthly × 3)';
  low: number;
  medium: number;
  premium: number;
  note: string;
}

export interface BudgetTierSummary {
  id: 'low' | 'medium' | 'premium';
  name: string;
  audience: string;
  setupModel: string;
  monthlyFixedOpexInr: number;
  targetMonthlyBookings: number;
  breakEvenMonth: string;
  recommendedFor: string;
}

export interface TravelPackage {
  id: string;
  title: string;
  scope: 'Domestic' | 'International';
  theme: 'Honeymoon' | 'Family' | 'Pilgrimage' | 'Leisure' | 'Corporate';
  duration: string;
  departureNote: string;
  b2bNetCostInr: number;
  sellingPriceInr: number;
  pricingUnit: string;
  pricingStrategy: string;
  highlights: string[];
  seasonality: string;
  imageUrl?: string;
}

export interface DigitalChannel {
  platform: string;
  setupPriority: 'Week 1' | 'Week 2' | 'Week 3–4';
  monthlyToolCostInr: number;
  keySetupActions: string[];
  chennaiOptimization: string;
}

export interface SoftwareTool {
  category: string;
  toolName: string;
  monthlyCostInr: number;
  purpose: string;
  alternative: string;
}

export interface EnquiryStep {
  stepNumber: string;
  stage: string;
  sla: string;
  ownerAction: string;
  conversionTip: string;
}

export interface WhatsAppTemplate {
  id: string;
  title: string;
  useCase: string;
  message: string;
}

export interface SupplierCategory {
  id: string;
  partnerType: string;
  examplesIndia: string;
  onboardingRequirements: string;
  marginOrCommission: string;
  approachScript: string;
  redFlags: string;
}

export interface RoadmapWeek {
  week: number;
  phase: 'Phase 1: Foundation (Days 1–30)' | 'Phase 2: Traction (Days 31–60)' | 'Phase 3: Scale (Days 61–90)';
  title: string;
  expectedExpenseInr: number;
  kpiTarget: string;
  tasks: { id: string; text: string }[];
}

export interface AgencyProfile {
  name: string;
  phone: string;
  city: string;
}

export const DEFAULT_AGENCY_PROFILE: AgencyProfile = {
  name: 'Veera Travel Agency',
  phone: '7867546792',
  city: 'Chennai, Tamil Nadu, India',
};

export const AGENCY_PROFILE = {
  ...DEFAULT_AGENCY_PROFILE,
  formattedPhone: '+91 78675 46792',
  airportCode: 'MAA (Chennai International Airport)',
};

export function deriveAgencyMeta(profile: AgencyProfile) {
  const fullName = profile.name.trim() || DEFAULT_AGENCY_PROFILE.name;
  const firstWord = fullName.split(/\s+/)[0] || 'Veera';
  const shortName = firstWord;
  const slug = firstWord.toLowerCase().replace(/[^a-z0-9]/g, '') || 'veera';
  const cleanDigits = profile.phone.replace(/\D/g, '') || DEFAULT_AGENCY_PROFILE.phone;
  const formattedPhone =
    cleanDigits.length === 10
      ? `+91 ${cleanDigits.slice(0, 5)} ${cleanDigits.slice(5)}`
      : profile.phone.trim() || '+91 78675 46792';
  const city = profile.city.trim() || DEFAULT_AGENCY_PROFILE.city;
  return {
    fullName,
    shortName,
    slug,
    rawPhone: cleanDigits,
    formattedPhone,
    city,
    handle: `@${slug}travel`,
    domainIn: `${slug}travels.in`,
    domainCom: `${slug}travel.com`,
    email: `@${slug}travel.in`,
  };
}

export const SERVICE_VERTICALS: ServiceVertical[] = [
  {
    id: 'intl-packages',
    name: 'International Tour Packages',
    category: 'High Margin',
    avgTicketInr: 145000,
    marginPct: 12,
    estProfitPerBookingInr: 17400,
    workingCapitalNote: '30–40% advance on booking; balance 21 days pre-departure',
    chennaiDemand: 'Thailand, Bali, Dubai, Singapore, Malaysia, Sri Lanka, Vietnam',
  },
  {
    id: 'honeymoon',
    name: 'Honeymoon Trips (Domestic & Intl)',
    category: 'High Margin',
    avgTicketInr: 110000,
    marginPct: 14,
    estProfitPerBookingInr: 15400,
    workingCapitalNote: 'High personalization value; couples pay premium for zero-hassle curation',
    chennaiDemand: 'Munnar-Alleppey, Andaman, Bali, Maldives, Kashmir, Coorg',
  },
  {
    id: 'domestic-tours',
    name: 'Domestic Holiday Packages',
    category: 'Core Revenue',
    avgTicketInr: 48000,
    marginPct: 11,
    estProfitPerBookingInr: 5280,
    workingCapitalNote: 'Fast turnaround (7–30 days); repeat referrals across extended families',
    chennaiDemand: 'Ooty-Kodaikanal, Kerala, Pondicherry, Goa, Himachal, Rajasthan, North East',
  },
  {
    id: 'family-tours',
    name: 'Multi-Generation Family Tours',
    category: 'Core Revenue',
    avgTicketInr: 72000,
    marginPct: 11,
    estProfitPerBookingInr: 7920,
    workingCapitalNote: '4–8 pax group sizes; strong demand during April–May summer & Oct–Dec breaks',
    chennaiDemand: 'South India heritage circuits, Andaman, Singapore, Dubai',
  },
  {
    id: 'pilgrimage',
    name: 'Pilgrimage & Temple Tours',
    category: 'Core Revenue',
    avgTicketInr: 36000,
    marginPct: 12,
    estProfitPerBookingInr: 4320,
    workingCapitalNote: 'High group consolidation potential; lower marketing CAC via senior networks',
    chennaiDemand: 'Navagraha, Rameswaram-Madurai, Tirupati, Kashi-Ayodhya, Chardham, Muktinath',
  },
  {
    id: 'corporate',
    name: 'Corporate Travel & SME Offsites',
    category: 'Core Revenue',
    avgTicketInr: 95000,
    marginPct: 8,
    estProfitPerBookingInr: 7600,
    workingCapitalNote: 'Watch credit terms: require 50% advance or 7-day cycle for startups',
    chennaiDemand: 'OMR/Guindy IT teams, Mahabalipuram/Yelagiri offsites, Bengaluru/Mumbai flights',
  },
  {
    id: 'customized',
    name: 'Customized & Visa-Assisted Travel',
    category: 'High Margin',
    avgTicketInr: 85000,
    marginPct: 15,
    estProfitPerBookingInr: 12750,
    workingCapitalNote: 'Service fee + curated land arrangement markup; minimal inventory risk',
    chennaiDemand: 'Bespoke Europe, Japan, Australia, NRI visiting-parents itineraries',
  },
  {
    id: 'hotels',
    name: 'Hotel & Resort Reservations',
    category: 'Volume Driver',
    avgTicketInr: 22000,
    marginPct: 10,
    estProfitPerBookingInr: 2200,
    workingCapitalNote: 'Instant B2B portal confirmation; strong weekend ECR/Pondy/Yercaud volume',
    chennaiDemand: 'Mahabalipuram ECR resorts, Ooty, Tirupati, Bengaluru, Goa',
  },
  {
    id: 'flights',
    name: 'Domestic & International Flight Bookings',
    category: 'Volume Driver',
    avgTicketInr: 16500,
    marginPct: 3.5,
    estProfitPerBookingInr: 578,
    workingCapitalNote: 'Thin margin (₹300–₹800 convenience/markup fee); use as customer entry wedge',
    chennaiDemand: 'MAA–DEL/BOM/BLR business flyers; MAA–DXB/SIN/CMB/KUL international routes',
  },
  {
    id: 'holiday-group',
    name: 'Fixed-Departure Group Holidays',
    category: 'High Margin',
    avgTicketInr: 130000,
    marginPct: 13,
    estProfitPerBookingInr: 16900,
    workingCapitalNote: 'Launch from Month 3+ once 12–20 pax group deposits are collected upfront',
    chennaiDemand: 'Tamil-escorted Vietnam, Thailand, Kashmir, and European summer departures',
  },
];

export const CUSTOMER_SEGMENTS: CustomerSegment[] = [
  {
    id: 'affluent-families',
    segment: 'Established Urban Families',
    chennaiHubs: 'Anna Nagar, Adyar, Besant Nagar, Mylapore, Alwarpet, Velachery',
    preferredProducts: 'Domestic hill/backwater tours, Singapore, Dubai, Andaman, Thailand',
    avgGroupSpendInr: '₹65,000 – ₹2,80,000',
    peakSeason: 'April–May (School Summer), Oct (Dussehra), Dec (Christmas/NY)',
    acquisitionHook: 'Doorstep itinerary consultation & transparent all-inclusive INR pricing',
    priority: 'Primary',
  },
  {
    id: 'newlyweds',
    segment: 'Engaged & Newlywed Couples',
    chennaiHubs: 'T. Nagar wedding market, Nungambakkam, Mogappair, Tambaram, ECR',
    preferredProducts: 'Kerala Houseboat, Bali, Maldives, Andaman, Kashmir, Thailand',
    avgGroupSpendInr: '₹75,000 – ₹2,20,000',
    peakSeason: 'Muhurtham wedding seasons (Jan–Mar, May–Jun, Aug–Nov)',
    acquisitionHook: 'Curated private experiences, candlelit setups & wedding-planner referrals',
    priority: 'Primary',
  },
  {
    id: 'pilgrimage-seniors',
    segment: 'Senior Citizens & Temple Devotee Groups',
    chennaiHubs: 'Mylapore, West Mambalam, Nanganallur, Chromepet, Ambattur',
    preferredProducts: 'Navagraha, Rameswaram-Madurai, Kashi-Prayagraj-Ayodhya, Sri Lanka Ramayana',
    avgGroupSpendInr: '₹24,000 – ₹90,000 / pax',
    peakSeason: 'Year-round (Karthigai, Margazhi, Purattasi, Feb–Mar pleasant north weather)',
    acquisitionHook: 'Comfortable pace, pure vegetarian meal assurance, wheelchair/senior support',
    priority: 'Primary',
  },
  {
    id: 'it-corporates',
    segment: 'IT / SaaS Teams & SME Corporates',
    chennaiHubs: 'OMR IT Corridor (Thoraipakkam, Sholinganallur, Siruseri), Guindy, Ambattur IE',
    preferredProducts: 'Business flights, GST-compliant hotels, 1N/2N Mahabalipuram/Yelagiri offsites',
    avgGroupSpendInr: '₹1,20,000 – ₹6,00,000 / event',
    peakSeason: 'Q1/Q3 team offsites & annual sales kickoffs',
    acquisitionHook: 'Single-window GST invoicing, dedicated WhatsApp desk & zero markup surprises',
    priority: 'Growth',
  },
  {
    id: 'young-professionals',
    segment: 'DINK Couples & Young Techies',
    chennaiHubs: 'OMR, Thiruvanmiyur, Porur, Medavakkam, Pallikaranai',
    preferredProducts: 'Long-weekend Bali/Vietnam/Sri Lanka, Goa, Varkala, Ladakh bike/SUV trips',
    avgGroupSpendInr: '₹35,000 – ₹1,15,000',
    peakSeason: 'Long weekends, Republic Day, Pongal, Independence Day, Diwali',
    acquisitionHook: 'Instagram Reels itineraries + fast WhatsApp custom quotes under 2 hours',
    priority: 'Secondary',
  },
  {
    id: 'nri-visiting',
    segment: 'NRI Families & Visiting Relatives',
    chennaiHubs: 'Adyar, Boat Club, ECR, NRI parents across Chennai suburbs',
    preferredProducts: 'Chauffeur-driven South India heritage tours, luxury Kerala, Sri Lanka',
    avgGroupSpendInr: '₹1,40,000 – ₹4,50,000',
    peakSeason: 'Dec–Jan (Margazhi Music Season) & June–August',
    acquisitionHook: 'English + Tamil speaking verified chauffeurs & spotless Innova Crysta fleet',
    priority: 'Secondary',
  },
];

export function getComplianceItems(profile: AgencyProfile): ComplianceItem[] {
  const meta = deriveAgencyMeta(profile);
  return [
    {
      id: 'entity',
      title: 'Business Legal Structure (Proprietorship / LLP / Pvt Ltd)',
      classification: 'Verified Statutory / Regulatory',
      authority: 'MCA (for LLP/Pvt Ltd) or Bank/Tax setup (for Sole Proprietorship)',
      whenRequired: 'Day 1 before opening business current bank account & signing supplier contracts',
      estimatedCostInr: '₹1,500 – ₹3,500 (Prop) · ₹8,000 – ₹15,000 (LLP/Pvt Ltd via CA)',
      timeline: '2–14 working days',
      details:
        'For a lean launch, a Sole Proprietorship using Udyam + Shop Act + GST is fastest and lowest cost. Choose LLP or Private Limited if taking outside partners or targeting large enterprise corporate RFPs from Day 1.',
      actionStep: 'Consult a Chennai Chartered Accountant to finalize Proprietorship vs LLP based on partner & capital plan.',
    },
    {
      id: 'udyam',
      title: 'Udyam (MSME) Registration',
      classification: 'Recommended Operational Best Practice',
      authority: 'Ministry of MSME, Government of India (udyamregistration.gov.in)',
      whenRequired: 'Immediately after PAN/Aadhaar readiness; serves as primary proof of business for Proprietorships',
      estimatedCostInr: '₹0 (Government portal is completely free)',
      timeline: 'Same day (instant certificate)',
      details:
        'Udyam registration is voluntary/non-mandatory for small businesses in general, yet practically essential for a sole proprietorship travel agency in India to open a Current Bank Account and onboard B2B portals like TBO/Akbar.',
      actionStep: 'Register directly on udyamregistration.gov.in under NIC code 7911 (Travel agency activities) / 7912 (Tour operator activities).',
    },
    {
      id: 'shop-act',
      title: 'Tamil Nadu Shops & Establishments Act Registration',
      classification: 'Conditional Statutory Requirement',
      authority: 'Labour Department, Government of Tamil Nadu',
      whenRequired: 'Mandatory if operating a commercial office/shop in Chennai or employing staff (check applicability if purely home-based solo freelance)',
      estimatedCostInr: '₹500 – ₹2,500 (statutory fee + consultant filing)',
      timeline: '3–7 working days',
      details:
        'Commercial establishments in Tamil Nadu are governed by the TN Shops and Establishments Act, 1947. It is also widely accepted as an official local address/business existence proof for current accounts and payment gateways.',
      actionStep: 'Verify applicability with local consultant and file Form/online registration via TN Labour portal once office address is finalized.',
    },
    {
      id: 'gst',
      title: 'GST Registration & Tour Operator Tax Structure (SAC 998552)',
      classification: 'Conditional Statutory Requirement',
      authority: 'CBIC / GST Council (gst.gov.in)',
      whenRequired: 'Mandatory above ₹20 lakh annual aggregate turnover for services in Tamil Nadu (or earlier for inter-state B2B supply/e-commerce); voluntary earlier if serving GST-registered corporates',
      estimatedCostInr: '₹0 Govt fee (₹1,500 – ₹3,000 CA filing)',
      timeline: '7–15 working days',
      details:
        'Under GST, Tour Operators (SAC 998552) typically have two options: 5% GST on gross tour billings WITHOUT Input Tax Credit (except tour operator sub-services), or 18% GST on service fee/commission WITH ITC. Air travel agents have Rule 32(3) deemed-value options (5% of basic domestic fare / 10% of basic international fare). Corporate clients strongly prefer GST-registered agencies.',
      actionStep: 'Confirm whether to register voluntarily in Month 1 (recommended if targeting OMR/Guindy corporate clients) and set up HSN/SAC invoicing with your CA.',
    },
    {
      id: 'tcs',
      title: 'TCS Compliance on Overseas Tour Program Packages (Sec 206C(1G))',
      classification: 'CA / Legal Verification Advised',
      authority: 'Income Tax Department of India',
      whenRequired: 'Applicable when selling Overseas Tour Program Packages (OTPP) to Indian residents',
      estimatedCostInr: 'Pass-through tax collected from customer & deposited monthly/quarterly',
      timeline: 'Monthly deposit + quarterly Form 27EQ filing',
      details:
        'Indian sellers of overseas tour packages are required to collect Tax Collected at Source (TCS) under Section 206C(1G) of the Income Tax Act (historically 5% up to specified cumulative LRS/package thresholds and 20% above, subject to latest Finance Act amendments and PAN/Aadhaar rules). Note: selling standalone international hotel/flight without bundling may attract different treatment—verify exact structuring with your CA before issuing your first international invoice.',
      actionStep: 'Obtain TAN (if collecting TCS/deducting TDS) and lock a CA-verified international package invoicing template before launching outbound tours.',
    },
    {
      id: 'iata',
      title: 'IATA Accreditation vs B2B Air Consolidator Model',
      classification: 'Recommended Operational Best Practice',
      authority: 'International Air Transport Association (IATA)',
      whenRequired: 'Optional — NOT required to start a travel agency in India; needed only for direct BSP airline ticketing',
      estimatedCostInr: '₹0 via Consolidator (vs ₹10,00,000 – ₹25,00,000+ bank guarantee/fees for full IATA)',
      timeline: '2–5 days for B2B Consolidator onboarding',
      details:
        'Nearly 90% of successful startup agencies in India launch as Non-IATA agencies partnering with Tier-1 consolidators (TBO Tek, Akbar Travels, Riya Travel, TripJack). You get live GDS fares, corporate seats, and instant e-tickets without locking ₹15L+ in bank guarantees.',
      actionStep: 'Start on B2B consolidator portals for Year 1; evaluate IATA GoLite or full accreditation only after crossing ₹3 Cr+ annual air turnover.',
    },
    {
      id: 'tourism-dept',
      title: 'Ministry of Tourism (MoT) / TTDC Recognition',
      classification: 'Recommended Operational Best Practice',
      authority: 'Ministry of Tourism (Govt of India) / Tamil Nadu Tourism',
      whenRequired: 'Optional credibility accreditation; generally requires 1–2 years of audited operations & minimum turnover/office criteria',
      estimatedCostInr: '₹3,000 – ₹10,000 (application fees after eligibility)',
      timeline: 'Post Year 1 milestone',
      details:
        `Helps build trust for inbound NRI/foreign tourists and government tenders, though not legally required to open or operate ${meta.fullName}.`,
      actionStep: 'Maintain clean audited books and client feedback records in Year 1 to qualify in Year 2.',
    },
    {
      id: 'bank-pg',
      title: 'Current Bank Account, Payment Gateway & Client Agreements',
      classification: 'Recommended Operational Best Practice',
      authority: 'Scheduled Commercial Bank + RBI-licensed Payment Aggregator (Razorpay / Cashfree)',
      whenRequired: 'Before accepting customer deposits or running digital ads',
      estimatedCostInr: '₹10,000–₹25,000 MAB (Current Account) · ~2% MDR on cards / 0% on UPI',
      timeline: '5–10 working days',
      details:
        'Never mix personal UPI/savings accounts with agency client funds (creates GST/IT scrutiny). Draft clear Terms & Conditions covering airline cancellation penalties, hotel non-refundable clauses, force majeure, and visa rejection disclaimers.',
      actionStep: `Open Current Account in ${meta.fullName} name, activate UPI QR + Razorpay payment links, and attach PDF Terms to every quote.`,
    },
  ];
}

export const COMPLIANCE_ITEMS: ComplianceItem[] = getComplianceItems(DEFAULT_AGENCY_PROFILE);

export const BUDGET_TIERS: BudgetTierSummary[] = [
  {
    id: 'low',
    name: 'Low-Investment (Digital / Home Studio)',
    audience: 'Lean Solo Founder',
    setupModel: 'Home workspace in Chennai + mobile field visits + B2B consolidators',
    monthlyFixedOpexInr: 14000,
    targetMonthlyBookings: 8,
    breakEvenMonth: 'Month 2',
    recommendedFor: 'First-time founders validating demand with minimal fixed burn before renting an office.',
  },
  {
    id: 'medium',
    name: 'Medium-Investment (Hybrid Neighbourhood Office)',
    audience: 'Growing 2-Person Agency',
    setupModel: 'Compact 200–300 sq ft studio (Velachery / T. Nagar / Anna Nagar) + 1 Travel Executive',
    monthlyFixedOpexInr: 85000,
    targetMonthlyBookings: 20,
    breakEvenMonth: 'Month 3–4',
    recommendedFor: 'Building local Chennai walk-in trust for high-ticket family & honeymoon consultations.',
  },
  {
    id: 'premium',
    name: 'Premium (Full-Service High-Street Brand)',
    audience: 'Established Team (4–5 Staff)',
    setupModel: 'Prime 600 sq ft boutique office (Nungambakkam / Alwarpet / OMR) + 3 executives + aggressive ads',
    monthlyFixedOpexInr: 240000,
    targetMonthlyBookings: 45,
    breakEvenMonth: 'Month 5–6',
    recommendedFor: 'Funded launches targeting corporate accounts, luxury bespoke tours, and high brand visibility.',
  },
];

export const BUDGET_LINE_ITEMS: BudgetLineItem[] = [
  {
    item: 'Business Registration, Udyam, TN Shop Act & CA Setup',
    category: 'CapEx (One-Time)',
    low: 4500,
    medium: 12000,
    premium: 28000,
    note: 'Sole Prop + Udyam + GST vs LLP/Pvt Ltd + Trademark filing',
  },
  {
    item: 'Office Deposit, Interiors & Furniture',
    category: 'CapEx (One-Time)',
    low: 5000,
    medium: 65000,
    premium: 250000,
    note: 'Home desk vs 3-month rent deposit + signage + consultation table',
  },
  {
    item: 'Laptops, Smartphones & Office Hardware',
    category: 'CapEx (One-Time)',
    low: 0,
    medium: 38000,
    premium: 115000,
    note: 'Uses existing laptop in Low tier; dedicated dual workstations in Medium/Premium',
  },
  {
    item: 'Brand Identity, Domain, Website & Launch Collateral',
    category: 'CapEx (One-Time)',
    low: 12500,
    medium: 25000,
    premium: 65000,
    note: 'Logo, WordPress/Next.js site, WhatsApp Business catalog, visiting cards',
  },
  {
    item: 'B2B Portal Wallet Float (Flight/Hotel Instant Issuance)',
    category: 'CapEx (One-Time)',
    low: 6000,
    medium: 15000,
    premium: 50000,
    note: 'Refundable working float with TBO / Akbar / Riya for instant ticket holds',
  },
  {
    item: 'Office Rent, Electricity & Broadband (× 3 Months)',
    category: 'OpEx (Monthly × 3)',
    low: 4500,
    medium: 66000,
    premium: 195000,
    note: '₹1.5k internet (Low) · ₹22k/mo rent+utils (Med) · ₹65k/mo prime street (Prem)',
  },
  {
    item: 'Staff Salaries (Travel Consultants / Ops) (× 3 Months)',
    category: 'OpEx (Monthly × 3)',
    low: 0,
    medium: 66000,
    premium: 270000,
    note: 'Founder-led (Low) · 1 exec @ ₹22k/mo (Med) · 3 staff @ ₹30k avg (Prem)',
  },
  {
    item: 'Digital Ads (Google Search + Meta Lead Ads) (× 3 Months)',
    category: 'OpEx (Monthly × 3)',
    low: 24000,
    medium: 75000,
    premium: 180000,
    note: '₹8k/mo (Low) · ₹25k/mo (Med) · ₹60k/mo (Prem) targeted Chennai campaigns',
  },
  {
    item: 'CRM, Itinerary Software, Accounting & Misc Buffer (× 3 Months)',
    category: 'OpEx (Monthly × 3)',
    low: 13500,
    medium: 48000,
    premium: 75000,
    note: 'Canva, Zoho, travel, client hospitality & contingency reserve',
  },
];

export const TRAVEL_PACKAGES: TravelPackage[] = [
  {
    id: 'kerala-honeymoon',
    title: 'Munnar & Alleppey Private Houseboat Escape',
    scope: 'Domestic',
    theme: 'Honeymoon',
    duration: '4 Nights / 5 Days',
    departureNote: 'Ex-Chennai (Overnight Train / Indigo MAA–COK)',
    b2bNetCostInr: 29500,
    sellingPriceInr: 34999,
    pricingUnit: 'per couple (Land + Pvt Sedan + Houseboat)',
    pricingStrategy: 'Value-Plus Honeymoon Bundle: include complimentary flower bed & candlelit dinner (₹1,200 cost) to justify 15%+ margin.',
    highlights: ['2N Munnar boutique hill resort', '1N Private Deluxe Alleppey Houseboat', '1N Cochin heritage stay', 'AC Dzire/Etios all-inclusive'],
    seasonality: 'Sept – March (Peak Dec–Jan)',
    imageUrl: '/src/assets/images/package_kerala_honeymoon_1796106812129.jpg',
  },
  {
    id: 'bali-bliss',
    title: 'Bali Villas, Uluwatu & Nusa Penida Retreat',
    scope: 'International',
    theme: 'Honeymoon',
    duration: '5 Nights / 6 Days',
    departureNote: 'Ex-Chennai MAA (1-stop KUL/SIN — Airfare dynamic)',
    b2bNetCostInr: 41000,
    sellingPriceInr: 48500,
    pricingUnit: 'per person (Land Package, twin sharing)',
    pricingStrategy: 'Airfare Decoupling: quote attractive ₹48,500 land rate + live MAA flight ticket at actuals + ₹1,500 ticketing fee.',
    highlights: ['3N Ubud private pool villa + 2N Seminyak/Kuta 4-star', 'Nusa Penida West Island tour', 'Uluwatu Kecak sunset & Tanah Lot', 'Floating breakfast & airport transfers'],
    seasonality: 'April – October (Dry Season)',
    imageUrl: '/src/assets/images/package_bali_international_1796106812682.jpg',
  },
  {
    id: 'ooty-mysore',
    title: 'Nilgiris & Royal Mysore Family Circuit',
    scope: 'Domestic',
    theme: 'Family',
    duration: '4 Nights / 5 Days',
    departureNote: 'Ex-Chennai by AC Tempo Traveller / Innova / Shatabdi',
    b2bNetCostInr: 14200,
    sellingPriceInr: 16500,
    pricingUnit: 'per person (min 4 pax family group)',
    pricingStrategy: 'Tiered Family Pricing: price drops cleanly for 6+ pax groups to win extended Chennai family outings.',
    highlights: ['2N Ooty + 1N Coonoor + 1N Mysore 3-star family hotels', 'Nilgiri Mountain Toy Train assistance', 'Pykara, Doddabetta & Mysore Palace', 'Daily breakfast & Chennai roundtrip cab'],
    seasonality: 'Year-round (Peak April–May & Oct)',
  },
  {
    id: 'andaman-family',
    title: 'Andaman Coral & Havelock Island Explorer',
    scope: 'Domestic',
    theme: 'Family',
    duration: '4 Nights / 5 Days',
    departureNote: 'Direct 2h15m morning flights from Chennai (MAA–IXZ)',
    b2bNetCostInr: 22500,
    sellingPriceInr: 25999,
    pricingUnit: 'per person (excl. MAA–IXZ airfare)',
    pricingStrategy: 'Chennai Direct-Flight Wedge: highlight 2-hour direct flight from Chennai; bundle Makruzz ferry upgrades.',
    highlights: ['2N Port Blair + 2N Havelock beach resort', 'Radhanagar Beach & Elephant Beach boat trip', 'Cellular Jail Light & Sound Show', 'Private AC cab + Makruzz premium ferry'],
    seasonality: 'October – May',
  },
  {
    id: 'rameswaram-pilgrimage',
    title: 'Triveni South Temple & Rameswaram Yatra',
    scope: 'Domestic',
    theme: 'Pilgrimage',
    duration: '3 Nights / 4 Days',
    departureNote: 'Ex-Chennai Egmore (Vande Bharat / Overnight Train / AC Coach)',
    b2bNetCostInr: 11800,
    sellingPriceInr: 13800,
    pricingUnit: 'per person (min 6 pax group)',
    pricingStrategy: 'Senior-Friendly Assurance: bundle satvik vegetarian meals, temple darshan coordination & ground-floor hotel requests.',
    highlights: ['Madurai Meenakshi Amman Darshan', 'Rameswaram 22-Theertham & Dhanushkodi', 'Kanyakumari Vivekananda Rock & Sunrise', 'Clean AC rooms near temple corridors'],
    seasonality: 'Year-round (Peak Nov–Feb & Purattasi)',
    imageUrl: '/src/assets/images/package_rameswaram_heritage_1796112795278.jpg',
  },
  {
    id: 'thailand-escape',
    title: 'Bangkok & Phuket Island Hopping Express',
    scope: 'International',
    theme: 'Leisure',
    duration: '5 Nights / 6 Days',
    departureNote: 'Direct MAA–DMK / MAA–HKT flights (~3.5 hrs from Chennai)',
    b2bNetCostInr: 31500,
    sellingPriceInr: 36900,
    pricingUnit: 'per person (Land + Domestic Thai flight)',
    pricingStrategy: 'Fast-Turnaround Impulse Package: visa-exempt/easy entry positioning for Chennai long weekends & bachelor/family groups.',
    highlights: ['3N Phuket Patong 4-star + 2N Bangkok Sukhumvit', 'Phi Phi Island speedboat tour with lunch', 'Chao Phraya Dinner Cruise & Safari World', 'All airport transfers & English guide'],
    seasonality: 'November – April (Peak Dec–Feb)',
    imageUrl: '/src/assets/images/package_thailand_islands_1796112795072.jpg',
  },
  {
    id: 'sri-lanka-ramayana',
    title: 'Sri Lanka Scenic & Ramayana Heritage Trail',
    scope: 'International',
    theme: 'Pilgrimage',
    duration: '5 Nights / 6 Days',
    departureNote: 'Direct 1h20m flights from Chennai (MAA–CMB)',
    b2bNetCostInr: 34000,
    sellingPriceInr: 39500,
    pricingUnit: 'per person (Land + ETA Visa assistance)',
    pricingStrategy: 'Hyper-Local Chennai USP: shorter flight than Delhi! Target Mylapore/Adyar families & temple groups.',
    highlights: ['Kandy Tooth Relic Temple & Cultural Show', 'Nuwara Eliya Seetha Amman Kovil & Tea Estates', 'Bentota coastal resort + Colombo city tour', 'Indian/South Indian vegetarian meal options'],
    seasonality: 'Year-round (Dec–April West/South coast)',
  },
  {
    id: 'dubai-luxury',
    title: 'Dubai Family Spectacular & Desert Safari',
    scope: 'International',
    theme: 'Family',
    duration: '4 Nights / 5 Days',
    departureNote: 'Direct MAA–DXB flights (Emirates / Air India Express / IndiGo)',
    b2bNetCostInr: 44500,
    sellingPriceInr: 51500,
    pricingUnit: 'per person (Land + UAE 30-day Visa + Insurance)',
    pricingStrategy: 'All-Inclusive Visa + Sightseeing Anchor: eliminates hidden attraction upsell friction for families.',
    highlights: ['4N Bur Dubai / Al Barsha 4-star hotel', 'Burj Khalifa 124th Floor + Dubai Mall', 'Premium Red Dunes Desert Safari + BBQ', 'Marina Dhow Cruise & Museum of the Future exterior/Miracle Garden'],
    seasonality: 'October – March',
    imageUrl: '/src/assets/images/package_dubai_skyline_1796112795382.jpg',
  },
  {
    id: 'singapore-malaysia',
    title: 'Singapore & Kuala Lumpur Twin-Nation Tour',
    scope: 'International',
    theme: 'Family',
    duration: '6 Nights / 7 Days',
    departureNote: 'Direct MAA–SIN & KUL–MAA open-jaw flights',
    b2bNetCostInr: 62000,
    sellingPriceInr: 71000,
    pricingUnit: 'per person (Land + SG Visa + Coach)',
    pricingStrategy: 'Summer School-Break Hero Product: high ticket size (₹2.8L+ for a family of 4) yields ₹36,000+ net profit per family.',
    highlights: ['3N Singapore + Universal Studios + Night Safari', 'Gardens by the Bay & Sentosa Cable Car', '2N Kuala Lumpur + Genting Highlands cable car', 'Luxury AC coach SIN–KUL + South Indian meal access'],
    seasonality: 'April – June & Nov – Dec',
  },
  {
    id: 'corporate-mahabs',
    title: 'Corporate Leadership Offsite (ECR / Yelagiri)',
    scope: 'Domestic',
    theme: 'Corporate',
    duration: '1 Night / 2 Days',
    departureNote: 'Ex-OMR / Guindy Chennai by AC Luxury Coach',
    b2bNetCostInr: 6800,
    sellingPriceInr: 8200,
    pricingUnit: 'per employee (min 25 pax corporate batch)',
    pricingStrategy: 'Volume B2B Margin + GST Invoice: 17% margin with zero flight-ticketing complexity; builds recurring annual client.',
    highlights: ['4-star ECR beach resort / Yelagiri retreat', 'Conference hall + AV projector + 2 tea breaks', 'Team-building facilitator & gala dinner', 'GST Tax Invoice & single coordinator'],
    seasonality: 'Year-round (Peak Q1 & Q3)',
  },
];

export function getBrandIdentity(profile: AgencyProfile) {
  const meta = deriveAgencyMeta(profile);
  return {
    primaryName: meta.fullName,
    taglineOptions: [
      {
        tagline: 'Crafted Journeys. Trusted Care.',
        recommended: true,
        rationale: 'Short, dignified, balances bespoke curation with the personal accountability Chennai families & corporates seek.',
      },
      {
        tagline: 'From Chennai to the World, Effortlessly.',
        recommended: false,
        rationale: 'Strong geographic anchor for local search and airport convenience messaging.',
      },
      {
        tagline: 'Your Journey, Thoughtfully Planned.',
        recommended: false,
        rationale: 'Warm, approachable tone ideal for honeymooners and senior pilgrimage groups.',
      },
    ],
    positioningStatement: `For Chennai families, newlyweds, temple groups, and growing corporates who are tired of impersonal booking portals and hidden itinerary surprises, ${meta.fullName} is a trusted local travel advisor delivering transparent INR pricing, vetted hotels, and 24/7 WhatsApp concierge support from takeoff to safe return.`,
    valuePropositionPillars: [
      {
        title: 'Zero Hidden-Cost Pricing',
        detail: 'Itemized quotes separating flight actuals, taxes/GST, visa fees, and hotel categories clearly.',
      },
      {
        title: 'Chennai-Origin Expertise',
        detail: 'Itineraries timed around MAA flight schedules, Chennai train departures, and South Indian meal preferences.',
      },
      {
        title: 'Single Point of Accountability',
        detail: `Direct access on ${meta.formattedPhone} during travel disruptions—never an automated call center.`,
      },
      {
        title: 'Bilingual Cultural Warmth',
        detail: 'Comfortable consultations in both English and Tamil for elders, parents, and corporate admins alike.',
      },
    ],
    visualTokens: [
      { label: 'Andaman Lagoon', hex: '#0A363D', usage: 'Primary wordmark, sidebar, proposal cover panels' },
      { label: 'Coastal Teal', hex: '#0F766E', usage: 'Buttons, website highlights, itinerary route lines' },
      { label: 'Warm Travertine', hex: '#FAF8F4', usage: 'Clean proposal PDFs, website background canvas' },
      { label: 'Sunlit Brass', hex: '#B45309', usage: 'Luxury honeymoon/pilgrimage borders and crests' },
    ],
  };
}

export const BRAND_IDENTITY = getBrandIdentity(DEFAULT_AGENCY_PROFILE);

export function getDigitalChannels(profile: AgencyProfile): DigitalChannel[] {
  const meta = deriveAgencyMeta(profile);
  return [
    {
      platform: 'Google Business Profile (GBP)',
      setupPriority: 'Week 1',
      monthlyToolCostInr: 0,
      keySetupActions: [
        'Verify profile under primary category "Travel Agency" + secondary "Tour Operator" & "Airline Ticket Agency".',
        'List all core services (Honeymoon, International, Pilgrimage, Corporate) with Chennai area keywords.',
        'Upload 15+ real high-res photos (logo, workspace, sample itinerary lookbooks) & weekly Google Posts.',
        `Enable Messaging / Call tracking to ${meta.formattedPhone} and collect first 20 five-star Google reviews from early clients.`,
      ],
      chennaiOptimization: 'Target "best travel agency in Chennai", "Thailand package from Chennai", "Kerala tour operator Chennai".',
    },
    {
      platform: 'WhatsApp Business App (then API)',
      setupPriority: 'Week 1',
      monthlyToolCostInr: 0,
      keySetupActions: [
        `Register dedicated business number ${meta.rawPhone} with verified ${meta.shortName} logo, Chennai hours, and website link.`,
        'Build 10 Catalog items (Ooty, Kerala, Andaman, Thailand, Dubai, Bali, Sri Lanka, Singapore, Pilgrimage, Corporate).',
        'Configure Greeting Message, Away Message, and Quick Replies (/quote, /docs, /payment, /terms).',
        'Tag leads with color labels: New Enquiry, Quote Sent, Follow-up, Confirmed, Travelled (for referral loop).',
      ],
      chennaiOptimization: '80%+ of Chennai travel enquiries close on WhatsApp—use 2-slide PDF mini-brochures optimized for mobile viewing.',
    },
    {
      platform: 'High-Converting Agency Website',
      setupPriority: 'Week 2',
      monthlyToolCostInr: 650,
      keySetupActions: [
        `Register .in or .com domain (e.g., ${meta.domainIn} / ${meta.domainCom}) via Hostinger/Cloudflare.`,
        'Launch fast mobile-first site with 5 core landing pages: Domestic, International, Honeymoon, Pilgrimage, Corporate.',
        'Embed direct "Get Quote on WhatsApp" & 4-field Callback Form (Destination, Month, Pax, Phone) on every package.',
        'Add Trust Section: Registered office/contact, B2B partner assurances, transparent Terms & Cancellation policy.',
      ],
      chennaiOptimization: 'Create dedicated SEO landing pages for "Packages from Chennai (MAA)" to capture high-intent searchers.',
    },
    {
      platform: 'Instagram & Facebook Page',
      setupPriority: 'Week 2',
      monthlyToolCostInr: 0,
      keySetupActions: [
        `Set handle ${meta.handle} (consistent across IG, FB, YouTube) with ${meta.rawPhone} CTA button.`,
        'Content Mix (3–4 posts/week): 2 destination budget breakdown Reels, 1 carousel ("5 Things Before Booking Bali from Chennai"), 1 client review/departure story.',
        'Pin 3 Story Highlights: Ex-Chennai Deals, Happy Travellers, Visa & FAQ.',
        'Connect IG + FB Business Suite to run Click-to-WhatsApp Meta Lead Ads.',
      ],
      chennaiOptimization: 'Post short 30-second Tamil + English voiceover Reels explaining total trip cost from Chennai—huge organic shareability.',
    },
    {
      platform: 'YouTube Shorts & Justdial / Sulekha',
      setupPriority: 'Week 3–4',
      monthlyToolCostInr: 0,
      keySetupActions: [
        'Repurpose Instagram Reels directly to YouTube Shorts with Chennai destination titles.',
        'Create free verified business listings on Justdial, Sulekha Chennai, and WedMeGood (for honeymoon leads).',
        'Skip paid Justdial packages initially—evaluate ROI only after testing Google & Meta ads first.',
      ],
      chennaiOptimization: 'WedMeGood & local Chennai wedding directories convert warm honeymoon enquiries at high ticket values.',
    },
  ];
}

export const DIGITAL_CHANNELS: DigitalChannel[] = getDigitalChannels(DEFAULT_AGENCY_PROFILE);

export function getSoftwareStack(profile: AgencyProfile): SoftwareTool[] {
  const meta = deriveAgencyMeta(profile);
  return [
    {
      category: 'Design & Itinerary PDFs',
      toolName: 'Canva Pro',
      monthlyCostInr: 500,
      purpose: 'Branded PDF itineraries, Instagram Reels covers, WhatsApp festive flyers',
      alternative: 'Canva Free (₹0) in Month 1',
    },
    {
      category: 'CRM & Lead Pipeline',
      toolName: 'Zoho CRM (Free / Standard) or Google Sheets + WhatsApp Labels',
      monthlyCostInr: 0,
      purpose: 'Track enquiry date, destination, budget, quote status, and payment due dates',
      alternative: 'Sembark / TripClap Travel CRM (₹1,500–₹2,500/mo once >50 leads/mo)',
    },
    {
      category: 'GST Invoicing & Books',
      toolName: 'Zoho Books (Free tier <₹20L) / Vyapar',
      monthlyCostInr: 0,
      purpose: 'SAC 998552 invoices, expense tracking, TCS/GST ledger ready for CA',
      alternative: 'TallyPrime (via CA)',
    },
    {
      category: 'Payments & UPI Links',
      toolName: 'Razorpay / Cashfree + Business UPI QR',
      monthlyCostInr: 0,
      purpose: 'Zero setup fee; instant payment links for booking advances (0% UPI / ~2% card MDR)',
      alternative: 'Direct NEFT/IMPS for large ₹1L+ bookings to save MDR',
    },
    {
      category: 'Domain, Email & Hosting',
      toolName: 'Hostinger Business + Google Workspace / Zoho Mail',
      monthlyCostInr: 650,
      purpose: `Professional ${meta.email} email + fast landing website`,
      alternative: 'Zoho Mail Free Forever (up to 5 users)',
    },
  ];
}

export const SOFTWARE_STACK: SoftwareTool[] = getSoftwareStack(DEFAULT_AGENCY_PROFILE);

export function getEnquirySop(profile: AgencyProfile): EnquiryStep[] {
  const meta = deriveAgencyMeta(profile);
  return [
    {
      stepNumber: '01',
      stage: 'Instant Acknowledgement',
      sla: 'Under 5 Minutes',
      ownerAction: 'Respond on WhatsApp/Call confirming receipt + ask 4 quick qualifiers (Dates, Pax & Kids ages, Departing City, Hotel tier 3★/4★/5★).',
      conversionTip: 'Speed wins 50% of travel deals—most agencies reply next day.',
    },
    {
      stepNumber: '02',
      stage: '5-Minute Discovery Call',
      sla: 'Within 30 Minutes',
      ownerAction: `Call on ${meta.rawPhone} to gauge real budget comfort, meal restrictions (Veg/Jain/Halal), senior mobility needs, and passport/visa readiness.`,
      conversionTip: `Hearing a calm, knowledgeable human voice immediately differentiates ${meta.shortName} from automated aggregators.`,
    },
    {
      stepNumber: '03',
      stage: '2-Option Branded Quote',
      sla: 'Within 4 Hours (Domestic) / 8 Hours (Intl)',
      ownerAction: 'Send a clean PDF with Option A (Value 3★/4★) & Option B (Recommended Comfort 4★/5★), clear inclusions/exclusions, and exact payment schedule.',
      conversionTip: 'Never send 1 price or 5 options—two options anchor value and reduce decision paralysis.',
    },
    {
      stepNumber: '04',
      stage: 'Structured Follow-Up Cadence',
      sla: 'Day 1 · Day 3 · Day 7',
      ownerAction: 'Day 1: Confirm quote received & check hotel feedback. Day 3: Share live flight seat/fare movement update. Day 7: Offer alternative dates or polite closure.',
      conversionTip: 'Share a real hotel video or past traveller photo on Day 2 instead of asking "Any update sir?".',
    },
    {
      stepNumber: '05',
      stage: 'Token Deposit, KYC & Pre-Trip Brief',
      sla: 'At Confirmation',
      ownerAction: 'Collect 40% advance (100% of non-refundable flights), passport/ID copies, issue GST/Booking Receipt, and hold a T-3 days WhatsApp briefing.',
      conversionTip: `Create a dedicated WhatsApp Trip Group ("${meta.shortName} x [Client Name] Bali Trip") 48 hours before travel for live support.`,
    },
  ];
}

export const ENQUIRY_SOP: EnquiryStep[] = getEnquirySop(DEFAULT_AGENCY_PROFILE);

export function getWhatsappTemplates(profile: AgencyProfile): WhatsAppTemplate[] {
  const meta = deriveAgencyMeta(profile);
  return [
    {
      id: 'first-reply',
      title: 'First Enquiry Response (Under 5 Mins)',
      useCase: 'When a new lead messages from Google, Instagram, or referral',
      message: `Vanakkam! Thank you for reaching out to *${meta.fullName}, Chennai* (${meta.formattedPhone}).

To craft the best itinerary & pricing for you, please share 4 quick details:
1. Preferred Destination & Travel Month/Dates:
2. Number of Adults & Children (with ages):
3. Preferred Stay Category (Comfort 3★ / Premium 4★ / Luxury 5★):
4. Departure City (Chennai / Other):

Once you reply, I will share 2 tailored options within a few hours!`,
    },
    {
      id: 'quote-delivery',
      title: 'Branded Quote Delivery Message',
      useCase: 'Sending the PDF itinerary on WhatsApp',
      message: `Hi [Client Name], please find attached two curated options from *${meta.fullName}* for your [Destination] trip ([Dates]).

• *Option A (Smart Comfort):* ₹[Price A] / person
• *Option B (Recommended Upgrade):* ₹[Price B] / person

Both quotes clearly list hotel names, private cab transfers, and inclusions—zero hidden charges. Please note airfares are live and subject to seat availability.

Can we connect for a quick 5-minute call at [Time] to fine-tune the hotels?`,
    },
    {
      id: 'day3-followup',
      title: 'Value-Add Day 3 Follow-Up',
      useCase: 'Reviving an unresponsive quote without sounding pushy',
      message: `Hi [Client Name], hope your week is going well! Quick update on your [Destination] dates—our partner hotel in [Location] currently has only a few rooms left in that category, and the Chennai flight fare has moved slightly by ₹[Amount].

Would you like me to lock the hotel rooms on a refundable hold while you finalize with family? Happy to tweak the itinerary if needed.`,
    },
    {
      id: 'post-trip-review',
      title: 'Post-Trip Review & Referral Loop',
      useCase: '48 hours after client returns safely to Chennai',
      message: `Welcome back to Chennai, [Client Name]! Hope you and your family had wonderful memories on your [Destination] holiday with *${meta.fullName}*.

Since we are a growing Chennai travel brand, your 30-second feedback means everything to us. Could you share a quick Google review here: [Google Review Link]

Also, as part of our ${meta.shortName} Family Circle, if you refer any friend or colleague who books a holiday, you receive a *₹1,500 travel credit* on your next trip!`,
    },
  ];
}

export const WHATSAPP_TEMPLATES: WhatsAppTemplate[] = getWhatsappTemplates(DEFAULT_AGENCY_PROFILE);

export function getSupplierCategories(profile: AgencyProfile): SupplierCategory[] {
  const meta = deriveAgencyMeta(profile);
  return [
    {
      id: 'consolidators',
      partnerType: 'B2B Air & Hotel Consolidators',
      examplesIndia: 'TBO Tek (Travel Boutique Online), Akbar Travels B2B, Riya Travel, TripJack',
      onboardingRequirements: 'PAN, Udyam/Shop Act certificate, Cancelled Cheque, GST (if registered), ₹5,000–₹15,000 initial wallet load',
      marginOrCommission: 'Flights: ₹200–₹800 markup + small PLB incentives; Hotels: 8%–15% B2B net discount over OTA public rates',
      approachScript:
        'Register online as an "Independent Travel Agent" via their Chennai regional office (Nungambakkam/T. Nagar sales rep). Ask for your dedicated Key Account Manager (KAM) contact for group fare quotes (10+ pax).',
      redFlags: 'Never accept a B2B sub-agent account from an unverified freelancer; always sign directly with the primary B2B portal.',
    },
    {
      id: 'dmcs',
      partnerType: 'Destination Management Companies (DMCs)',
      examplesIndia: 'Specialized local land operators in Kochi (Kerala), Port Blair (Andaman), Bangkok, Dubai, Denpasar (Bali), Colombo',
      onboardingRequirements: `Agency letterhead/email (${meta.email}), GST/Udyam proof, WhatsApp business verification`,
      marginOrCommission: '12%–18% net B2B rates below retail packages; zero upfront deposit until guest books',
      approachScript:
        `"Hello [DMC Name], I run ${meta.fullName} in Chennai. We focus on Tamil Nadu family, honeymoon, and group departures. Could you share your B2B net tariff sheets for 3★/4★/5★ land packages ex-airport and your 24/7 ground support SOP?"`,
      redFlags: 'Verify at least 2 active India agency references, check Google reviews of their local fleet, and pay in milestones (never 100% 30 days ahead to an unknown new DMC).',
    },
    {
      id: 'hotels',
      partnerType: 'Direct Hotels & Tamil Nadu Resorts',
      examplesIndia: 'Mahabalipuram ECR resorts, Ooty/Kodaikanal/Yelagiri boutique properties, Rameswaram/Tirupati stays',
      onboardingRequirements: 'Trade introduction email + estimated monthly room-night commitment + visiting card/website',
      marginOrCommission: '15%–25% Contracted Travel Agent (TA) Rack Rate discount + complimentary upgrades for VIP/honeymoon guests',
      approachScript:
        'Visit or email the Reservations/Sales Manager on weekdays (Tue–Thu). Offer guaranteed off-peak or corporate offsite volumes in exchange for contracted B2B rates.',
      redFlags: 'Ensure clear cut-off dates for group room blocks and written confirmation of GST-inclusive vs exclusive rates.',
    },
    {
      id: 'transport',
      partnerType: 'Chennai Tourist Fleet & Coach Operators',
      examplesIndia: 'Verified fleet owners in Koyambedu, Guindy, Velachery, Madurai & Coimbatore hubs (Innova Crysta, Urbania, 18/35-seater coaches)',
      onboardingRequirements: 'Vendor KYC (RC, All-India/TN Permit, Commercial Insurance, Driver badge) + Service Level Agreement',
      marginOrCommission: '10%–15% B2B trade rate below consumer cab apps',
      approachScript:
        'Inspect vehicles physically before assigning to family/NRI clients. Lock fixed km/day tariffs, driver bata, toll/permit clarity, and strict "no smoking/polite Tamil-English driver" rules.',
      redFlags: 'Avoid unverified aggregator drivers for multi-day family tours; always keep 1 backup fleet partner on standby.',
    },
    {
      id: 'insurance-visa',
      partnerType: 'Travel Insurance, Visa & Forex Partners',
      examplesIndia: 'Tata AIG / ICICI Lombard / Bajaj Allianz (POSP/Agency tie-up), VFS-compliant visa desks, RBI-authorized AD-II Forex dealers (Thomas Cook / Orient Exchange)',
      onboardingRequirements: 'Agency registration + PAN + Bank details',
      marginOrCommission: 'Insurance: 15%–25% commission; Forex/Sim referrals: ₹200–₹500 per traveller; Visa handling fee: ₹1,000–₹2,500/pax',
      approachScript:
        'Tie up with a local Chennai RBI-licensed AD-II Forex branch near T. Nagar/Nungambakkam for doorstep forex cards and zero-hassle visa documentation support.',
      redFlags: 'Never deal with unauthorized cash forex brokers—strictly refer only to RBI-authorized dealers.',
    },
  ];
}

export const SUPPLIER_CATEGORIES: SupplierCategory[] = getSupplierCategories(DEFAULT_AGENCY_PROFILE);

export function getRoadmapWeeks(profile: AgencyProfile): RoadmapWeek[] {
  const meta = deriveAgencyMeta(profile);
  return [
    {
      week: 1,
      phase: 'Phase 1: Foundation (Days 1–30)',
      title: 'Legal Identity, Bank Account & Brand Assets',
      expectedExpenseInr: 12000,
      kpiTarget: 'Udyam + Entity filed · Current Account initiated · Brand kit ready',
      tasks: [
        { id: 'w1-1', text: 'Finalize business structure with CA (Proprietorship/LLP) & apply for free Udyam MSME registration.' },
        { id: 'w1-2', text: 'Verify applicability & apply for TN Shops & Establishments + GST (if targeting corporates/immediate threshold).' },
        { id: 'w1-3', text: `Open Current Bank Account in ${meta.fullName} name & activate UPI QR / Razorpay.` },
        { id: 'w1-4', text: `Design clean ${meta.shortName} logo, colour palette, PDF quote template & WhatsApp Business profile on ${meta.rawPhone}.` },
      ],
    },
    {
      week: 2,
      phase: 'Phase 1: Foundation (Days 1–30)',
      title: 'Supplier Onboarding & Core Package Sheet',
      expectedExpenseInr: 15000,
      kpiTarget: '3 B2B portals active · 6 verified DMCs · 10 priced packages ready',
      tasks: [
        { id: 'w2-1', text: 'Onboard with 2–3 Tier-1 B2B consolidators (TBO Tek, Akbar Travels, Riya) & load ₹10k initial wallet float.' },
        { id: 'w2-2', text: 'Shortlist & verify 2 DMCs each for Kerala, Andaman, Thailand, Dubai, Bali, and Sri Lanka.' },
        { id: 'w2-3', text: 'Verify 2 Chennai tourist vehicle vendors (Sedan, Innova Crysta, Tempo Traveller) & inspect fleet.' },
        { id: 'w2-4', text: 'Build internal cost-sheet & branded PDFs for the 10 signature Ex-Chennai packages.' },
      ],
    },
    {
      week: 3,
      phase: 'Phase 1: Foundation (Days 1–30)',
      title: 'Website Launch, Google Business Profile & Social Setup',
      expectedExpenseInr: 14000,
      kpiTarget: 'Live mobile-first website · GBP verified · 10 WhatsApp Catalog items',
      tasks: [
        { id: 'w3-1', text: `Launch ${meta.shortName} website with 5 core landing pages & instant WhatsApp enquiry buttons.` },
        { id: 'w3-2', text: 'Create & verify Google Business Profile (Chennai) with 15+ visuals and complete service list.' },
        { id: 'w3-3', text: `Launch Instagram (${meta.handle}), Facebook Page & populate 10 WhatsApp Business catalog packages.` },
        { id: 'w3-4', text: 'Finalize Client Booking Terms, Cancellation Policy & CA-reviewed invoice/TCS workflow.' },
      ],
    },
    {
      week: 4,
      phase: 'Phase 1: Foundation (Days 1–30)',
      title: 'Warm Network Launch & First 5 Bookings',
      expectedExpenseInr: 6000,
      kpiTarget: '25+ warm enquiries · 3–5 initial bookings · ₹25k+ gross margin',
      tasks: [
        { id: 'w4-1', text: 'Send personal launch announcement to 150+ Chennai family, alumni & professional contacts.' },
        { id: 'w4-2', text: `Introduce ${meta.fullName} to 10 local Chennai wedding planners, HR admins & apartment associations.` },
        { id: 'w4-3', text: 'Publish first 4 Instagram Reels & 4 Google Business Profile posts featuring Ex-Chennai weekend/holiday deals.' },
        { id: 'w4-4', text: 'Collect first 5–8 Google Reviews from flight/hotel/weekend package early customers.' },
      ],
    },
    {
      week: 5,
      phase: 'Phase 2: Traction (Days 31–60)',
      title: 'Paid Search & Meta Lead Ads Kickoff',
      expectedExpenseInr: 18000,
      kpiTarget: '35+ qualified leads · CPL < ₹220 · 5-min WhatsApp SLA maintained',
      tasks: [
        { id: 'w5-1', text: 'Launch Google Search Ads (₹350/day) targeting Chennai high-intent keywords (Kerala, Andaman, Thailand, Dubai).' },
        { id: 'w5-2', text: 'Launch Meta Click-to-WhatsApp ads (₹300/day) with 2 top-converting packages (Bali Honeymoon & Kerala).' },
        { id: 'w5-3', text: 'Enforce 5-step Enquiry-to-Booking SOP and log every lead in Zoho CRM / tracking sheet.' },
      ],
    },
    {
      week: 6,
      phase: 'Phase 2: Traction (Days 31–60)',
      title: 'Corporate OMR/Guindy Outreach & B2B Ties',
      expectedExpenseInr: 5000,
      kpiTarget: '30 SMEs contacted · 5 HR meetings · 1st corporate retainer/offsite quote',
      tasks: [
        { id: 'w6-1', text: 'Create a dedicated 2-page Corporate Travel & Offsite Deck (highlighting GST billing & 24/7 support).' },
        { id: 'w6-2', text: 'Reach out to 30 SMEs & tech startups in OMR, Guindy & Ambattur via LinkedIn + direct visits.' },
        { id: 'w6-3', text: 'Pitch 1N/2N Mahabalipuram/Yelagiri team offsite packages to HR & Admin heads.' },
      ],
    },
    {
      week: 7,
      phase: 'Phase 2: Traction (Days 31–60)',
      title: 'Tamil & English Reels Engine + Referral Program',
      expectedExpenseInr: 8000,
      kpiTarget: '12 Reels published · 15+ Google Reviews · ₹1,500 Referral Card live',
      tasks: [
        { id: 'w7-1', text: 'Produce 4 high-clarity Reels breaking down real Ex-Chennai budgets (e.g., "4 Days in Thailand Under ₹37k").' },
        { id: 'w7-2', text: `Launch "${meta.shortName} Family Circle" ₹1,500 referral voucher sent to every returning traveller.` },
        { id: 'w7-3', text: 'Audit Meta & Google ad conversion costs; pause low-ROAS keywords and double down on winners.' },
      ],
    },
    {
      week: 8,
      phase: 'Phase 2: Traction (Days 31–60)',
      title: 'Month 2 Financial Audit & Margin Optimization',
      expectedExpenseInr: 12000,
      kpiTarget: '10–14 bookings closed in Month 2 · ₹1.1L+ gross profit',
      tasks: [
        { id: 'w8-1', text: 'Review Month 2 P&L: compare airfare vs package margins, supplier turnaround times, and CAC.' },
        { id: 'w8-2', text: 'Renegotiate net DMC rates on top 2 destinations based on cumulative booking volume.' },
        { id: 'w8-3', text: 'Build a WhatsApp Broadcast list (opt-in only) segmented by Honeymoon, Family, and Pilgrimage.' },
      ],
    },
    {
      week: 9,
      phase: 'Phase 3: Scale (Days 61–90)',
      title: 'First Fixed-Departure Group Tour Launch',
      expectedExpenseInr: 15000,
      kpiTarget: '12–16 group seats launched (Sri Lanka / Rameswaram / Thailand)',
      tasks: [
        { id: 'w9-1', text: `Announce ${meta.shortName}’s first Chennai Tamil-escorted Group Departure (12–16 pax) 45 days ahead.` },
        { id: 'w9-2', text: 'Promote group tour via Mylapore/Anna Nagar senior networks, WhatsApp Status & targeted Meta ads.' },
        { id: 'w9-3', text: 'Lock refundable group airfare blocks or early-bird hotel inventory once 8 deposits clear.' },
      ],
    },
    {
      week: 10,
      phase: 'Phase 3: Scale (Days 61–90)',
      title: 'Customer Trust Proof & Local Partnerships',
      expectedExpenseInr: 10000,
      kpiTarget: '25+ Google Reviews (4.8★+) · 3 active local partner channels',
      tasks: [
        { id: 'w10-1', text: `Share 4 authentic video/photo client testimonials from early ${meta.shortName} trips across IG, GBP & website.` },
        { id: 'w10-2', text: 'Co-host a weekend travel desk or exclusive offer with 2 Chennai apartment communities / clubs.' },
        { id: 'w10-3', text: 'Standardize pre-departure gift/kit (branded luggage tag + printed itinerary folder for high-ticket bookings).' },
      ],
    },
    {
      week: 11,
      phase: 'Phase 3: Scale (Days 61–90)',
      title: 'Team Capacity & Operational Automation',
      expectedExpenseInr: 18000,
      kpiTarget: 'CRM automated · First hire/intern onboarded if >18 bookings/mo',
      tasks: [
        { id: 'w11-1', text: 'Evaluate hiring 1 Travel Sales/Operations Executive or paid intern if monthly enquiries exceed 100.' },
        { id: 'w11-2', text: 'Set up WhatsApp automated follow-up reminders & standardized vendor payment calendar.' },
        { id: 'w11-3', text: 'Verify quarterly GST / TCS / TDS filings cleanly with Chartered Accountant.' },
      ],
    },
    {
      week: 12,
      phase: 'Phase 3: Scale (Days 61–90)',
      title: '90-Day Milestone Review & Quarter 2 Growth Plan',
      expectedExpenseInr: 12000,
      kpiTarget: '18–25 cumulative bookings/mo run-rate · ₹1.8L–₹2.5L monthly gross profit',
      tasks: [
        { id: 'w12-1', text: 'Complete 90-day retrospective: top destinations, best-performing Chennai neighbourhoods, net profit vs budget.' },
        { id: 'w12-2', text: 'Lock Q2 seasonal calendar (Summer Europe/Singapore/Kashmir or Monsoon Kerala/Coorg campaigns).' },
        { id: 'w12-3', text: 'Decide on physical office upgrade (if currently Low-Investment home model) backed by confirmed cash flow.' },
      ],
    },
  ];
}

export const ROADMAP_WEEKS: RoadmapWeek[] = getRoadmapWeeks(DEFAULT_AGENCY_PROFILE);

export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
