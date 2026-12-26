import { Link } from 'react-router-dom';
import { ArrowUpRight, Eye, Github, Layers, TrendingUp } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { isPlaceholderUrl, PlaceholderNotice } from './PlaceholderNoticeModal';
import {
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  CHURN_VERIFIED_SEGMENTS,
  CONSUMER360_REVENUE_SHARE,
  STOCK_2024_VERIFIED_RETURNS,
} from '../data/chartData';
import { useTheme } from '../context/ThemeContext';
import { RevealOnScroll } from './RevealOnScroll';
import { TiltCard } from './TiltCard';
import { AnimatedCounter } from './AnimatedCounter';

interface ProjectsSectionProps {
  onPlaceholderClick: (notice: PlaceholderNotice) => void;
}

function ProjectCardPreviewChart({ project }: { project: ProjectItem }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const axisColor = isDark ? '#94A3B8' : '#64748B';
  const tooltipBg = isDark ? '#0F172A' : '#FFFFFF';
  const tooltipBorder = isDark ? '#334155' : '#E2E8F0';
  const tooltipText = isDark ? '#F8FAFC' : '#0F1E3D';

  if (project.slug === 'consumer360') {
    return (
      <div className="overflow-hidden rounded-xl border border-slate-100 bg-slate-50/75 p-3.5 transition-transform duration-500 ease-out group-hover:scale-[1.015] dark:border-slate-800 dark:bg-slate-900/60">
        <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400">
          <span>Verified Revenue Share</span>
          <span className="font-mono-num text-[#7C3AED] dark:text-[#A78BFA]">Champions: 66%</span>
        </div>
        <div className="h-32 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={CONSUMER360_REVENUE_SHARE}
              layout="vertical"
              margin={{ top: 4, right: 16, left: 4, bottom: 4 }}
            >
              <XAxis type="number" domain={[0, 100]} hide />
              <YAxis
                type="category"
                dataKey="segment"
                width={118}
                tick={{ fill: axisColor, fontSize: 10 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: tooltipBg,
                  borderColor: tooltipBorder,
                  borderRadius: '10px',
                  color: tooltipText,
                  fontSize: '11px',
                }}
                formatter={(v: number) => [`${v}%`, 'Revenue']}
              />
              <Bar dataKey="sharePercent" radius={[0, 6, 6, 0]} barSize={18}>
                {CONSUMER360_REVENUE_SHARE.map((entry) => (
                  <Cell key={entry.segment} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  }

  if (project.slug === 'customer-churn') {
    return (
      <div className="overflow-hidden rounded-xl border border-slate-100 bg-slate-50/75 p-3.5 transition-transform duration-500 ease-out group-hover:scale-[1.015] dark:border-slate-800 dark:bg-slate-900/60">
        <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400">
          <span>Verified Churn Risk (%)</span>
          <span className="font-mono-num text-red-500">Peak: 45.3%</span>
        </div>
        <div className="h-32 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={CHURN_VERIFIED_SEGMENTS}
              margin={{ top: 6, right: 8, left: -22, bottom: 0 }}
            >
              <XAxis
                dataKey="segment"
                tick={{ fill: axisColor, fontSize: 9 }}
                axisLine={false}
                tickLine={false}
                interval={0}
                tickFormatter={(val: string) => val.split(' ')[0]}
              />
              <YAxis
                domain={[0, 50]}
                tick={{ fill: axisColor, fontSize: 10 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: tooltipBg,
                  borderColor: tooltipBorder,
                  borderRadius: '10px',
                  color: tooltipText,
                  fontSize: '11px',
                }}
                formatter={(v: number) => [`${v}%`, 'Churn Rate']}
              />
              <Bar dataKey="churnRate" radius={[6, 6, 0, 0]} barSize={24}>
                {CHURN_VERIFIED_SEGMENTS.map((entry) => (
                  <Cell key={entry.id} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  }

  const verifiedStocks = STOCK_2024_VERIFIED_RETURNS.filter(
    (s): s is typeof s & { returnPct: number } => s.returnPct !== null
  );

  return (
    <div className="overflow-hidden rounded-xl border border-slate-100 bg-slate-50/75 p-3.5 transition-transform duration-500 ease-out group-hover:scale-[1.015] dark:border-slate-800 dark:bg-slate-900/60">
      <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400">
        <span>Verified 2024 Equity Returns</span>
        <span className="font-mono-num text-emerald-600 dark:text-emerald-400">INFY: +28%</span>
      </div>
      <div className="h-32 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={verifiedStocks}
            margin={{ top: 6, right: 12, left: -18, bottom: 0 }}
          >
            <XAxis
              dataKey="company"
              tick={{ fill: axisColor, fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              domain={[-15, 35]}
              tick={{ fill: axisColor, fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: tooltipBg,
                borderColor: tooltipBorder,
                borderRadius: '10px',
                color: tooltipText,
                fontSize: '11px',
              }}
              formatter={(v: number) => [`${v > 0 ? `+${v}%` : `${v}%`}`, '2024 Return']}
            />
            <Bar dataKey="returnPct" radius={[6, 6, 6, 6]} barSize={36}>
              {verifiedStocks.map((entry) => (
                <Cell key={entry.ticker} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function ProjectsSection({ onPlaceholderClick }: ProjectsSectionProps) {
  const handleGithubClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    project: ProjectItem
  ) => {
    if (isPlaceholderUrl(project.githubUrl)) {
      e.preventDefault();
      onPlaceholderClick({
        label: `${project.title} — GitHub Repository`,
        placeholderKey: project.githubUrl,
      });
    }
  };

  return (
    <section
      id="projects"
      className="border-y border-slate-200/70 bg-white/55 py-20 backdrop-blur-xs sm:py-24 dark:border-slate-800/70 dark:bg-[#0B1120]/65"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7C3AED]/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#7C3AED] uppercase dark:bg-[#8B5CF6]/20 dark:text-[#C4B5FD]">
              <Layers className="h-3.5 w-3.5" />
              Featured Projects
            </span>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#0F1E3D] sm:text-4xl lg:text-[2.55rem] dark:text-white">
              End-to-End Data Analytics Case Studies
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-[1.08rem] dark:text-slate-300">
              Production-style analytics pipelines spanning ETL, SQL warehousing, probabilistic
              modeling, and executive Power BI dashboards.
            </p>
          </div>
          <a
            href="#data-stories"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7C3AED] transition hover:translate-x-0.5 hover:text-[#6D28D9] dark:text-[#A78BFA]"
          >
            <TrendingUp className="h-4 w-4" />
            <span>Explore Interactive Dashboards</span>
          </a>
        </RevealOnScroll>

        <div className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <RevealOnScroll key={project.id} delayMs={index * 100} className="min-w-0">
              <TiltCard
                maxTilt={4}
                className="group flex h-full min-w-0 flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/95 p-6 shadow-sm transition-all duration-300 hover:border-[#7C3AED]/55 hover:shadow-[0_20px_45px_-15px_rgba(124,58,237,0.22)] dark:border-slate-800 dark:bg-[#11192C]/95 dark:hover:border-[#8B5CF6]/65 dark:hover:shadow-[0_20px_45px_-15px_rgba(139,92,246,0.3)]"
              >
                <div>
                  {/* Header & Index */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-num rounded-lg bg-[#0F1E3D]/6 px-2.5 py-1 text-xs font-bold text-[#0F1E3D] dark:bg-slate-800 dark:text-slate-200">
                      PROJECT 0{index + 1}
                    </span>
                    <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Verified Resume Metrics
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-[1.35rem] leading-snug font-bold text-[#0F1E3D] transition group-hover:text-[#7C3AED] dark:text-white dark:group-hover:text-[#A78BFA]">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-[15px] dark:text-slate-300">
                    {project.shortDescription}
                  </p>

                  {/* Tech Stack Badges */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-200 bg-[#F7F8FC] px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition hover:border-[#7C3AED]/40 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Key KPIs Grid */}
                  <div className="mt-5 grid grid-cols-2 gap-2.5">
                    {project.kpis.slice(0, 4).map((kpi) => (
                      <div
                        key={kpi.label}
                        className="rounded-xl border border-slate-100 bg-[#F7F8FC]/85 px-3 py-2.5 transition group-hover:border-[#7C3AED]/20 dark:border-slate-800 dark:bg-slate-900/70"
                      >
                        <p className="font-mono-num text-lg font-extrabold text-[#0F1E3D] dark:text-white">
                          <AnimatedCounter value={kpi.value} />
                        </p>
                        <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                          {kpi.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Interactive Mini Chart */}
                  <div className="mt-5">
                    <ProjectCardPreviewChart project={project} />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-5 dark:border-slate-800">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="group/btn inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#0F1E3D] to-[#7C3AED] px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#7C3AED]/30"
                  >
                    <Eye className="h-3.5 w-3.5 transition-transform group-hover/btn:scale-110" />
                    <span>View Project Details</span>
                  </Link>

                  <a
                    href={
                      isPlaceholderUrl(project.githubUrl)
                        ? `#github-${project.slug}`
                        : project.githubUrl
                    }
                    target={isPlaceholderUrl(project.githubUrl) ? undefined : '_blank'}
                    rel={isPlaceholderUrl(project.githubUrl) ? undefined : 'noopener noreferrer'}
                    onClick={(e) => handleGithubClick(e, project)}
                    className="group/gh inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F1E3D] hover:text-[#0F1E3D] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-[#8B5CF6] dark:hover:text-white"
                  >
                    <Github className="h-3.5 w-3.5 transition-transform group-hover/gh:rotate-6" />
                    <span>View on GitHub</span>
                    <ArrowUpRight className="h-3 w-3 transition-transform group-hover/gh:translate-x-0.5 group-hover/gh:-translate-y-0.5" />
                  </a>
                </div>
              </TiltCard>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
