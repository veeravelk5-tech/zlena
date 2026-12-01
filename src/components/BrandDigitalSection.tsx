import React, { useState } from 'react';
import {
  AGENCY_PROFILE,
  BRAND_IDENTITY,
  DIGITAL_CHANNELS,
  SOFTWARE_STACK,
  formatInr,
} from '../data/strategyData';

export const BrandDigitalSection: React.FC = () => {
  const [selectedTaglineIdx, setSelectedTaglineIdx] = useState<number>(0);

  const activeTagline = BRAND_IDENTITY.taglineOptions[selectedTaglineIdx];
  const monthlyTechTotal = SOFTWARE_STACK.reduce((sum, t) => sum + t.monthlyCostInr, 0);

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <p className="text-xs font-medium text-sky-700">05. Brand Identity &amp; Digital Presence</p>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
          Zlene Brand Architecture &amp; Lean Digital Ecosystem
        </h2>
        <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
          Position Zlene Travel Agency as an accountable, boutique travel advisor rather than a
          discount coupon dealer. Pair a dignified visual identity with hyper-local Chennai Google,
          WhatsApp, and bilingual Reels channels.
        </p>
      </div>

      <section className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 bg-slate-900 text-white p-6 md:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-2">
              <span className="text-xs text-sky-300 font-medium">Live Brand Lockup Preview</span>
              <div className="pt-2">
                <div className="text-2xl font-bold tracking-tight">{BRAND_IDENTITY.primaryName}</div>
                <div className="text-sm text-amber-300 mt-1 font-medium">{activeTagline.tagline}</div>
              </div>
            </div>

            <div className="space-y-3 pt-6 border-t border-slate-800 text-xs text-slate-300">
              <div className="flex items-center justify-between">
                <span>Primary City</span>
                <span className="text-white font-medium">Chennai, Tamil Nadu</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Direct Concierge Desk</span>
                <span className="font-mono-num text-white font-medium">{AGENCY_PROFILE.formattedPhone}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Recommended Handle</span>
                <span className="font-mono-num text-sky-300">@zlenetravel</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 md:p-8 space-y-6">
            <div className="space-y-2.5">
              <h3 className="text-sm font-semibold text-slate-900">Select Tagline Option</h3>
              <div className="space-y-2">
                {BRAND_IDENTITY.taglineOptions.map((opt, idx) => (
                  <button
                    key={opt.tagline}
                    type="button"
                    onClick={() => setSelectedTaglineIdx(idx)}
                    className={`w-full text-left p-3 rounded-md border transition-colors ${
                      selectedTaglineIdx === idx
                        ? 'border-sky-700 bg-sky-50/60'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-slate-900">{opt.tagline}</span>
                      {opt.recommended && (
                        <span className="text-xs font-medium text-sky-700 whitespace-nowrap">
                          Recommended
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 mt-1">{opt.rationale}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-slate-100">
              <h4 className="text-xs font-semibold text-slate-900">Brand Positioning Statement</h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                {BRAND_IDENTITY.positioningStatement}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {BRAND_IDENTITY.valuePropositionPillars.map((pillar) => (
          <div key={pillar.title} className="bg-white border border-slate-200 rounded-lg p-5 space-y-2">
            <h4 className="text-sm font-semibold text-slate-900">{pillar.title}</h4>
            <p className="text-xs text-slate-600 leading-relaxed">{pillar.detail}</p>
          </div>
        ))}
      </section>

      <section className="bg-white border border-slate-200 rounded-lg p-5 space-y-4">
        <h3 className="text-base font-semibold text-slate-900">Recommended Brand Colour Palette</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {BRAND_IDENTITY.visualTokens.map((token) => (
            <div key={token.hex} className="border border-slate-200 rounded-md overflow-hidden">
              <div className="h-12 w-full" style={{ backgroundColor: token.hex }} />
              <div className="p-3 space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-900">{token.label}</span>
                  <span className="font-mono-num text-slate-500">{token.hex}</span>
                </div>
                <p className="text-xs text-slate-600">{token.usage}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900">
            Digital Channel Setup Blueprint (Website, GBP, WhatsApp, Social)
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Priority launch sequence tuned for Chennai local discovery
          </p>
        </div>

        <div className="space-y-4">
          {DIGITAL_CHANNELS.map((ch) => (
            <div key={ch.platform} className="bg-white border border-slate-200 rounded-lg p-5 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h4 className="text-sm font-semibold text-slate-900">{ch.platform}</h4>
                <div className="text-xs text-slate-500 flex items-center gap-2">
                  <span className="font-medium text-sky-700">{ch.setupPriority}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-num">
                    Tool Cost: {ch.monthlyToolCostInr === 0 ? 'Free' : `${formatInr(ch.monthlyToolCostInr)}/mo`}
                  </span>
                </div>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-700 list-disc pl-4">
                {ch.keySetupActions.map((act) => (
                  <li key={act}>{act}</li>
                ))}
              </ul>
              <p className="text-xs text-slate-600 pt-2 border-t border-slate-100">
                <span className="font-semibold text-slate-900">Chennai SEO &amp; Growth Angle: </span>
                {ch.chennaiOptimization}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="p-5 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-slate-900">Affordable Startup Software Stack</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Zero bloated enterprise subscriptions in Year 1
            </p>
          </div>
          <div className="text-right text-xs">
            <span className="text-slate-500 block">Total Monthly Stack</span>
            <span className="font-mono-num font-bold text-slate-900">{formatInr(monthlyTechTotal)}/mo</span>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Recommended Tool</th>
                <th className="py-3 px-4 text-right">Monthly Cost</th>
                <th className="py-3 px-4">Purpose</th>
                <th className="py-3 px-4">Budget Alternative</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-xs">
              {SOFTWARE_STACK.map((tool) => (
                <tr key={tool.category} className="hover:bg-slate-50/70">
                  <td className="py-3 px-4 font-semibold text-slate-900 whitespace-nowrap">{tool.category}</td>
                  <td className="py-3 px-4 font-medium text-sky-800">{tool.toolName}</td>
                  <td className="py-3 px-4 text-right font-mono-num text-slate-800 whitespace-nowrap">
                    {tool.monthlyCostInr === 0 ? '₹0' : formatInr(tool.monthlyCostInr)}
                  </td>
                  <td className="py-3 px-4 text-slate-600">{tool.purpose}</td>
                  <td className="py-3 px-4 text-slate-500">{tool.alternative}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
