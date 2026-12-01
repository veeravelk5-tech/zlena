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
  Printer,
  X,
} from 'lucide-react';
import { AGENCY_PROFILE, SectionId } from './data/strategyData';
import { OverviewSection } from './components/OverviewSection';
import { BusinessModelSection } from './components/BusinessModelSection';
import { ComplianceSection } from './components/ComplianceSection';
import { BudgetSection } from './components/BudgetSection';
import { PackagesSection } from './components/PackagesSection';
import { BrandDigitalSection } from './components/BrandDigitalSection';
import { AcquisitionSection } from './components/AcquisitionSection';
import { PartnershipsSection } from './components/PartnershipsSection';
import { RoadmapSection } from './components/RoadmapSection';

const STORAGE_KEY = 'zlene_roadmap_completed_v1';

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
  const [completedTaskIds, setCompletedTaskIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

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
        return <OverviewSection completedTaskIds={completedTaskIds} onNavigate={handleNavigate} />;
      case 'business-model':
        return <BusinessModelSection />;
      case 'compliance':
        return <ComplianceSection />;
      case 'budget':
        return <BudgetSection />;
      case 'packages':
        return <PackagesSection />;
      case 'brand-digital':
        return <BrandDigitalSection />;
      case 'acquisition':
        return <AcquisitionSection />;
      case 'partnerships':
        return <PartnershipsSection />;
      case 'roadmap':
        return (
          <RoadmapSection
            completedTaskIds={completedTaskIds}
            onToggleTask={handleToggleTask}
            onResetTasks={handleResetTasks}
          />
        );
      default:
        return <OverviewSection completedTaskIds={completedTaskIds} onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-[260px] lg:shrink-0 bg-slate-900 text-slate-200 border-r border-slate-800 sticky top-0 h-screen">
        <div className="px-5 py-5 border-b border-slate-800">
          <div className="text-base font-bold text-white tracking-tight whitespace-nowrap">
            {AGENCY_PROFILE.name}
          </div>
          <div className="text-xs text-slate-400 mt-0.5">Chennai Launch Blueprint</div>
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
                    ? 'bg-sky-700 text-white'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="px-5 py-4 border-t border-slate-800 text-xs text-slate-400 space-y-1">
          <div className="text-slate-200 font-medium">Chennai, Tamil Nadu</div>
          <div className="font-mono-num">{AGENCY_PROFILE.formattedPhone}</div>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/60"
            onClick={() => setMobileNavOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative w-72 max-w-[85vw] bg-slate-900 text-slate-200 h-full flex flex-col z-10">
            <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
              <div>
                <div className="text-sm font-bold text-white">{AGENCY_PROFILE.name}</div>
                <div className="text-xs text-slate-400">Chennai Launch Blueprint</div>
              </div>
              <button
                type="button"
                onClick={() => setMobileNavOpen(false)}
                className="p-2 text-slate-400 hover:text-white rounded-md"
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
                        ? 'bg-sky-700 text-white'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content Shell */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4 sticky top-0 z-30">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden p-2 -ml-2 text-slate-700 hover:bg-slate-100 rounded-md"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-xs text-slate-500 truncate">
              <span className="font-medium text-slate-800 hidden sm:inline whitespace-nowrap">
                {AGENCY_PROFILE.name}
              </span>
              <span className="hidden sm:inline" aria-hidden="true">
                /
              </span>
              <span className="text-slate-600 truncate font-medium">{currentNav.breadcrumb}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print / Save PDF</span>
          </button>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 lg:py-8 max-w-6xl w-full mx-auto">
          {renderSection()}
        </main>
      </div>
    </div>
  );
}
