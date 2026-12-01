import React, { useState } from 'react';
import { CheckSquare, RotateCcw, Square } from 'lucide-react';
import { ROADMAP_WEEKS, formatInr } from '../data/strategyData';

interface RoadmapSectionProps {
  completedTaskIds: string[];
  onToggleTask: (taskId: string) => void;
  onResetTasks: () => void;
}

export const RoadmapSection: React.FC<RoadmapSectionProps> = ({
  completedTaskIds,
  onToggleTask,
  onResetTasks,
}) => {
  const [phaseFilter, setPhaseFilter] = useState<string>('All');

  const phases = [
    'All',
    'Phase 1: Foundation (Days 1–30)',
    'Phase 2: Traction (Days 31–60)',
    'Phase 3: Scale (Days 61–90)',
  ];

  const filteredWeeks =
    phaseFilter === 'All'
      ? ROADMAP_WEEKS
      : ROADMAP_WEEKS.filter((w) => w.phase === phaseFilter);

  const totalTasks = ROADMAP_WEEKS.reduce((s, w) => s + w.tasks.length, 0);
  const completedCount = completedTaskIds.length;
  const totalOutlay = ROADMAP_WEEKS.reduce((s, w) => s + w.expectedExpenseInr, 0);

  const phase1Outlay = ROADMAP_WEEKS.filter((w) => w.week <= 4).reduce((s, w) => s + w.expectedExpenseInr, 0);
  const phase2Outlay = ROADMAP_WEEKS.filter((w) => w.week >= 5 && w.week <= 8).reduce((s, w) => s + w.expectedExpenseInr, 0);
  const phase3Outlay = ROADMAP_WEEKS.filter((w) => w.week >= 9).reduce((s, w) => s + w.expectedExpenseInr, 0);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-medium text-sky-700">08. 90-Day Launch &amp; Growth Roadmap</p>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            12-Week Execution Plan, Targets &amp; Cash Outlay (₹)
          </h2>
          <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
            Check off each milestone as you execute. Your progress saves automatically in this browser.
          </p>
        </div>

        <button
          type="button"
          onClick={onResetTasks}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 bg-white border border-slate-200 hover:bg-slate-100 rounded-md transition-colors self-start whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Checklist
        </button>
      </div>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-1">
          <span className="text-xs text-slate-500">Milestones Completed</span>
          <div className="text-xl font-bold font-mono-num text-slate-900">
            {completedCount} / {totalTasks}
          </div>
          <span className="text-xs text-sky-700 font-medium">
            {Math.round((completedCount / totalTasks) * 100)}% launch progress
          </span>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-1">
          <span className="text-xs text-slate-500">Days 1–30 Outlay (Foundation)</span>
          <div className="text-xl font-bold font-mono-num text-slate-900">{formatInr(phase1Outlay)}</div>
          <span className="text-xs text-slate-500">Setup, website &amp; B2B wallet float</span>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-1">
          <span className="text-xs text-slate-500">Days 31–60 Outlay (Traction)</span>
          <div className="text-xl font-bold font-mono-num text-slate-900">{formatInr(phase2Outlay)}</div>
          <span className="text-xs text-slate-500">Google/Meta ads + B2B outreach</span>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-1">
          <span className="text-xs text-slate-500">Days 61–90 Outlay (Scale)</span>
          <div className="text-xl font-bold font-mono-num text-slate-900">{formatInr(phase3Outlay)}</div>
          <span className="text-xs text-slate-500">Total 90-day outlay: {formatInr(totalOutlay)}</span>
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-md w-fit">
        {phases.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setPhaseFilter(p)}
            className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
              phaseFilter === p ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {p === 'All' ? 'All 12 Weeks' : p}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filteredWeeks.map((week) => {
          const weekDone = week.tasks.filter((t) => completedTaskIds.includes(t.id)).length;
          return (
            <div key={week.week} className="bg-white border border-slate-200 rounded-lg p-5 space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <div className="space-y-0.5">
                  <div className="text-xs text-slate-500 flex items-center gap-2">
                    <span className="font-mono-num font-semibold text-sky-700">Week {week.week}</span>
                    <span aria-hidden="true">·</span>
                    <span>{week.phase}</span>
                  </div>
                  <h3 className="text-base font-semibold text-slate-900">{week.title}</h3>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs">
                  <div>
                    <span className="text-slate-500">Est. Expense: </span>
                    <span className="font-mono-num font-semibold text-slate-900">
                      {formatInr(week.expectedExpenseInr)}
                    </span>
                  </div>
                  <div className="font-mono-num text-emerald-700 font-semibold">
                    {weekDone}/{week.tasks.length} done
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                {week.tasks.map((task) => {
                  const checked = completedTaskIds.includes(task.id);
                  return (
                    <button
                      key={task.id}
                      type="button"
                      onClick={() => onToggleTask(task.id)}
                      className="w-full text-left flex items-start gap-3 p-2 -mx-2 rounded-md hover:bg-slate-50 transition-colors"
                    >
                      {checked ? (
                        <CheckSquare className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                      )}
                      <span
                        className={`text-xs leading-relaxed ${
                          checked ? 'line-through text-slate-400' : 'text-slate-700'
                        }`}
                      >
                        {task.text}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="pt-2 border-t border-slate-100 text-xs text-slate-600">
                <span className="font-semibold text-slate-800">Weekly KPI Target: </span>
                <span className="font-mono-num">{week.kpiTarget}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
