import { ExternalLink, Info, X } from 'lucide-react';

export interface PlaceholderNotice {
  label: string;
  placeholderKey: string;
}

export function isPlaceholderUrl(url: string): boolean {
  return url.trim().startsWith('[ADD_') || url.trim() === '#';
}

interface PlaceholderNoticeModalProps {
  notice: PlaceholderNotice | null;
  onClose: () => void;
}

export function PlaceholderNoticeModal({
  notice,
  onClose,
}: PlaceholderNoticeModalProps) {
  if (!notice) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="placeholder-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-[#11192C]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#7C3AED]/10 text-[#7C3AED] dark:bg-[#8B5CF6]/20 dark:text-[#A78BFA]">
              <Info className="h-5 w-5" />
            </div>
            <div>
              <h3
                id="placeholder-modal-title"
                className="font-display text-base font-bold text-[#0F1E3D] dark:text-white"
              >
                {notice.label}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                External Link Placeholder
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          This link uses your configured placeholder token so no external repository or profile URL is fabricated:
        </p>

        <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono-num text-xs font-medium text-[#0F1E3D] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
          {notice.placeholderKey}
        </div>

        <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          Replace this placeholder in{' '}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[#7C3AED] dark:bg-slate-800 dark:text-[#A78BFA]">
            src/data/portfolioData.ts
          </code>{' '}
          with your actual URL to open it directly in a new tab.
        </p>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F1E3D] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#192F5C] dark:bg-[#7C3AED] dark:hover:bg-[#6D28D9]"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}
