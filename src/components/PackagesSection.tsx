import React, { useState } from 'react';
import { Compass, Search } from 'lucide-react';
import { TRAVEL_PACKAGES, TravelPackage, formatInr } from '../data/strategyData';

export const PackagesSection: React.FC = () => {
  const [scopeFilter, setScopeFilter] = useState<'All' | 'Domestic' | 'International'>('All');
  const [themeFilter, setThemeFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const themes = ['All', 'Honeymoon', 'Family', 'Pilgrimage', 'Leisure', 'Corporate'];

  const filteredPackages = TRAVEL_PACKAGES.filter((pkg) => {
    const matchesScope = scopeFilter === 'All' || pkg.scope === scopeFilter;
    const matchesTheme = themeFilter === 'All' || pkg.theme === themeFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      pkg.title.toLowerCase().includes(q) ||
      pkg.departureNote.toLowerCase().includes(q) ||
      pkg.highlights.some((h) => h.toLowerCase().includes(q));
    return matchesScope && matchesTheme && matchesQuery;
  });

  // Symmetric 2x2 flagship photo showcase (Kerala, Bali, Thailand, Rameswaram); Dubai & others also appear in catalog with thumbnails
  const featuredIds = ['kerala-honeymoon', 'bali-bliss', 'thailand-escape', 'rameswaram-pilgrimage'];
  const featuredPackages = TRAVEL_PACKAGES.filter((p) => featuredIds.includes(p.id));

  const getMarginInfo = (pkg: TravelPackage) => {
    const profit = pkg.sellingPriceInr - pkg.b2bNetCostInr;
    const marginPct = ((profit / pkg.sellingPriceInr) * 100).toFixed(1);
    return { profit, marginPct };
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <p className="text-xs font-medium text-teal-800">04. Package Portfolio &amp; Pricing Strategy</p>
        <h2 className="text-2xl font-bold text-stone-900 tracking-tight">
          Ex-Chennai Domestic &amp; International Package Matrix
        </h2>
        <p className="text-sm text-stone-600 max-w-3xl leading-relaxed">
          Ten ready-to-sell signature itineraries built around Chennai airport (MAA) direct/1-stop
          connections and Chennai rail hubs. Prices use dynamic airfare decoupling to keep quotes
          attractive while protecting a 12%–17% gross margin on land arrangements.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {featuredPackages.map((pkg) => {
          const { profit, marginPct } = getMarginInfo(pkg);
          const hasImage = pkg.imageUrl && !failedImages[pkg.id];
          return (
            <article
              key={pkg.id}
              className="bg-white border border-stone-200 rounded-lg overflow-hidden flex flex-col"
            >
              <div className="relative h-56 bg-stone-100 overflow-hidden">
                {hasImage ? (
                  <img
                    src={pkg.imageUrl}
                    alt={pkg.title}
                    referrerPolicy="no-referrer"
                    onError={() => setFailedImages((prev) => ({ ...prev, [pkg.id]: true }))}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-stone-100 text-stone-500 gap-2">
                    <Compass className="w-8 h-8 text-teal-700" />
                    <span className="text-xs font-medium text-stone-700">{pkg.title}</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                  <div className="text-xs text-amber-200 flex items-center gap-2">
                    <span>{pkg.scope}</span>
                    <span aria-hidden="true">·</span>
                    <span>{pkg.theme}</span>
                    <span aria-hidden="true">·</span>
                    <span>{pkg.duration}</span>
                  </div>
                  <h3 className="text-lg font-bold leading-snug">{pkg.title}</h3>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2 text-xs text-stone-600">
                  <p className="font-medium text-stone-800">{pkg.departureNote}</p>
                  <p className="leading-relaxed">{pkg.pricingStrategy}</p>
                </div>
                <div className="pt-3 border-t border-stone-100 grid grid-cols-3 gap-2 text-xs">
                  <div>
                    <span className="text-stone-500 block">B2B Cost</span>
                    <span className="font-mono-num font-semibold text-stone-800">
                      {formatInr(pkg.b2bNetCostInr)}
                    </span>
                  </div>
                  <div>
                    <span className="text-stone-500 block">Selling Price</span>
                    <span className="font-mono-num font-bold text-stone-900">
                      {formatInr(pkg.sellingPriceInr)}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-stone-500 block">Margin</span>
                    <span className="font-mono-num font-bold text-emerald-700">
                      {formatInr(profit)} ({marginPct}%)
                    </span>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <section className="bg-white border border-stone-200 rounded-lg overflow-hidden">
        <div className="p-5 border-b border-stone-200 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-semibold text-stone-900">Complete Package Pricing Catalog</h3>
              <p className="text-xs text-stone-500 mt-0.5">
                Filter by Domestic/International, travel theme, or search by destination
              </p>
            </div>
            <div className="relative w-full md:w-64">
              <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Thailand, Ooty, Dubai..."
                className="w-full pl-8 pr-3 py-1.5 text-xs border border-stone-200 rounded-md focus:outline-none focus:border-teal-700"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-1 p-1 bg-stone-100 rounded-md">
              {(['All', 'Domestic', 'International'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setScopeFilter(s)}
                  className={`px-3 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                    scopeFilter === s ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-stone-100 rounded-md">
              {themes.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setThemeFilter(t)}
                  className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                    themeFilter === t ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        {filteredPackages.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <p className="text-sm font-medium text-stone-800">No packages match your current filters</p>
            <button
              type="button"
              onClick={() => {
                setScopeFilter('All');
                setThemeFilter('All');
                setSearchQuery('');
              }}
              className="px-3 py-1.5 text-xs font-medium text-teal-800 hover:underline"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-stone-50 border-b border-stone-200 text-xs font-semibold text-stone-600">
                  <th className="py-3 px-4">Package &amp; Ex-Chennai Route</th>
                  <th className="py-3 px-4">Duration &amp; Season</th>
                  <th className="py-3 px-4 text-right">B2B Net</th>
                  <th className="py-3 px-4 text-right">Retail Price</th>
                  <th className="py-3 px-4 text-right">Gross Profit</th>
                  <th className="py-3 px-4">Pricing Strategy &amp; Inclusions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 text-xs">
                {filteredPackages.map((pkg) => {
                  const { profit, marginPct } = getMarginInfo(pkg);
                  const hasThumb = pkg.imageUrl && !failedImages[`thumb-${pkg.id}`];
                  return (
                    <tr key={pkg.id} className="hover:bg-stone-50/70 align-top">
                      <td className="py-3.5 px-4 min-w-[260px]">
                        <div className="flex items-start gap-3">
                          {hasThumb && (
                            <img
                              src={pkg.imageUrl}
                              alt={pkg.title}
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setFailedImages((prev) => ({ ...prev, [`thumb-${pkg.id}`]: true }))
                              }
                              className="w-16 h-12 rounded object-cover shrink-0 border border-stone-200"
                            />
                          )}
                          <div className="space-y-1">
                            <div className="text-stone-500">
                              {pkg.scope} <span aria-hidden="true">·</span> {pkg.theme}
                            </div>
                            <div className="font-semibold text-stone-900">{pkg.title}</div>
                            <div className="text-stone-600">{pkg.departureNote}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap space-y-1">
                        <div className="font-medium text-stone-800">{pkg.duration}</div>
                        <div className="text-stone-500">{pkg.seasonality}</div>
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono-num text-stone-700 whitespace-nowrap">
                        {formatInr(pkg.b2bNetCostInr)}
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <div className="font-mono-num font-bold text-stone-900">
                          {formatInr(pkg.sellingPriceInr)}
                        </div>
                        <div className="text-[11px] text-stone-500">{pkg.pricingUnit}</div>
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono-num font-semibold text-emerald-700 whitespace-nowrap">
                        {formatInr(profit)} ({marginPct}%)
                      </td>
                      <td className="py-3.5 px-4 min-w-[280px] space-y-1.5">
                        <p className="text-stone-800 font-medium">{pkg.pricingStrategy}</p>
                        <p className="text-stone-500">{pkg.highlights.join(' · ')}</p>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};
