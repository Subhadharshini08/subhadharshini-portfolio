import {
  BarChart3,
  Code2,
  Database,
  FileSpreadsheet,
  HardDrive,
  Layers,
  PieChart,
  Sigma,
  Table2,
  Target,
  Terminal,
} from 'lucide-react';
import { SKILL_CATEGORIES, SkillCategory } from '../data/portfolioData';
import { RevealOnScroll } from './RevealOnScroll';
import { TiltCard } from './TiltCard';

const ICON_MAP: Record<SkillCategory['iconName'], typeof Code2> = {
  code: Code2,
  'bar-chart': BarChart3,
  'pie-chart': PieChart,
  table: Table2,
  database: Database,
  target: Target,
};

interface CoreTechItem {
  name: string;
  role: string;
  icon: typeof Code2;
  accentColor: string;
  glowClass: string;
  badgeBg: string;
  delayClass: string;
}

const CORE_TECH_STACK: CoreTechItem[] = [
  {
    name: 'Python',
    role: 'Data Pipelines & Modeling',
    icon: Terminal,
    accentColor: 'text-[#2563EB] dark:text-[#60A5FA]',
    glowClass: 'hover:border-[#3B82F6]/50 hover:shadow-[0_12px_30px_-10px_rgba(59,130,246,0.35)]',
    badgeBg: 'bg-[#3B82F6]/12 dark:bg-[#3B82F6]/20',
    delayClass: 'animate-float-slow',
  },
  {
    name: 'SQL',
    role: 'Analytical Querying',
    icon: Database,
    accentColor: 'text-[#6D28D9] dark:text-[#A78BFA]',
    glowClass: 'hover:border-[#7C3AED]/50 hover:shadow-[0_12px_30px_-10px_rgba(124,58,237,0.35)]',
    badgeBg: 'bg-[#7C3AED]/12 dark:bg-[#8B5CF6]/20',
    delayClass: 'animate-float-delayed',
  },
  {
    name: 'Power BI',
    role: 'Interactive Dashboards',
    icon: BarChart3,
    accentColor: 'text-[#D97706] dark:text-[#FBBF24]',
    glowClass: 'hover:border-[#F59E0B]/50 hover:shadow-[0_12px_30px_-10px_rgba(245,158,11,0.32)]',
    badgeBg: 'bg-[#F59E0B]/12 dark:bg-[#F59E0B]/20',
    delayClass: 'animate-float-slow',
  },
  {
    name: 'Excel',
    role: 'Pivot, XLOOKUP & Models',
    icon: FileSpreadsheet,
    accentColor: 'text-[#059669] dark:text-[#34D399]',
    glowClass: 'hover:border-[#10B981]/50 hover:shadow-[0_12px_30px_-10px_rgba(16,185,129,0.32)]',
    badgeBg: 'bg-[#10B981]/12 dark:bg-[#10B981]/20',
    delayClass: 'animate-float-delayed',
  },
  {
    name: 'Pandas',
    role: 'Data Cleaning & EDA',
    icon: Layers,
    accentColor: 'text-[#7C3AED] dark:text-[#C4B5FD]',
    glowClass: 'hover:border-[#8B5CF6]/50 hover:shadow-[0_12px_30px_-10px_rgba(139,92,246,0.35)]',
    badgeBg: 'bg-[#8B5CF6]/12 dark:bg-[#8B5CF6]/20',
    delayClass: 'animate-float-slow',
  },
  {
    name: 'NumPy',
    role: 'Numerical Computing',
    icon: Sigma,
    accentColor: 'text-[#0284C7] dark:text-[#38BDF8]',
    glowClass: 'hover:border-[#0EA5E9]/50 hover:shadow-[0_12px_30px_-10px_rgba(14,165,233,0.32)]',
    badgeBg: 'bg-[#0EA5E9]/12 dark:bg-[#0EA5E9]/20',
    delayClass: 'animate-float-delayed',
  },
  {
    name: 'Tableau',
    role: 'Visual Storytelling',
    icon: PieChart,
    accentColor: 'text-[#E11D48] dark:text-[#FB7185]',
    glowClass: 'hover:border-[#F43F5E]/50 hover:shadow-[0_12px_30px_-10px_rgba(244,63,94,0.3)]',
    badgeBg: 'bg-[#F43F5E]/12 dark:bg-[#F43F5E]/20',
    delayClass: 'animate-float-slow',
  },
  {
    name: 'MySQL',
    role: 'Relational Warehousing',
    icon: HardDrive,
    accentColor: 'text-[#0369A1] dark:text-[#7DD3FC]',
    glowClass: 'hover:border-[#0284C7]/50 hover:shadow-[0_12px_30px_-10px_rgba(2,132,199,0.32)]',
    badgeBg: 'bg-[#0284C7]/12 dark:bg-[#0284C7]/20',
    delayClass: 'animate-float-delayed',
  },
  {
    name: 'SQLite',
    role: 'Structured ETL Storage',
    icon: Table2,
    accentColor: 'text-[#0D9488] dark:text-[#2DD4BF]',
    glowClass: 'hover:border-[#14B8A6]/50 hover:shadow-[0_12px_30px_-10px_rgba(20,184,166,0.32)]',
    badgeBg: 'bg-[#14B8A6]/12 dark:bg-[#14B8A6]/20',
    delayClass: 'animate-float-slow',
  },
];

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-y border-slate-200/70 bg-white/55 py-20 backdrop-blur-xs sm:py-24 dark:border-slate-800/70 dark:bg-[#0B1120]/65"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="max-w-2xl">
          <span className="inline-flex items-center rounded-full bg-[#3B82F6]/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#2563EB] uppercase dark:bg-[#60A5FA]/15 dark:text-[#93C5FD]">
            Technical Capabilities
          </span>
          <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#0F1E3D] sm:text-4xl lg:text-[2.55rem] dark:text-white">
            Core Analytics Stack &amp; Skills
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-[1.08rem] dark:text-slate-300">
            Hands-on proficiency across querying, statistical exploration, spreadsheet modeling,
            and interactive BI dashboarding.
          </p>
        </RevealOnScroll>

        {/* Interactive Core Technology Showcase Grid */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-9">
          {CORE_TECH_STACK.map((tech, idx) => {
            const TechIcon = tech.icon;
            return (
              <RevealOnScroll key={tech.name} delayMs={idx * 45}>
                <div
                  className={`group flex h-full flex-col items-center justify-center rounded-2xl border border-slate-200/90 bg-white/95 p-4 text-center shadow-xs transition-all duration-300 hover:-translate-y-1.5 dark:border-slate-800 dark:bg-[#11192C]/95 ${tech.glowClass}`}
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 ${tech.badgeBg} ${tech.accentColor}`}
                  >
                    <TechIcon className={`h-6 w-6 ${tech.delayClass}`} />
                  </div>
                  <p className="font-display mt-3 text-sm font-bold text-[#0F1E3D] dark:text-white">
                    {tech.name}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                    {tech.role}
                  </p>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>

        {/* Full Resume Skill Categories */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = ICON_MAP[category.iconName];
            return (
              <RevealOnScroll key={category.id} delayMs={idx * 70}>
                <TiltCard
                  maxTilt={3}
                  className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/95 p-6 shadow-sm transition-colors duration-300 hover:border-[#7C3AED]/45 hover:shadow-lg dark:border-slate-800 dark:bg-[#11192C]/95 dark:hover:border-[#8B5CF6]/55"
                >
                  <div>
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0F1E3D]/6 text-[#0F1E3D] transition group-hover:bg-[#7C3AED]/15 dark:bg-[#7C3AED]/20 dark:text-[#C4B5FD]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#0F1E3D] dark:text-white">
                          {category.title}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {category.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-xl border border-slate-200/90 bg-[#F7F8FC] px-3 py-1.5 text-xs font-semibold text-slate-700 transition duration-200 hover:-translate-y-0.5 hover:border-[#7C3AED]/45 hover:text-[#7C3AED] dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:border-[#8B5CF6]/55 dark:hover:text-[#C4B5FD]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
