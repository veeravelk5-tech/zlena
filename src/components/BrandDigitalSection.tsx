import React, { useState } from 'react';
import { Compass } from 'lucide-react';
import {
  AgencyProfile,
  deriveAgencyMeta,
  formatInr,
  getBrandIdentity,
  getDigitalChannels,
  getSoftwareStack,
} from '../data/strategyData';

interface BrandDigitalSectionProps {
  agencyProfile: AgencyProfile;
  onEditAgency: () => void;
}

export const BrandDigitalSection: React.FC<BrandDigitalSectionProps> = ({
  agencyProfile,
  onEditAgency,
}) => {
  const [selectedTaglineIdx, setSelectedTaglineIdx] = useState<number>(0);
  const [flatlayFailed, setFlatlayFailed] = useState(false);

  const meta = deriveAgencyMeta(agencyProfile);
  const brandIdentity = getBrandIdentity(agencyProfile);
  const digitalChannels = getDigitalChannels(agencyProfile);
  const softwareStack = getSoftwareStack(agencyProfile);

  const activeTagline = brandIdentity.taglineOptions[selectedTaglineIdx];
  const monthlyTechTotal = softwareStack.reduce((sum, t) => sum + t.monthlyCostInr, 0);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-medium text-teal-800">05. Brand Identity &amp; Digital Presence</p>
          <h2 className="text-2xl font-bold text-stone-900 tracking-tight">
            {meta.shortName} Brand Architecture &amp; Lean Digital Ecosystem
          </h2>
          <p className="text-sm text-stone-600 max-w-3xl leading-relaxed">
            Position {meta.fullName} as an accountable, boutique travel advisor rather than a
            discount coupon dealer. Pair a dignified visual identity with hyper-local Chennai Google,
            WhatsApp, and bilingual Reels channels.
          </p>
        </div>
        <button
          type="button"
          onClick={onEditAgency}
          className="px-3.5 py-2 text-xs font-medium text-teal-800 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-md transition-colors whitespace-nowrap shrink-0 self-start"
        >
          Change Agency Name
        </button>
      </div>

      <section className="bg-white border border-stone-200 rounded-lg overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 bg-[#0A363D] text-white flex flex-col justify-between">
            <div className="relative h-44 bg-stone-900 overflow-hidden">
              {!flatlayFailed ? (
                <img
                  src="/src/assets/images/brand_travel_flatlay_1796112796805.jpg"
                  alt={`${meta.shortName} luxury travel lookbook, leather passport holder, and brass compass flatlay`}
                  referrerPolicy="no-referrer"
                  onError={() => setFlatlayFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#082B31]">
                  <Compass className="w-8 h-8 text-amber-300" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A363D] via-[#0A363D]/35 to-transparent" />
            </div>

            <div className="p-6 md:p-8 pt-2 flex-1 flex flex-col justify-between gap-6">
              <div className="space-y-2">
                <span className="text-xs text-teal-200 font-medium">Live Brand Lockup Preview</span>
                <div className="pt-1">
                  <div className="text-2xl font-bold tracking-tight">{brandIdentity.primaryName}</div>
                  <div className="text-sm text-amber-300 mt-1 font-medium">{activeTagline.tagline}</div>
                </div>
              </div>

              <div className="space-y-3 pt-5 border-t border-white/10 text-xs text-stone-300">
                <div className="flex items-center justify-between">
                  <span>Primary City</span>
                  <span className="text-white font-medium">{meta.city}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Direct Concierge Desk</span>
                  <span className="font-mono-num text-white font-medium">{meta.formattedPhone}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Recommended Handle</span>
                  <span className="font-mono-num text-amber-300">{meta.handle}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 md:p-8 space-y-6">
            <div className="space-y-2.5">
              <h3 className="text-sm font-semibold text-stone-900">Select Tagline Option</h3>
              <div className="space-y-2">
                {brandIdentity.taglineOptions.map((opt, idx) => (
                  <button
                    key={opt.tagline}
                    type="button"
                    onClick={() => setSelectedTaglineIdx(idx)}
                    className={`w-full text-left p-3 rounded-md border transition-colors ${
                      selectedTaglineIdx === idx
                        ? 'border-teal-700 bg-teal-50/60'
                        : 'border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-stone-900">{opt.tagline}</span>
                      {opt.recommended && (
                        <span className="text-xs font-medium text-teal-800 whitespace-nowrap">
                          Recommended
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-stone-600 mt-1">{opt.rationale}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-stone-100">
              <h4 className="text-xs font-semibold text-stone-900">Brand Positioning Statement</h4>
              <p className="text-xs text-stone-700 leading-relaxed">
                {brandIdentity.positioningStatement}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {brandIdentity.valuePropositionPillars.map((pillar) => (
          <div key={pillar.title} className="bg-white border border-stone-200 rounded-lg p-5 space-y-2">
            <h4 className="text-sm font-semibold text-stone-900">{pillar.title}</h4>
            <p className="text-xs text-stone-600 leading-relaxed">{pillar.detail}</p>
          </div>
        ))}
      </section>

      <section className="bg-white border border-stone-200 rounded-lg p-5 space-y-4">
        <h3 className="text-base font-semibold text-stone-900">Recommended Brand Colour Palette</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {brandIdentity.visualTokens.map((token) => (
            <div key={token.hex} className="border border-stone-200 rounded-md overflow-hidden">
              <div className="h-12 w-full border-b border-stone-100" style={{ backgroundColor: token.hex }} />
              <div className="p-3 space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-stone-900">{token.label}</span>
                  <span className="font-mono-num text-stone-500">{token.hex}</span>
                </div>
                <p className="text-xs text-stone-600">{token.usage}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <h3 className="text-base font-semibold text-stone-900">
            Digital Channel Setup Blueprint (Website, GBP, WhatsApp, Social)
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Priority launch sequence tuned for Chennai local discovery
          </p>
        </div>

        <div className="space-y-4">
          {digitalChannels.map((ch) => (
            <div key={ch.platform} className="bg-white border border-stone-200 rounded-lg p-5 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h4 className="text-sm font-semibold text-stone-900">{ch.platform}</h4>
                <div className="text-xs text-stone-500 flex items-center gap-2">
                  <span className="font-medium text-teal-800">{ch.setupPriority}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-num">
                    Tool Cost: {ch.monthlyToolCostInr === 0 ? 'Free' : `${formatInr(ch.monthlyToolCostInr)}/mo`}
                  </span>
                </div>
              </div>
              <ul className="space-y-1.5 text-xs text-stone-700 list-disc pl-4">
                {ch.keySetupActions.map((act) => (
                  <li key={act}>{act}</li>
                ))}
              </ul>
              <p className="text-xs text-stone-600 pt-2 border-t border-stone-100">
                <span className="font-semibold text-stone-900">Chennai SEO &amp; Growth Angle: </span>
                {ch.chennaiOptimization}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white border border-stone-200 rounded-lg overflow-hidden">
        <div className="p-5 border-b border-stone-200 flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-stone-900">Affordable Startup Software Stack</h3>
            <p className="text-xs text-stone-500 mt-0.5">
              Zero bloated enterprise subscriptions in Year 1
            </p>
          </div>
          <div className="text-right text-xs">
            <span className="text-stone-500 block">Total Monthly Stack</span>
            <span className="font-mono-num font-bold text-stone-900">{formatInr(monthlyTechTotal)}/mo</span>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-stone-50 border-b border-stone-200 text-xs font-semibold text-stone-600">
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Recommended Tool</th>
                <th className="py-3 px-4 text-right">Monthly Cost</th>
                <th className="py-3 px-4">Purpose</th>
                <th className="py-3 px-4">Budget Alternative</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 text-xs">
              {softwareStack.map((tool) => (
                <tr key={tool.category} className="hover:bg-stone-50/70">
                  <td className="py-3 px-4 font-semibold text-stone-900 whitespace-nowrap">{tool.category}</td>
                  <td className="py-3 px-4 font-medium text-teal-800">{tool.toolName}</td>
                  <td className="py-3 px-4 text-right font-mono-num text-stone-800 whitespace-nowrap">
                    {tool.monthlyCostInr === 0 ? '₹0' : formatInr(tool.monthlyCostInr)}
                  </td>
                  <td className="py-3 px-4 text-stone-600">{tool.purpose}</td>
                  <td className="py-3 px-4 text-stone-500">{tool.alternative}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
