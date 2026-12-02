import React, { useState } from 'react';
import {
  AgencyProfile,
  CUSTOMER_SEGMENTS,
  SERVICE_VERTICALS,
  deriveAgencyMeta,
  formatInr,
} from '../data/strategyData';

interface BusinessModelSectionProps {
  agencyProfile: AgencyProfile;
}

export const BusinessModelSection: React.FC<BusinessModelSectionProps> = ({ agencyProfile }) => {
  const [verticalFilter, setVerticalFilter] = useState<'All' | 'High Margin' | 'Core Revenue' | 'Volume Driver'>('All');
  const meta = deriveAgencyMeta(agencyProfile);

  const filteredVerticals =
    verticalFilter === 'All'
      ? SERVICE_VERTICALS
      : SERVICE_VERTICALS.filter((v) => v.category === verticalFilter);

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <p className="text-xs font-medium text-teal-700">01. Business Model &amp; Market Positioning</p>
        <h2 className="text-2xl font-bold text-stone-900 tracking-tight">
          10-Vertical Revenue Architecture &amp; Chennai Demand Map
        </h2>
        <p className="text-sm text-stone-600 max-w-3xl leading-relaxed">
          {meta.fullName} operates on a hybrid advisory-plus-packaging model: low-margin flight and
          hotel bookings serve as trust-building entry points, while customized holidays, honeymoons,
          pilgrimage circuits, and SME corporate offsites drive 80%+ of net agency profits.
        </p>
      </div>

      <section className="bg-white border border-stone-200 rounded-lg overflow-hidden">
        <div className="p-5 border-b border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-semibold text-stone-900">Service Vertical Economics</h3>
            <p className="text-xs text-stone-500 mt-0.5">
              Realistic startup unit economics in ₹ (estimates based on Chennai B2B/B2C norms)
            </p>
          </div>
          <div className="inline-flex items-center gap-1 p-1 bg-stone-100 rounded-md self-start">
            {(['All', 'High Margin', 'Core Revenue', 'Volume Driver'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setVerticalFilter(tab)}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                  verticalFilter === tab
                    ? 'bg-white text-stone-900 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-stone-50 border-b border-stone-200 text-xs font-semibold text-stone-600">
                <th className="py-3 px-4">Service Vertical</th>
                <th className="py-3 px-4">Role</th>
                <th className="py-3 px-4 text-right">Avg Ticket</th>
                <th className="py-3 px-4 text-right">Est. Margin</th>
                <th className="py-3 px-4 text-right">Profit / Booking</th>
                <th className="py-3 px-4">Chennai Demand &amp; Working Capital</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 text-xs">
              {filteredVerticals.map((v) => (
                <tr key={v.id} className="hover:bg-stone-50/70 transition-colors align-top">
                  <td className="py-3.5 px-4 font-semibold text-stone-900 whitespace-nowrap">
                    {v.name}
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <span
                      className={`font-medium ${
                        v.category === 'High Margin'
                          ? 'text-emerald-700'
                          : v.category === 'Core Revenue'
                          ? 'text-teal-700'
                          : 'text-stone-600'
                      }`}
                    >
                      {v.category}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono-num text-stone-800 whitespace-nowrap">
                    {formatInr(v.avgTicketInr)}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono-num text-stone-800 whitespace-nowrap">
                    {v.marginPct}%
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono-num font-semibold text-emerald-700 whitespace-nowrap">
                    {formatInr(v.estProfitPerBookingInr)}
                  </td>
                  <td className="py-3.5 px-4 text-stone-600 min-w-[260px] space-y-1">
                    <p className="text-stone-800">{v.chennaiDemand}</p>
                    <p className="text-stone-500">{v.workingCapitalNote}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <h3 className="text-base font-semibold text-stone-900">
            Highest-Potential Customer Segments in Chennai
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Target neighbourhoods, spend capacity, seasonal peaks, and conversion hooks
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CUSTOMER_SEGMENTS.map((seg) => (
            <div key={seg.id} className="bg-white border border-stone-200 rounded-lg p-5 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <h4 className="text-sm font-semibold text-stone-900">{seg.segment}</h4>
                <span className="text-xs font-medium text-teal-700 whitespace-nowrap shrink-0">
                  {seg.priority} Focus
                </span>
              </div>
              <div className="space-y-1.5 text-xs text-stone-600">
                <p>
                  <span className="font-medium text-stone-800">Chennai Hubs: </span>
                  {seg.chennaiHubs}
                </p>
                <p>
                  <span className="font-medium text-stone-800">Top Products: </span>
                  {seg.preferredProducts}
                </p>
                <p>
                  <span className="font-medium text-stone-800">Peak Seasons: </span>
                  {seg.peakSeason}
                </p>
              </div>
              <div className="pt-3 border-t border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <span className="font-mono-num font-semibold text-stone-900">
                  Spend: {seg.avgGroupSpendInr}
                </span>
                <span className="text-stone-500">{seg.acquisitionHook}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
