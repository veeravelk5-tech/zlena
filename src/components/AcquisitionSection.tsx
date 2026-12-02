import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import {
  AgencyProfile,
  deriveAgencyMeta,
  getEnquirySop,
  getWhatsappTemplates,
} from '../data/strategyData';

interface AcquisitionSectionProps {
  agencyProfile: AgencyProfile;
}

export const AcquisitionSection: React.FC<AcquisitionSectionProps> = ({ agencyProfile }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const meta = deriveAgencyMeta(agencyProfile);
  const enquirySop = getEnquirySop(agencyProfile);
  const whatsappTemplates = getWhatsappTemplates(agencyProfile);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 2000);
    } catch {
      // Fallback ignored if clipboard blocked in restricted frame
    }
  };

  const acquisitionChannels = [
    {
      channel: 'Google Business Profile & Search Ads',
      budgetMonthly: '₹8,000 – ₹15,000',
      estCpl: '₹180 – ₹320 / lead',
      tactic:
        'Bid strictly on high-intent Chennai keywords ("Bali honeymoon package from Chennai", "Thailand tour operator Chennai"). Exclude informational searches ("visa fees", "weather").',
    },
    {
      channel: 'Meta (Instagram + Facebook) Click-to-WhatsApp Ads',
      budgetMonthly: '₹6,000 – ₹12,000',
      estCpl: '₹90 – ₹190 / lead',
      tactic:
        `Run 30-second budget-breakdown Reels targeted within a 25 km radius of Chennai (Anna Nagar, Adyar, OMR, Velachery, Tambaram) routing straight to ${meta.rawPhone}.`,
    },
    {
      channel: 'WhatsApp Broadcast & Status Storytelling',
      budgetMonthly: '₹0 (Organic)',
      estCpl: '₹0',
      tactic:
        'Post 2–3 authentic Status updates weekly (departure boarding updates, sunset houseboat clips, limited summer airfare alerts). Never spam unconsented cold numbers.',
    },
    {
      channel: `${meta.shortName} Family Circle Referral Program`,
      budgetMonthly: '₹1,500 credit / converted referral',
      estCpl: 'Paid only on confirmed sale',
      tactic:
        'Send every returning client a digital ₹1,500 referral voucher valid for friends & relatives—Chennai extended families travel together frequently.',
    },
    {
      channel: 'Hyperlocal Offline & B2B Partnerships',
      budgetMonthly: '₹2,000 (brochures/coffee)',
      estCpl: 'High-ticket warm trust',
      tactic:
        'Partner with boutique wedding planners (T. Nagar/Nungambakkam), gated apartment associations (OMR/Porur), and SME HR managers for annual offsites.',
    },
  ];

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <p className="text-xs font-medium text-teal-700">06. Customer Acquisition &amp; Conversion SOP</p>
        <h2 className="text-2xl font-bold text-stone-900 tracking-tight">
          Lead Generation Engine &amp; 5-Step Enquiry-to-Booking Workflow
        </h2>
        <p className="text-sm text-stone-600 max-w-3xl leading-relaxed">
          Most startup agencies lose 60%+ of leads to slow replies and vague single-price quotes.
          Follow this disciplined acquisition mix and under-5-minute WhatsApp conversion protocol.
        </p>
      </div>

      <section className="bg-white border border-stone-200 rounded-lg overflow-hidden">
        <div className="p-5 border-b border-stone-200">
          <h3 className="text-base font-semibold text-stone-900">5-Channel Chennai Lead Acquisition Plan</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-stone-50 border-b border-stone-200 text-xs font-semibold text-stone-600">
                <th className="py-3 px-4">Acquisition Channel</th>
                <th className="py-3 px-4 whitespace-nowrap">Est. Monthly Spend</th>
                <th className="py-3 px-4 whitespace-nowrap">Expected Cost / Lead</th>
                <th className="py-3 px-4">Chennai Execution Playbook</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 text-xs">
              {acquisitionChannels.map((ch) => (
                <tr key={ch.channel} className="hover:bg-stone-50/70 align-top">
                  <td className="py-3.5 px-4 font-semibold text-stone-900 min-w-[200px]">{ch.channel}</td>
                  <td className="py-3.5 px-4 font-mono-num text-stone-800 whitespace-nowrap">
                    {ch.budgetMonthly}
                  </td>
                  <td className="py-3.5 px-4 font-mono-num text-emerald-700 font-medium whitespace-nowrap">
                    {ch.estCpl}
                  </td>
                  <td className="py-3.5 px-4 text-stone-600 leading-relaxed min-w-[280px]">{ch.tactic}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <h3 className="text-base font-semibold text-stone-900">Standard Enquiry-to-Booking Process</h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Target 18%–25% quote-to-booking conversion across warm &amp; search leads
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {enquirySop.map((step) => (
            <div key={step.stepNumber} className="bg-white border border-stone-200 rounded-lg p-4 flex flex-col justify-between gap-3">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono-num font-bold text-teal-700">{step.stepNumber}</span>
                  <span className="font-mono-num text-stone-500">{step.sla}</span>
                </div>
                <h4 className="text-sm font-semibold text-stone-900">{step.stage}</h4>
                <p className="text-xs text-stone-600 leading-relaxed">{step.ownerAction}</p>
              </div>
              <p className="text-[11px] text-stone-500 pt-2 border-t border-stone-100">
                <span className="font-semibold text-stone-700">Tip: </span>
                {step.conversionTip}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <h3 className="text-base font-semibold text-stone-900">
            Ready-to-Use WhatsApp Business Scripts ({meta.fullName})
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Click Copy to paste directly into WhatsApp Business Quick Replies
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {whatsappTemplates.map((tpl) => {
            const isCopied = copiedId === tpl.id;
            return (
              <div key={tpl.id} className="bg-white border border-stone-200 rounded-lg p-5 flex flex-col justify-between gap-3">
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h4 className="text-sm font-semibold text-stone-900">{tpl.title}</h4>
                      <p className="text-xs text-stone-500">{tpl.useCase}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(tpl.id, tpl.message)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-stone-700 bg-stone-100 hover:bg-stone-200 rounded-md transition-colors whitespace-nowrap shrink-0"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-700" />
                          <span className="text-emerald-700">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="whitespace-pre-wrap font-sans text-xs text-stone-700 bg-stone-50 border border-stone-200 rounded-md p-3 leading-relaxed">
                    {tpl.message}
                  </pre>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
