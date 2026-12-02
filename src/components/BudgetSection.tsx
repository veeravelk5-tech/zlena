import React, { useState } from 'react';
import {
  AgencyProfile,
  BUDGET_LINE_ITEMS,
  BUDGET_TIERS,
  deriveAgencyMeta,
  formatInr,
} from '../data/strategyData';

interface BudgetSectionProps {
  agencyProfile: AgencyProfile;
}

export const BudgetSection: React.FC<BudgetSectionProps> = ({ agencyProfile }) => {
  const [selectedTier, setSelectedTier] = useState<'low' | 'medium' | 'premium'>('low');
  const meta = deriveAgencyMeta(agencyProfile);

  // Interactive Monthly Profit & Break-Even Simulator states
  const [domesticBookings, setDomesticBookings] = useState<number>(5);
  const [intlBookings, setIntlBookings] = useState<number>(3);
  const [honeymoonBookings, setHoneymoonBookings] = useState<number>(2);
  const [pilgrimagePax, setPilgrimagePax] = useState<number>(4);
  const [flightTickets, setFlightTickets] = useState<number>(12);

  const activeTierSummary = BUDGET_TIERS.find((t) => t.id === selectedTier)!;

  const capexTotal = BUDGET_LINE_ITEMS.filter((i) => i.category === 'CapEx (One-Time)').reduce(
    (s, i) => s + i[selectedTier],
    0
  );
  const opex3MoTotal = BUDGET_LINE_ITEMS.filter((i) => i.category === 'OpEx (Monthly × 3)').reduce(
    (s, i) => s + i[selectedTier],
    0
  );
  const grandTotalCapital = capexTotal + opex3MoTotal;

  // Monthly Profit Calculations (aligned with BusinessModelSection unit economics)
  const monthlyGrossRevenue =
    domesticBookings * 48000 +
    intlBookings * 145000 +
    honeymoonBookings * 110000 +
    pilgrimagePax * 36000 +
    flightTickets * 16500;

  const monthlyGrossProfit =
    domesticBookings * 5280 +
    intlBookings * 17400 +
    honeymoonBookings * 15400 +
    pilgrimagePax * 4320 +
    flightTickets * 578;

  const monthlyFixedOpex = activeTierSummary.monthlyFixedOpexInr;
  const monthlyNetProfit = monthlyGrossProfit - monthlyFixedOpex;

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <p className="text-xs font-medium text-teal-700">03. Financial Plan &amp; Startup Capital</p>
        <h2 className="text-2xl font-bold text-stone-900 tracking-tight">
          3-Tier Startup Budget (₹) &amp; Monthly Profitability Simulator
        </h2>
        <p className="text-sm text-stone-600 max-w-3xl leading-relaxed">
          All three models include one-time CapEx plus a full 3-month operating runway (OpEx) so{' '}
          {meta.fullName} never runs out of working capital during early lead generation.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {BUDGET_TIERS.map((tier) => {
          const tierTotal = BUDGET_LINE_ITEMS.reduce((s, item) => s + item[tier.id], 0);
          const isSelected = selectedTier === tier.id;
          return (
            <button
              key={tier.id}
              type="button"
              onClick={() => setSelectedTier(tier.id)}
              className={`text-left rounded-lg p-5 border transition-colors flex flex-col justify-between gap-3 ${
                isSelected
                  ? 'bg-[#0A363D] text-white border-[#0A363D]'
                  : 'bg-white text-stone-900 border-stone-200 hover:border-teal-700'
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className={isSelected ? 'text-amber-300 font-medium' : 'text-teal-800 font-medium'}>
                    {tier.audience}
                  </span>
                  <span className={`font-mono-num ${isSelected ? 'text-stone-300' : 'text-stone-500'}`}>
                    Break-even: {tier.breakEvenMonth}
                  </span>
                </div>
                <h3 className="text-base font-semibold">{tier.name}</h3>
                <p className={`text-xs leading-relaxed ${isSelected ? 'text-stone-300' : 'text-stone-600'}`}>
                  {tier.setupModel}
                </p>
              </div>
              <div className={`pt-3 border-t ${isSelected ? 'border-stone-700' : 'border-stone-100'}`}>
                <span className={`text-xs block ${isSelected ? 'text-stone-400' : 'text-stone-500'}`}>
                  Total Launch Capital (CapEx + 3-Mo Runway)
                </span>
                <span className="text-xl font-bold font-mono-num">{formatInr(tierTotal)}</span>
              </div>
            </button>
          );
        })}
      </div>

      <section className="bg-white border border-stone-200 rounded-lg overflow-hidden">
        <div className="p-5 border-b border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-semibold text-stone-900">
              Itemized Startup Budget — {activeTierSummary.name}
            </h3>
            <p className="text-xs text-stone-500 mt-0.5">{activeTierSummary.recommendedFor}</p>
          </div>
          <div className="text-right">
            <span className="text-xs text-stone-500 block">Selected Model Total</span>
            <span className="text-lg font-bold font-mono-num text-teal-700">
              {formatInr(grandTotalCapital)}
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-stone-50 border-b border-stone-200 text-xs font-semibold text-stone-600">
                <th className="py-3 px-4">Budget Line Item</th>
                <th className="py-3 px-4">Type</th>
                <th className="py-3 px-4 text-right">Low</th>
                <th className="py-3 px-4 text-right">Medium</th>
                <th className="py-3 px-4 text-right">Premium</th>
                <th className="py-3 px-4">Operational Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 text-xs">
              {BUDGET_LINE_ITEMS.map((row) => (
                <tr key={row.item} className="hover:bg-stone-50/70">
                  <td className="py-3 px-4 font-medium text-stone-900">{row.item}</td>
                  <td className="py-3 px-4 text-stone-600 whitespace-nowrap">{row.category}</td>
                  <td
                    className={`py-3 px-4 text-right font-mono-num whitespace-nowrap ${
                      selectedTier === 'low' ? 'font-bold text-teal-800 bg-teal-50/60' : 'text-stone-700'
                    }`}
                  >
                    {formatInr(row.low)}
                  </td>
                  <td
                    className={`py-3 px-4 text-right font-mono-num whitespace-nowrap ${
                      selectedTier === 'medium' ? 'font-bold text-teal-800 bg-teal-50/60' : 'text-stone-700'
                    }`}
                  >
                    {formatInr(row.medium)}
                  </td>
                  <td
                    className={`py-3 px-4 text-right font-mono-num whitespace-nowrap ${
                      selectedTier === 'premium' ? 'font-bold text-teal-800 bg-teal-50/60' : 'text-stone-700'
                    }`}
                  >
                    {formatInr(row.premium)}
                  </td>
                  <td className="py-3 px-4 text-stone-600 min-w-[220px]">{row.note}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-stone-50 border-t-2 border-stone-200 text-xs font-semibold text-stone-900">
                <td className="py-3 px-4" colSpan={2}>
                  Total Estimated Capital Required (CapEx + 3 Months OpEx)
                </td>
                <td className="py-3 px-4 text-right font-mono-num">
                  {formatInr(BUDGET_LINE_ITEMS.reduce((s, r) => s + r.low, 0))}
                </td>
                <td className="py-3 px-4 text-right font-mono-num">
                  {formatInr(BUDGET_LINE_ITEMS.reduce((s, r) => s + r.medium, 0))}
                </td>
                <td className="py-3 px-4 text-right font-mono-num">
                  {formatInr(BUDGET_LINE_ITEMS.reduce((s, r) => s + r.premium, 0))}
                </td>
                <td className="py-3 px-4 text-stone-500 font-normal">
                  Excludes refundable client trip funds (advance-funded)
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>

      <section className="bg-white border border-stone-200 rounded-lg p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-200 pb-4">
          <div>
            <h3 className="text-base font-semibold text-stone-900">
              Interactive Monthly Revenue &amp; Net Profit Simulator
            </h3>
            <p className="text-xs text-stone-500 mt-0.5">
              Adjust expected monthly bookings to test profitability against{' '}
              <span className="font-medium text-stone-800">{activeTierSummary.name}</span> fixed OpEx (
              <span className="font-mono-num">{formatInr(monthlyFixedOpex)}/mo</span>)
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setDomesticBookings(5);
              setIntlBookings(3);
              setHoneymoonBookings(2);
              setPilgrimagePax(4);
              setFlightTickets(12);
            }}
            className="px-3 py-1.5 text-xs font-medium text-stone-700 bg-stone-100 hover:bg-stone-200 rounded-md transition-colors self-start whitespace-nowrap"
          >
            Reset Month-3 Baseline
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-4">
            {[
              {
                label: 'Domestic Holiday Packages (Avg ₹48k · 11% margin)',
                value: domesticBookings,
                max: 25,
                setter: setDomesticBookings,
                unit: 'bookings',
              },
              {
                label: 'International Tour Packages (Avg ₹1.45L · 12% margin)',
                value: intlBookings,
                max: 20,
                setter: setIntlBookings,
                unit: 'bookings',
              },
              {
                label: 'Honeymoon Trips (Avg ₹1.10L · 14% margin)',
                value: honeymoonBookings,
                max: 15,
                setter: setHoneymoonBookings,
                unit: 'couples',
              },
              {
                label: 'Pilgrimage / Group Bookings (Avg ₹36k · 12% margin)',
                value: pilgrimagePax,
                max: 40,
                setter: setPilgrimagePax,
                unit: 'bookings',
              },
              {
                label: 'Standalone Flight Tickets (Avg ₹16.5k · ~₹578 margin)',
                value: flightTickets,
                max: 80,
                setter: setFlightTickets,
                unit: 'tickets',
              },
            ].map((slider) => (
              <div key={slider.label} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-stone-700">{slider.label}</span>
                  <span className="font-mono-num font-semibold text-stone-900">
                    {slider.value} {slider.unit}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={slider.max}
                  value={slider.value}
                  onChange={(e) => slider.setter(Number(e.target.value))}
                  className="w-full accent-teal-700 cursor-pointer"
                />
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 bg-stone-50 border border-stone-200 rounded-lg p-5 space-y-4">
            <h4 className="text-sm font-semibold text-stone-900">Projected Monthly P&amp;L</h4>
            <div className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-stone-600">Gross Booking Turnover (GMV)</span>
                <span className="font-mono-num font-semibold text-stone-900">
                  {formatInr(monthlyGrossRevenue)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-stone-600">Gross Agency Commission / Margin</span>
                <span className="font-mono-num font-semibold text-emerald-700">
                  + {formatInr(monthlyGrossProfit)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-stone-600">Monthly Fixed OpEx ({selectedTier} tier)</span>
                <span className="font-mono-num font-semibold text-rose-700">
                  - {formatInr(monthlyFixedOpex)}
                </span>
              </div>
              <div className="pt-3 border-t border-stone-200 flex items-center justify-between">
                <span className="text-sm font-semibold text-stone-900">Net Monthly Profit (Pre-Tax)</span>
                <span
                  className={`text-lg font-bold font-mono-num ${
                    monthlyNetProfit >= 0 ? 'text-emerald-700' : 'text-rose-700'
                  }`}
                >
                  {formatInr(monthlyNetProfit)}
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Notice how just <span className="font-mono-num font-medium text-slate-700">3</span> international
              packages and <span className="font-mono-num font-medium text-slate-700">2</span> honeymoon
              bookings generate more profit than 100+ standalone airline tickets.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
