import { Database, FileSpreadsheet } from 'lucide-react';

interface PlaceholderChartCardProps {
  title: string;
  chartType: string;
  description: string;
  expectedSchema: string;
  verifiedContext?: string;
}

export function PlaceholderChartCard({
  title,
  chartType,
  description,
  expectedSchema,
  verifiedContext,
}: PlaceholderChartCardProps) {
  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-5 dark:border-slate-700 dark:bg-slate-900/50">
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-amber-700 uppercase dark:bg-amber-400/15 dark:text-amber-300">
            <FileSpreadsheet className="h-3.5 w-3.5" />
            Dataset Placeholder · {chartType}
          </span>
        </div>
        <h4 className="font-display text-base font-bold text-[#0F1E3D] dark:text-white">
          {title}
        </h4>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {description}
        </p>
        {verifiedContext && (
          <div className="mt-3 rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5 text-xs font-medium text-[#0F1E3D] dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200">
            <span className="font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
              Verified Resume Metric:{' '}
            </span>
            {verifiedContext}
          </div>
        )}
      </div>

      <div className="mt-4 flex min-w-0 items-start gap-2 rounded-xl bg-slate-100/90 px-3 py-2.5 text-xs text-slate-600 dark:bg-slate-800/70 dark:text-slate-400">
        <Database className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#3B82F6]" />
        <div className="min-w-0">
          <span className="font-semibold text-slate-700 dark:text-slate-200">
            Awaiting real export:{' '}
          </span>
          <span className="font-mono-num break-words">{expectedSchema}</span>
        </div>
      </div>
    </div>
  );
}
