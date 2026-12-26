import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  FileImage,
  Github,
  Lightbulb,
  Workflow,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { isPlaceholderUrl, PlaceholderNotice } from '../components/PlaceholderNoticeModal';
import {
  ChurnCharts,
  Consumer360Charts,
  StockCharts,
} from '../components/ProjectCharts';

interface ProjectDetailPageProps {
  onPlaceholderClick: (notice: PlaceholderNotice) => void;
}

export function ProjectDetailPage({ onPlaceholderClick }: ProjectDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [slug]);

  if (!project) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-24 text-center sm:px-6">
        <h1 className="font-display text-3xl font-bold text-[#0F1E3D] dark:text-white">
          Project Not Found
        </h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">
          The requested analytics case study could not be found.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#0F1E3D] px-5 py-2.5 text-sm font-semibold text-white dark:bg-[#7C3AED]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </Link>
      </main>
    );
  }

  const handleGithubClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isPlaceholderUrl(project.githubUrl)) {
      e.preventDefault();
      onPlaceholderClick({
        label: `${project.title} — GitHub Repository`,
        placeholderKey: project.githubUrl,
      });
    }
  };

  return (
    <main className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          state={{ scrollTo: 'projects' }}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition hover:border-[#7C3AED] hover:text-[#7C3AED] dark:border-slate-700 dark:bg-[#11192C] dark:text-slate-200"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Featured Projects</span>
        </Link>

        {/* Project Hero Banner */}
        <section className="mt-6 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-10 dark:border-slate-800 dark:bg-[#11192C]">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
            <div className="max-w-3xl">
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg bg-[#7C3AED]/10 px-2.5 py-1 text-xs font-semibold text-[#7C3AED] dark:bg-[#8B5CF6]/20 dark:text-[#C4B5FD]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <h1 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-[#0F1E3D] sm:text-4xl dark:text-white">
                {project.title}
              </h1>
              <p className="mt-2 text-base font-semibold text-[#3B82F6] dark:text-[#60A5FA]">
                {project.subtitle}
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {project.overview}
              </p>
            </div>

            <a
              href={
                isPlaceholderUrl(project.githubUrl)
                  ? `#github-${project.slug}`
                  : project.githubUrl
              }
              target={isPlaceholderUrl(project.githubUrl) ? undefined : '_blank'}
              rel={isPlaceholderUrl(project.githubUrl) ? undefined : 'noopener noreferrer'}
              onClick={handleGithubClick}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#0F1E3D] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#193160] dark:bg-[#7C3AED] dark:hover:bg-[#6D28D9]"
            >
              <Github className="h-4 w-4" />
              <span>View on GitHub</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* KPI Strip */}
          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
            {project.kpis.map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-2xl border border-slate-100 bg-[#F7F8FC] p-4 dark:border-slate-800 dark:bg-slate-900/70"
              >
                <p className="font-mono-num text-xl font-bold text-[#0F1E3D] dark:text-white">
                  {kpi.value}
                </p>
                <p className="mt-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {kpi.label}
                </p>
                {kpi.note && (
                  <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                    {kpi.note}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Methodology & Findings */}
        <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-7 dark:border-slate-800 dark:bg-[#11192C]">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#3B82F6]/10 text-[#3B82F6]">
                <Workflow className="h-5 w-5" />
              </div>
              <h2 className="font-display text-xl font-bold text-[#0F1E3D] dark:text-white">
                Analytics Methodology &amp; Pipeline
              </h2>
            </div>

            <ol className="mt-5 space-y-3">
              {project.methodology.map((step, i) => (
                <li
                  key={step}
                  className="flex items-start gap-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                >
                  <span className="font-mono-num mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#0F1E3D]/8 text-xs font-bold text-[#0F1E3D] dark:bg-slate-800 dark:text-slate-200">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-7 dark:border-slate-800 dark:bg-[#11192C]">
            <div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#7C3AED]/10 text-[#7C3AED]">
                  <Lightbulb className="h-5 w-5" />
                </div>
                <h2 className="font-display text-xl font-bold text-[#0F1E3D] dark:text-white">
                  Verified Findings &amp; Results
                </h2>
              </div>

              <ul className="mt-5 space-y-3">
                {project.findings.map((finding) => (
                  <li
                    key={finding}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{finding}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-center gap-2.5 rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-500 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-400">
              <FileImage className="h-4 w-4 shrink-0 text-slate-400" />
              <span>{project.screenshotNote}</span>
            </div>
          </div>
        </section>

        {/* Project Visualizations */}
        <section className="mt-10">
          <div className="mb-6">
            <h2 className="font-display text-2xl font-bold text-[#0F1E3D] dark:text-white">
              Visualizations &amp; Analytical Breakdown
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Interactive charts built from verified resume figures, paired with transparent
              schema placeholders for awaiting raw exports.
            </p>
          </div>

          {project.slug === 'consumer360' && <Consumer360Charts />}
          {project.slug === 'customer-churn' && <ChurnCharts />}
          {project.slug === 'stock-market-2024' && <StockCharts />}
        </section>
      </div>
    </main>
  );
}
