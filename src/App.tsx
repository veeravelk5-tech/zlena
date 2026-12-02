import React, { useEffect, useState } from 'react';
import {
  Briefcase,
  Calculator,
  CalendarCheck2,
  Compass,
  FileCheck2,
  Handshake,
  LayoutDashboard,
  Megaphone,
  Menu,
  Palette,
  Pencil,
  Printer,
  X,
} from 'lucide-react';
import {
  AgencyProfile,
  DEFAULT_AGENCY_PROFILE,
  SectionId,
  deriveAgencyMeta,
} from './data/strategyData';
import { OverviewSection } from './components/OverviewSection';
import { BusinessModelSection } from './components/BusinessModelSection';
import { ComplianceSection } from './components/ComplianceSection';
import { BudgetSection } from './components/BudgetSection';
import { PackagesSection } from './components/PackagesSection';
import { BrandDigitalSection } from './components/BrandDigitalSection';
import { AcquisitionSection } from './components/AcquisitionSection';
import { PartnershipsSection } from './components/PartnershipsSection';
import { RoadmapSection } from './components/RoadmapSection';
import { EditAgencyModal } from './components/EditAgencyModal';

const STORAGE_KEY = 'veera_roadmap_completed_v1';
const LEGACY_STORAGE_KEYS = ['zlena_roadmap_completed_v1', 'zlene_roadmap_completed_v1'];
const PROFILE_STORAGE_KEY = 'veera_agency_profile_v1';

