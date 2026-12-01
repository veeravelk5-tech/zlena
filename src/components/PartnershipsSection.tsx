import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { SUPPLIER_CATEGORIES } from '../data/strategyData';

export const PartnershipsSection: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 2000);
    } catch {
      // Ignore if clipboard unavailable
    }
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <p className="text-xs font-medium text-sky-700">07. Supplier &amp; Trade Partnerships</p>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
          How to Onboard Airlines, Hotels, DMCs &amp; Transport Operators
        </h2>
        <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
          Strong B2B supplier partnerships give Zlene Travel Agency net trade rates below consumer
          OTAs, priority room inventory during Chennai peak seasons, and reliable ground execution.
        </p>
      </div>

      <div className="space-y-4">
        {SUPPLIER_CATEGORIES.map((sup) => {
          const isCopied = copiedId === sup.id;
          return (
            <article key={sup.id} className="bg-white border border-slate-200 rounded-lg p-5 space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div>
                  <h3 className="text-base font-semibold text-slate-900">{sup.partnerType}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{sup.examplesIndia}</p>
                </div>
                <span className="text-xs font-mono-num font-semibold text-emerald-700">
                  {sup.marginOrCommission}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="space-y-1">
                  <span className="font-semibold text-slate-900 block">Onboarding &amp; KYC Checklist</span>
                  <p className="text-slate-600 leading-relaxed">{sup.onboardingRequirements}</p>
                </div>
                <div className="space-y-1">
                  <span className="font-semibold text-rose-700 block">Risk &amp; Red Flags to Avoid</span>
                  <p className="text-slate-600 leading-relaxed">{sup.redFlags}</p>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-md p-3.5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-800">Outreach &amp; Negotiation Approach</span>
                  <button
                    type="button"
                    onClick={() => handleCopy(sup.id, sup.approachScript)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded transition-colors whitespace-nowrap shrink-0"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-700" />
                        <span className="text-emerald-700">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy Script</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">{sup.approachScript}</p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
