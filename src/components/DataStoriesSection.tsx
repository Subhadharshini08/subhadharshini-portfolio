import { useState } from 'react';
import { BarChart3, Info } from 'lucide-react';
import { ChurnCharts, Consumer360Charts, StockCharts } from './ProjectCharts';
import { RevealOnScroll } from './RevealOnScroll';

type ProjectTab = 'consumer360' | 'customer-churn' | 'stock-market-2024';

const TABS: { id: ProjectTab; label: string; badge: string }[] = [
  { id: 'consumer360', label: 'Consumer360 CLV', badge: '541,909 Txns' },
  { id: 'customer-churn', label: 'Telecom Churn', badge: '7,032 Records' },
  { id: 'stock-market-2024', label: '2024 Indian Stocks', badge: '5 Equities' },
];

export function DataStoriesSection() {
  const [activeTab, setActiveTab] = useState<ProjectTab>('consumer360');

  return (
    <section id="data-stories" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3B82F6]/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#2563EB] uppercase dark:bg-[#60A5FA]/15 dark:text-[#93C5FD]">
              <BarChart3 className="h-3.5 w-3.5" />
              Interactive Analytics
            </span>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#0F1E3D] sm:text-4xl lg:text-[2.55rem] dark:text-white">
              Data Stories Through Visualization
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-[1.08rem] dark:text-slate-300">
              Switch between project dashboards to inspect verified findings, interactive
              tooltips, and filterable risk comparisons.
            </p>
          </div>

          {/* Project Switcher Tabs */}
          <div
            role="tablist"
            aria-label="Select project analytics dashboard"
            className="inline-flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xs dark:border-slate-800 dark:bg-[#11192C]"
          >
            {TABS.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    selected
                      ? 'bg-[#0F1E3D] text-white shadow-xs dark:bg-[#7C3AED]'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-[#0F1E3D] dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`font-mono-num rounded-md px-1.5 py-0.5 text-[10px] ${
                      selected
                        ? 'bg-white/15 text-white'
                        : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                    }`}
                  >
                    {tab.badge}
                  </span>
                </button>
              );
            })}
          </div>
        </RevealOnScroll>

        {/* Data Integrity Banner */}
        <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-[#3B82F6]/25 bg-[#3B82F6]/6 px-4 py-3 text-xs text-slate-700 dark:border-[#60A5FA]/25 dark:bg-[#3B82F6]/10 dark:text-slate-300">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]" />
          <p>
            <strong>Strict Data Integrity:</strong> All charts below plot verified figures from
            Subhadharshini&apos;s actual project outputs. Charts requiring raw CSV time-series or
            per-bucket tables display clearly labelled placeholders rather than fabricated numbers.
          </p>
        </div>

        {/* Active Dashboard Panel */}
        <div className="mt-8" role="tabpanel">
          {activeTab === 'consumer360' && <Consumer360Charts />}
          {activeTab === 'customer-churn' && <ChurnCharts />}
          {activeTab === 'stock-market-2024' && <StockCharts />}
        </div>
      </div>
    </section>
  );
}
