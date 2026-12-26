import { useEffect, useState } from 'react';
import {
  BadgeCheck,
  Calendar,
  Eye,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { CERTIFICATIONS, CertificationItem } from '../data/portfolioData';
import { RevealOnScroll } from './RevealOnScroll';

const MIN_ZOOM = 1;
const MAX_ZOOM = 2.5;
const ZOOM_STEP = 0.25;

export function CertificationsSection() {
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);
  const [zoom, setZoom] = useState<number>(1);

  const openModal = (cert: CertificationItem) => {
    setZoom(1);
    setActiveCert(cert);
  };

  const closeModal = () => {
    setActiveCert(null);
    setZoom(1);
  };

  useEffect(() => {
    if (!activeCert) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeCert]);

  const handleZoomIn = () => {
    setZoom((z) => Math.min(MAX_ZOOM, Number((z + ZOOM_STEP).toFixed(2))));
  };

  const handleZoomOut = () => {
    setZoom((z) => Math.max(MIN_ZOOM, Number((z - ZOOM_STEP).toFixed(2))));
  };

  const handleToggleImageZoom = () => {
    setZoom((z) => (z > 1 ? 1 : 1.75));
  };

  return (
    <section id="certifications" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3B82F6]/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#2563EB] uppercase dark:bg-[#60A5FA]/15 dark:text-[#93C5FD]">
            Credentials
          </span>
          <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#0F1E3D] sm:text-4xl lg:text-[2.55rem] dark:text-white">
            Certifications
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-[1.08rem] dark:text-slate-300">
            Verified job simulations and industry-backed analytics credentials from my resume.
          </p>
        </RevealOnScroll>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {CERTIFICATIONS.map((cert, idx) => (
            <RevealOnScroll key={cert.title} delayMs={idx * 110}>
              <article className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/95 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#7C3AED]/45 hover:shadow-xl sm:p-7 dark:border-slate-800 dark:bg-[#11192C]/95 dark:hover:border-[#8B5CF6]/55">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#3B82F6] text-white shadow-xs">
                    <BadgeCheck className="h-6 w-6" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    <Calendar className="h-3.5 w-3.5 text-[#7C3AED]" />
                    {cert.date}
                  </span>
                </div>

                <h3 className="font-display mt-5 text-xl font-bold text-[#0F1E3D] transition-colors group-hover:text-[#7C3AED] dark:text-white dark:group-hover:text-[#A78BFA]">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
                  {cert.issuer}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {cert.description}
                </p>

                {/* Certificate Image Thumbnail Preview */}
                <button
                  type="button"
                  onClick={() => openModal(cert)}
                  aria-label={`Preview ${cert.title} certificate`}
                  className="relative mt-5 block w-full overflow-hidden rounded-xl border border-slate-200/90 bg-slate-50 text-left shadow-2xs transition duration-300 group-hover:border-[#7C3AED]/40 focus:ring-2 focus:ring-[#7C3AED]/40 focus:outline-none dark:border-slate-700/80 dark:bg-slate-900"
                >
                  <div className="aspect-[16/11] w-full overflow-hidden bg-white">
                    <img
                      src={cert.imagePath}
                      alt={`${cert.title} — ${cert.issuer}`}
                      className="h-full w-full object-contain p-1.5 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-[#0F1E3D]/15 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#0F1E3D] shadow-sm">
                      <ZoomIn className="h-3.5 w-3.5 text-[#7C3AED]" />
                      Click to inspect
                    </span>
                  </div>
                </button>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => openModal(cert)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F1E3D] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/40 focus:outline-none sm:w-auto dark:bg-[#7C3AED] dark:hover:bg-[#6D28D9]"
                >
                  <Eye className="h-4 w-4" />
                  <span>View Certificate</span>
                </button>
              </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>

      {/* Full Certificate Preview & Zoom Modal */}
      {activeCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-3 backdrop-blur-xs sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
          onClick={closeModal}
        >
          <div
            className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-[#11192C]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3.5 sm:px-6 dark:border-slate-800">
              <div className="min-w-0">
                <h3
                  id="certificate-modal-title"
                  className="font-display truncate text-base font-bold text-[#0F1E3D] sm:text-lg dark:text-white"
                >
                  {activeCert.title}
                </h3>
                <p className="text-xs font-medium text-[#7C3AED] dark:text-[#A78BFA]">
                  {activeCert.issuer} · {activeCert.date}
                </p>
              </div>

              {/* Zoom Controls & Close Button */}
              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={handleZoomOut}
                  disabled={zoom <= MIN_ZOOM}
                  aria-label="Zoom out certificate"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  <ZoomOut className="h-4 w-4" />
                </button>

                <span
                  aria-live="polite"
                  className="font-mono-num min-w-[3.4rem] text-center text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  {Math.round(zoom * 100)}%
                </span>

                <button
                  type="button"
                  onClick={handleZoomIn}
                  disabled={zoom >= MAX_ZOOM}
                  aria-label="Zoom in certificate"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  <ZoomIn className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setZoom(1)}
                  disabled={zoom === 1}
                  aria-label="Reset zoom"
                  className="inline-flex h-9 items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Reset</span>
                </button>

                <div className="mx-0.5 h-5 w-px bg-slate-200 dark:bg-slate-700" />

                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close certificate preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition hover:bg-[#7C3AED] hover:text-white dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-[#7C3AED]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable / Zoomable Image Canvas */}
            <div className="flex-1 overflow-auto bg-slate-100 p-4 sm:p-6 dark:bg-[#090E1A]">
              <div className="flex min-h-full items-center justify-center">
                <div
                  style={{
                    width: `${zoom * 100}%`,
                    maxWidth: zoom === 1 ? '920px' : 'none',
                  }}
                  className="transition-[width] duration-200 ease-out"
                >
                  <img
                    src={activeCert.imagePath}
                    alt={`${activeCert.title} full certificate`}
                    onClick={handleToggleImageZoom}
                    title={zoom > 1 ? 'Click to reset zoom' : 'Click to zoom in'}
                    className={`mx-auto h-auto w-full rounded-xl border border-slate-200 bg-white shadow-lg dark:border-slate-700 ${
                      zoom > 1 ? 'cursor-zoom-out' : 'cursor-zoom-in'
                    }`}
                  />
                </div>
              </div>
            </div>

            {/* Modal Footer Tip */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-500 sm:px-6 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400">
              <span>Click the certificate image or use the zoom controls above to inspect details.</span>
              <span className="font-mono-num">Press Esc to close</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