interface NavItem {
  id: SectionId;
  label: string;
  breadcrumb: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'overview', label: 'Executive Overview', breadcrumb: 'Overview', icon: LayoutDashboard },
  { id: 'business-model', label: '01. Business Model', breadcrumb: '01. Business Model', icon: Briefcase },
  { id: 'compliance', label: '02. Compliance & GST', breadcrumb: '02. Compliance & GST', icon: FileCheck2 },
  { id: 'budget', label: '03. Budget & Profit', breadcrumb: '03. Budget & Profit', icon: Calculator },
  { id: 'packages', label: '04. Tour Packages', breadcrumb: '04. Tour Packages', icon: Compass },
  { id: 'brand-digital', label: '05. Brand & Digital', breadcrumb: '05. Brand & Digital', icon: Palette },
  { id: 'acquisition', label: '06. Leads & Enquiry SOP', breadcrumb: '06. Leads & Enquiry SOP', icon: Megaphone },
  { id: 'partnerships', label: '07. Supplier Playbook', breadcrumb: '07. Supplier Playbook', icon: Handshake },
  { id: 'roadmap', label: '08. 90-Day Roadmap', breadcrumb: '08. 90-Day Roadmap', icon: CalendarCheck2 },
];

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('overview');
  const [mobileNavOpen, setMobileNavOpen] = useState<boolean>(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);

  const [agencyProfile, setAgencyProfile] = useState<AgencyProfile>(() => {
    try {
      const saved = localStorage.getItem(PROFILE_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<AgencyProfile>;
        return {
          name: parsed.name || DEFAULT_AGENCY_PROFILE.name,
          phone: parsed.phone || DEFAULT_AGENCY_PROFILE.phone,
          city: parsed.city || DEFAULT_AGENCY_PROFILE.city,
        };
      }
      return DEFAULT_AGENCY_PROFILE;
    } catch {
      return DEFAULT_AGENCY_PROFILE;
    }
  });

  const [completedTaskIds, setCompletedTaskIds] = useState<string[]>(() => {
    try {
      const saved =
        localStorage.getItem(STORAGE_KEY) ??
        LEGACY_STORAGE_KEYS.map((k) => localStorage.getItem(k)).find(Boolean) ??
        null;
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const meta = deriveAgencyMeta(agencyProfile);

  useEffect(() => {
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(agencyProfile));
    } catch {
      // Ignore storage quota errors
    }
    document.title = `${meta.fullName} — Launch & Growth Strategy`;
  }, [agencyProfile, meta.fullName]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedTaskIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedTaskIds]);

  const handleNavigate = (section: SectionId) => {
    setActiveSection(section);
    setMobileNavOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleTask = (taskId: string) => {
    setCompletedTaskIds((prev) =>
      prev.includes(taskId) ? prev.filter((id) => id !== taskId) : [...prev, taskId]
    );
  };

  const handleResetTasks = () => {
    setCompletedTaskIds([]);
  };

  const currentNav = NAV_ITEMS.find((item) => item.id === activeSection) ?? NAV_ITEMS[0];

  const renderSection = () => {
    switch (activeSection) {
      case 'overview':
        return (
          <OverviewSection
            agencyProfile={agencyProfile}
            completedTaskIds={completedTaskIds}
            onNavigate={handleNavigate}
            onEditAgency={() => setIsEditModalOpen(true)}
          />
        );
      case 'business-model':
        return <BusinessModelSection agencyProfile={agencyProfile} />;
      case 'compliance':
        return <ComplianceSection agencyProfile={agencyProfile} />;
      case 'budget':
        return <BudgetSection agencyProfile={agencyProfile} />;
      case 'packages':
        return <PackagesSection />;
      case 'brand-digital':
        return (
          <BrandDigitalSection
            agencyProfile={agencyProfile}
            onEditAgency={() => setIsEditModalOpen(true)}
          />
        );
      case 'acquisition':
        return <AcquisitionSection agencyProfile={agencyProfile} />;
      case 'partnerships':
        return <PartnershipsSection agencyProfile={agencyProfile} />;
      case 'roadmap':
        return (
          <RoadmapSection
            agencyProfile={agencyProfile}
            completedTaskIds={completedTaskIds}
            onToggleTask={handleToggleTask}
            onResetTasks={handleResetTasks}
          />
        );
      default:
        return (
          <OverviewSection
            agencyProfile={agencyProfile}
            completedTaskIds={completedTaskIds}
            onNavigate={handleNavigate}
            onEditAgency={() => setIsEditModalOpen(true)}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-stone-900 flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-[260px] lg:shrink-0 bg-[#0A363D] text-stone-200 border-r border-[#082B31] sticky top-0 h-screen">
        <div className="px-5 py-5 border-b border-white/10">
          <div className="text-base font-bold text-white tracking-tight truncate">
            {meta.fullName}
          </div>
          <div className="text-xs text-amber-300/90 mt-0.5">Chennai Launch Blueprint</div>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1" aria-label="Strategy Modules">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-teal-700 text-white'
                    : 'text-stone-200/85 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="px-5 py-4 border-t border-white/10 text-xs text-stone-300/80 space-y-2.5">
          <div className="space-y-0.5">
            <div className="text-white font-medium truncate">{meta.city}</div>
            <div className="font-mono-num text-amber-300/90">{meta.formattedPhone}</div>
          </div>
          <button
            type="button"
            onClick={() => setIsEditModalOpen(true)}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-white/10 hover:bg-white/20 rounded-md transition-colors whitespace-nowrap"
          >
            <Pencil className="w-3 h-3" />
            <span>Change Agency Name</span>
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-stone-950/60"
            onClick={() => setMobileNavOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative w-72 max-w-[85vw] bg-[#0A363D] text-stone-200 h-full flex flex-col z-10">
            <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-sm font-bold text-white truncate">{meta.fullName}</div>
                <div className="text-xs text-amber-300/90">Chennai Launch Blueprint</div>
              </div>
              <button
                type="button"
                onClick={() => setMobileNavOpen(false)}
                className="p-2 text-stone-300 hover:text-white rounded-md shrink-0"
                aria-label="Close navigation menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavigate(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                      isActive
                        ? 'bg-teal-700 text-white'
                        : 'text-stone-200/85 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </nav>
            <div className="px-4 py-4 border-t border-white/10">
              <button
                type="button"
                onClick={() => {
                  setMobileNavOpen(false);
                  setIsEditModalOpen(true);
                }}
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-white bg-white/10 hover:bg-white/20 rounded-md transition-colors whitespace-nowrap"
              >
                <Pencil className="w-3 h-3" />
                <span>Change Agency Name</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Shell */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white/95 backdrop-blur-xs border-b border-stone-200 px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4 sticky top-0 z-30">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden p-2 -ml-2 text-stone-700 hover:bg-stone-100 rounded-md"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-xs text-stone-500 truncate">
              <span className="font-medium text-stone-900 hidden sm:inline whitespace-nowrap truncate max-w-[220px]">
                {meta.fullName}
              </span>
              <span className="hidden sm:inline" aria-hidden="true">
                /
              </span>
              <span className="text-teal-800 truncate font-medium">{currentNav.breadcrumb}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium text-white bg-[#0A363D] hover:bg-teal-800 rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print / Save PDF</span>
          </button>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 lg:py-8 max-w-6xl w-full mx-auto">
          {renderSection()}
        </main>
      </div>

      <EditAgencyModal
        isOpen={isEditModalOpen}
        profile={agencyProfile}
        onClose={() => setIsEditModalOpen(false)}
        onSave={setAgencyProfile}
      />
    </div>
  );
}
