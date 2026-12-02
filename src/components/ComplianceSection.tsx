import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import {
  AgencyProfile,
  ComplianceClassification,
  getComplianceItems,
} from '../data/strategyData';

interface ComplianceSectionProps {
  agencyProfile: AgencyProfile;
}

export const ComplianceSection: React.FC<ComplianceSectionProps> = ({ agencyProfile }) => {
  const [filter, setFilter] = useState<'All' | ComplianceClassification>('All');
  const complianceItems = getComplianceItems(agencyProfile);

  const items =
    filter === 'All'
      ? complianceItems
      : complianceItems.filter((i) => i.classification === filter);

  const renderStatusLabel = (classification: ComplianceClassification) => {
    switch (classification) {
      case 'Verified Statutory / Regulatory':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            Verified Statutory / Regulatory
          </span>
        );
      case 'Conditional Statutory Requirement':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700">
            <Info className="w-3.5 h-3.5 shrink-0" />
            Conditional Statutory Requirement
          </span>
        );
      case 'CA / Legal Verification Advised':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
            CA / Legal Verification Advised
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-700">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-stone-500" />
            Recommended Operational Best Practice
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-medium text-teal-700">02. Compliance, GST &amp; Operations (India / TN)</p>
        <h2 className="text-2xl font-bold text-stone-900 tracking-tight">
          Registrations, Tax Rules &amp; Operational Readiness
        </h2>
        <p className="text-sm text-stone-600 max-w-3xl leading-relaxed">
          India does not require a single central &ldquo;Travel Agency Licence&rdquo; to begin operating.
          Instead, compliance depends on your legal entity, commercial premises, annual turnover, and
          whether you bundle overseas tour packages. Each item below explicitly separates statutory
          law from commercial recommendations.
        </p>
      </div>

      <div className="bg-amber-50/70 border border-amber-200 rounded-lg p-4 flex items-start gap-3">
        <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
        <p className="text-xs text-amber-950 leading-relaxed">
          <span className="font-semibold">Professional Verification Notice:</span> Indian GST rules for
          tour operators (5% ITC-restricted vs 18% on markup) and Income Tax TCS u/s 206C(1G) on
          overseas tour packages are subject to Finance Act thresholds and notifications. Confirm final
          invoicing structure with a practising Chartered Accountant in Chennai before accepting
          international bookings.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-stone-100 rounded-md w-fit">
        {(
          [
            'All',
            'Verified Statutory / Regulatory',
            'Conditional Statutory Requirement',
            'CA / Legal Verification Advised',
            'Recommended Operational Best Practice',
          ] as const
        ).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilter(tab)}
            className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
              filter === tab ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            {tab === 'All' ? 'All Checkpoints' : tab}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {items.map((item) => (
          <article key={item.id} className="bg-white border border-stone-200 rounded-lg p-5 space-y-3">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
              <h3 className="text-base font-semibold text-stone-900">{item.title}</h3>
              {renderStatusLabel(item.classification)}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 py-2.5 border-y border-stone-100 text-xs">
              <div>
                <span className="text-stone-500 block">Authority / Portal</span>
                <span className="font-medium text-stone-800">{item.authority}</span>
              </div>
              <div>
                <span className="text-stone-500 block">Estimated Cost</span>
                <span className="font-mono-num font-medium text-stone-800">{item.estimatedCostInr}</span>
              </div>
              <div>
                <span className="text-stone-500 block">Typical Timeline</span>
                <span className="font-mono-num font-medium text-stone-800">{item.timeline}</span>
              </div>
            </div>

            <p className="text-xs text-stone-700 leading-relaxed">{item.details}</p>

            <div className="text-xs text-stone-600 pt-1">
              <span className="font-semibold text-stone-900">Trigger: </span>
              {item.whenRequired}
              <span className="mx-2 text-stone-300">|</span>
              <span className="font-semibold text-teal-800">Next Action: </span>
              {item.actionStep}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
