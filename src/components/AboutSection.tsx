import { ABOUT_HIGHLIGHTS, PERSONAL_INFO } from '../data/portfolioData';
import { Award, Briefcase, Database, FolderKanban, MapPin } from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';
import { AnimatedCounter } from './AnimatedCounter';
import { TiltCard } from './TiltCard';

const HIGHLIGHT_ICONS = [Award, Briefcase, FolderKanban, Database];

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Narrative */}
          <RevealOnScroll className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#7C3AED]/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#7C3AED] uppercase dark:bg-[#8B5CF6]/20 dark:text-[#C4B5FD]">
              About Me
            </span>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#0F1E3D] sm:text-4xl lg:text-[2.55rem] lg:leading-[1.15] dark:text-white">
              Analytical Rigor Meets Clear Business Storytelling
            </h2>

            <p className="mt-5 text-base leading-[1.75] text-slate-600 sm:text-[1.08rem] dark:text-slate-300">
              {PERSONAL_INFO.objective}
            </p>

            <div className="mt-5 space-y-3 text-base leading-[1.75] text-slate-600 sm:text-[1.05rem] dark:text-slate-300">
              <p>
                Across my coursework in{' '}
                <span className="font-semibold text-[#0F1E3D] dark:text-white">
                  {PERSONAL_INFO.degree}
                </span>{' '}
                at {PERSONAL_INFO.college} and hands-on internships, I focus on the complete
                analytics lifecycle — cleaning raw, messy records, writing structured SQL queries,
                performing Exploratory Data Analysis (EDA) in Python, and building interactive
                Power BI and Tableau dashboards that answer real stakeholder questions.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4 text-sm text-slate-600 dark:text-slate-300">
              <span className="inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white/90 px-4 py-2.5 font-medium shadow-2xs backdrop-blur-xs dark:border-slate-700 dark:bg-[#11192C]/90">
                <MapPin className="h-4 w-4 text-[#7C3AED]" />
                {PERSONAL_INFO.location}
              </span>
              <span className="inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white/90 px-4 py-2.5 font-medium shadow-2xs backdrop-blur-xs dark:border-slate-700 dark:bg-[#11192C]/90">
                <Award className="h-4 w-4 text-[#3B82F6]" />
                Graduating {PERSONAL_INFO.graduationYear}
              </span>
            </div>
          </RevealOnScroll>

          {/* Highlight Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
            {ABOUT_HIGHLIGHTS.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
              return (
                <RevealOnScroll key={item.value} delayMs={idx * 90}>
                  <TiltCard
                    maxTilt={3.5}
                    className="group h-full rounded-2xl border border-slate-200/90 bg-white/92 p-6 shadow-sm backdrop-blur-xs transition-colors duration-300 hover:border-[#7C3AED]/45 hover:shadow-xl dark:border-slate-800 dark:bg-[#11192C]/92 dark:hover:border-[#8B5CF6]/55"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F1E3D] to-[#3B82F6] text-white shadow-xs transition duration-300 group-hover:scale-105 group-hover:from-[#7C3AED] group-hover:to-[#3B82F6]">
                      <Icon className="h-5.5 w-5.5" />
                    </div>
                    <p className="font-mono-num mt-4 text-[1.7rem] font-extrabold tracking-tight text-[#0F1E3D] dark:text-white">
                      <AnimatedCounter value={item.value} />
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#7C3AED] dark:text-[#A78BFA]">
                      {item.label}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-500 sm:text-[13px] dark:text-slate-400">
                      {item.detail}
                    </p>
                  </TiltCard>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
