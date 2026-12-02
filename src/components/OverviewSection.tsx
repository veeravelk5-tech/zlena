import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  MapPin,
  Phone,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import {
  AgencyProfile,
  BUDGET_LINE_ITEMS,
  ROADMAP_WEEKS,
  SectionId,
  deriveAgencyMeta,
  formatInr,
} from '../data/strategyData';

interface OverviewSectionProps {
  agencyProfile: AgencyProfile;
  completedTaskIds: string[];
  onNavigate: (section: SectionId) => void;
  onEditAgency: () => void;
}

export const OverviewSection: React.FC<OverviewSectionProps> = ({
  agencyProfile,
  completedTaskIds,
  onNavigate,
  onEditAgency,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const meta = deriveAgencyMeta(agencyProfile);

  const totalTasks = ROADMAP_WEEKS.reduce((acc, w) => acc + w.tasks.length, 0);
  const completedCount = completedTaskIds.length;
  const progressPct = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;

  const lowCapital = BUDGET_LINE_ITEMS.reduce((sum, item) => sum + item.low, 0);
  const medCapital = BUDGET_LINE_ITEMS.reduce((sum, item) => sum + item.medium, 0);
  const premCapital = BUDGET_LINE_ITEMS.reduce((sum, item) => sum + item.premium, 0);
  const roadmapTotalOutlay = ROADMAP_WEEKS.reduce((sum, w) => sum + w.expectedExpenseInr, 0);

  const quickModules: {
    id: SectionId;
    index: string;
    title: string;
    summary: string;
    metric: string;
  }[] = [
    {
      id: 'business-model',
      index: '01',
      title: 'Business Model & Chennai Segments',
      summary: '10 revenue verticals ranked by margin plus 6 high-yield Chennai & Tamil Nadu buyer clusters.',
      metric: '10 Verticals · 6 Segments',
    },
    {
      id: 'compliance',
      index: '02',
      title: 'India Compliance, GST & Licences',
      summary: 'Distinguishes verified statutory obligations (GST, TCS, TN Shop Act) from optional credentials (IATA, MoT).',
      metric: '8 Regulatory Checkpoints',
    },
    {
      id: 'budget',
      index: '03',
      title: 'Startup Budget & Profit Simulator',
      summary: 'Compare Low, Medium, and Premium launch capital models and simulate monthly net profit in INR.',
      metric: `${formatInr(lowCapital)} – ${formatInr(premCapital)}`,
    },
    {
      id: 'packages',
      index: '04',
      title: 'Domestic & International Packages',
      summary: '10 Ex-Chennai flagship packages with B2B net cost, retail pricing, margin %, and bundling strategy.',
      metric: '11% – 17% Gross Margins',
    },
    {
      id: 'brand-digital',
      index: '05',
      title: 'Brand Identity & Digital Stack',
      summary: `${meta.shortName} positioning, tagline selection, GBP/WhatsApp/Instagram setup, and lean monthly SaaS costs.`,
      metric: '~₹1,150/mo Lean Tech',
    },
    {
      id: 'acquisition',
      index: '06',
      title: 'Acquisition & Enquiry-to-Booking SOP',
      summary: '5-minute response SLA, dual-option quote workflow, and copy-ready WhatsApp conversion scripts.',
      metric: '4 Ready Templates',
    },
    {
      id: 'partnerships',
      index: '07',
      title: 'Supplier & Consolidator Playbook',
      summary: 'How to onboard TBO/Akbar/Riya, vet DMCs, contract Chennai tourist fleets, and secure credit.',
      metric: '5 Partner Categories',
    },
    {
      id: 'roadmap',
      index: '08',
      title: '90-Day Weekly Execution Tracker',
      summary: '12-week actionable launch calendar with KPIs, weekly budgets, and saved progress.',
      metric: `${completedCount}/${totalTasks} Tasks Done`,
    },
  ];

  return (
    <div className="space-y-8">
      <section className="bg-white border border-stone-200 rounded-lg overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 md:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                <span className="font-semibold text-teal-800">Executive Launch Blueprint</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-stone-400" />
                  {meta.city}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 font-mono-num">
                  <Phone className="w-3.5 h-3.5 text-stone-400" />
                  {meta.formattedPhone}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <h1 className="text-2xl md:text-3xl font-bold text-stone-900 tracking-tight text-balance">
                  {meta.fullName}: Launch &amp; Profitability Strategy
                </h1>
                <button
                  type="button"
                  onClick={onEditAgency}
                  className="px-3 py-1.5 text-xs font-medium text-teal-800 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  Change Agency Name
                </button>
              </div>

              <p className="text-stone-600 text-sm md:text-base leading-relaxed">
                An operational playbook tailored to the Chennai &amp; Tamil Nadu travel market. Built to
                move {meta.shortName} from Day-1 legal setup and B2B consolidator onboarding to sustainable ₹1.8L+
                monthly gross profit within 90 days—prioritizing high-margin holiday packages, corporate
                offsites, and rapid WhatsApp conversion.
              </p>
            </div>

            <div className="bg-[#FAF8F4] border border-stone-200 rounded-md p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-stone-800">90-Day Execution Readiness</span>
                <span className="text-xs font-mono-num font-semibold text-teal-800">
                  {completedCount}/{totalTasks} milestones ({progressPct}%)
                </span>
              </div>
              <div className="w-full h-2 bg-stone-200 rounded-sm overflow-hidden">
                <div
                  className="h-full bg-teal-700 transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <p className="text-xs text-stone-600">
                  Track weekly launches, ad budgets, and supplier registrations.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('roadmap')}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0A363D] hover:bg-teal-800 rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  Open 90-Day Checklist
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-full bg-stone-100">
            {!heroImgFailed ? (
              <img
                src="/src/assets/images/travel_hero_banner_1796112796050.jpg"
                alt="Sunlit coastal travel veranda overlooking turquoise sea at sunrise"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-[#0A363D] text-stone-200 gap-2 p-6">
                <Compass className="w-8 h-8 text-amber-300" />
                <span className="text-xs font-medium">Chennai to the World</span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 text-white space-y-1">
              <div className="text-xs text-amber-300 font-medium">
                Crafted Journeys · Trusted Care
              </div>
              <div className="text-sm font-semibold">
                Ex-Chennai Domestic, Honeymoon, Pilgrimage &amp; Global Holidays
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-6 md:px-8 border-t border-stone-200 bg-white">
          <div className="space-y-1">
            <p className="text-xs text-stone-500">Lean Launch Capital (3-Mo Runway)</p>
            <p className="text-xl font-bold font-mono-num text-stone-900">{formatInr(lowCapital)}</p>
            <p className="text-xs text-stone-600">Hybrid studio model: {formatInr(medCapital)}</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-stone-500">90-Day Planned Cash Outlay</p>
            <p className="text-xl font-bold font-mono-num text-stone-900">{formatInr(roadmapTotalOutlay)}</p>
            <p className="text-xs text-stone-600">Setup + ads + B2B wallet float</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-stone-500">Target Package Margin Band</p>
            <p className="text-xl font-bold font-mono-num text-emerald-700">11% – 15%</p>
            <p className="text-xs text-stone-600">₹15k–₹17k profit per Intl/Honeymoon trip</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-stone-500">Enquiry Response SLA</p>
            <p className="text-xl font-bold font-mono-num text-teal-800">&lt; 5 Mins</p>
            <p className="text-xs text-stone-600">2-option PDF quote within 4–8 hours</p>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-stone-200 rounded-lg p-5 space-y-2">
          <div className="flex items-center gap-2 text-stone-900 font-semibold text-sm">
            <TrendingUp className="w-4 h-4 text-teal-700 shrink-0" />
            <span>Core Strategic Thesis</span>
          </div>
          <p className="text-xs text-stone-600 leading-relaxed">
            Avoid competing with MakeMyTrip/Cleartrip on standalone ₹500-margin flight tickets. Use flights
            strictly as an entry wedge to convert Chennai families, honeymooners, and OMR corporates into
            11%–15% margin curated packages.
          </p>
        </div>

        <div className="bg-white border border-stone-200 rounded-lg p-5 space-y-2">
          <div className="flex items-center gap-2 text-stone-900 font-semibold text-sm">
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>Non-IATA Day-1 Advantage</span>
          </div>
          <p className="text-xs text-stone-600 leading-relaxed">
            Do not lock ₹15L–₹25L into IATA bank guarantees at launch. Partner with Tier-1 Indian B2B
            consolidators (TBO, Akbar, Riya) using a ₹10,000–₹15,000 refundable wallet float to issue
            global air tickets and contracted hotel rooms on Day 1.
          </p>
        </div>

        <div className="bg-white border border-stone-200 rounded-lg p-5 space-y-2">
          <div className="flex items-center gap-2 text-stone-900 font-semibold text-sm">
            <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0" />
            <span>Regulatory Rigor</span>
          </div>
          <p className="text-xs text-stone-600 leading-relaxed">
            All statutory sections clearly separate verified requirements (Udyam, Current Account, GST
            thresholds, Sec 206C(1G) Overseas Tour TCS) from operational recommendations. Consult a
            Chennai CA before issuing your first international invoice.
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-baseline justify-between">
          <h2 className="text-lg font-semibold text-stone-900">Strategy Modules</h2>
          <span className="text-xs text-stone-500">Select any module to inspect tables &amp; tools</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {quickModules.map((mod) => (
            <button
              key={mod.id}
              type="button"
              onClick={() => onNavigate(mod.id)}
              className="text-left bg-white border border-stone-200 hover:border-teal-700 rounded-lg p-5 transition-colors group flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs text-stone-500">
                  <span className="font-mono-num font-semibold text-teal-800">{mod.index}</span>
                  <span className="font-mono-num text-stone-600">{mod.metric}</span>
                </div>
                <h3 className="text-base font-semibold text-stone-900 group-hover:text-teal-800 transition-colors">
                  {mod.title}
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed">{mod.summary}</p>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-medium text-teal-800">
                <span>Open module</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
