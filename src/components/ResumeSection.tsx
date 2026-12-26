import { Download, ExternalLink, FileText, CheckCircle2 } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { RevealOnScroll } from './RevealOnScroll';

export function ResumeSection() {
  return (
    <section
      id="resume"
      className="border-y border-slate-200/70 bg-white/55 py-20 backdrop-blur-xs sm:py-24 dark:border-slate-800/70 dark:bg-[#0B1120]/65"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7C3AED]/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#7C3AED] uppercase dark:bg-[#8B5CF6]/20 dark:text-[#C4B5FD]">
              <FileText className="h-3.5 w-3.5" />
              Resume
            </span>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#0F1E3D] sm:text-4xl lg:text-[2.55rem] dark:text-white">
              Resume Preview &amp; Download
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-[1.08rem] dark:text-slate-300">
              View my latest resume directly below or download a PDF copy for recruitment
              reviews.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PERSONAL_INFO.resumePdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#0F1E3D] shadow-xs transition hover:border-[#3B82F6] hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
            >
              <ExternalLink className="h-4 w-4 text-[#3B82F6]" />
              <span>Open Full PDF</span>
            </a>
            <a
              href={PERSONAL_INFO.resumePdfPath}
              download={PERSONAL_INFO.resumeDownloadFilename}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0F1E3D] px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#193160] dark:bg-[#7C3AED] dark:hover:bg-[#6D28D9]"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </a>
          </div>
        </RevealOnScroll>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Structured Resume Snapshot */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-[#11192C]">
            <div>
              <div className="flex items-center gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F1E3D] text-white dark:bg-[#7C3AED]">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#0F1E3D] dark:text-white">
                    {PERSONAL_INFO.name}
                  </h3>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {PERSONAL_INFO.resumeTagline}
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-4 text-sm">
                <div>
                  <h4 className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                    Key Qualifications
                  </h4>
                  <ul className="mt-2.5 space-y-2 text-slate-600 dark:text-slate-300">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED]" />
                      <span>B.Tech AI &amp; Data Science · CGPA 9.23 (2023 – 2027)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED]" />
                      <span>Data Analytics Intern — Cybernaut Ed Tech Pvt. Ltd.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED]" />
                      <span>Business Analysis Intern — Saiket Systems</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED]" />
                      <span>Consumer360 (541,909 txns), Churn (7,032 records), 2024 Stocks</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED]" />
                      <span>Deloitte Australia (Forage) &amp; HP LIFE Certifications</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-xl bg-[#F7F8FC] p-4 dark:bg-slate-900/80">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Download filename:{' '}
                <span className="font-mono-num font-semibold text-[#0F1E3D] dark:text-slate-200">
                  {PERSONAL_INFO.resumeDownloadFilename}
                </span>
              </p>
              <a
                href={PERSONAL_INFO.resumePdfPath}
                download={PERSONAL_INFO.resumeDownloadFilename}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#7C3AED] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#6D28D9]"
              >
                <Download className="h-4 w-4" />
                <span>Download PDF Copy</span>
              </a>
            </div>
          </div>

          {/* Embedded PDF Preview */}
          <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm lg:col-span-7 dark:border-slate-800 dark:bg-[#11192C]">
            <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3 dark:border-slate-800">
              <span className="font-mono-num text-xs font-medium text-slate-500 dark:text-slate-400">
                /documents/resume.pdf
              </span>
              <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                Live PDF Preview
              </span>
            </div>
            <div className="h-[460px] w-full bg-slate-100 dark:bg-slate-900">
              <object
                data={`${PERSONAL_INFO.resumePdfPath}#view=FitH`}
                type="application/pdf"
                className="h-full w-full"
                aria-label="Subhadharshini S Resume PDF Preview"
              >
                <div className="flex h-full flex-col items-center justify-center p-6 text-center">
                  <FileText className="h-10 w-10 text-[#7C3AED]" />
                  <p className="mt-3 text-sm font-medium text-slate-700 dark:text-slate-200">
                    Inline PDF preview is not supported in this browser view.
                  </p>
                  <a
                    href={PERSONAL_INFO.resumePdfPath}
                    download={PERSONAL_INFO.resumeDownloadFilename}
                    className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#0F1E3D] px-4 py-2 text-xs font-semibold text-white"
                  >
                    <Download className="h-4 w-4" />
                    Download {PERSONAL_INFO.resumeDownloadFilename}
                  </a>
                </div>
              </object>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
