import { GraduationCap, Calendar, Award } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { RevealOnScroll } from './RevealOnScroll';
import { AnimatedCounter } from './AnimatedCounter';

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-y border-slate-200/70 bg-white/55 py-20 backdrop-blur-xs sm:py-24 dark:border-slate-800/70 dark:bg-[#0B1120]/65"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7C3AED]/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#7C3AED] uppercase dark:bg-[#8B5CF6]/20 dark:text-[#C4B5FD]">
            Academic Background
          </span>
          <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#0F1E3D] sm:text-4xl lg:text-[2.55rem] dark:text-white">
            Education
          </h2>
        </RevealOnScroll>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {EDUCATION.map((edu, idx) => (
            <RevealOnScroll key={edu.degree} delayMs={idx * 100}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white/95 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#7C3AED]/45 hover:shadow-lg sm:p-7 dark:border-slate-800 dark:bg-[#11192C]/95">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0F1E3D] text-white dark:bg-[#7C3AED]">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <div className="rounded-xl border border-[#7C3AED]/25 bg-[#7C3AED]/8 px-3.5 py-1.5 text-right dark:border-[#8B5CF6]/30 dark:bg-[#8B5CF6]/15">
                    <span className="block text-[10px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                      {edu.scoreLabel}
                    </span>
                    <span className="font-mono-num text-xl font-extrabold text-[#7C3AED] dark:text-[#C4B5FD]">
                      <AnimatedCounter value={edu.scoreValue} />
                    </span>
                  </div>
                </div>

                <h3 className="font-display mt-5 text-xl font-bold text-[#0F1E3D] dark:text-white">
                  {edu.degree}
                </h3>
                <p className="mt-1.5 text-sm font-semibold text-[#3B82F6] dark:text-[#60A5FA]">
                  {edu.institution}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {edu.details}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-medium text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-[#7C3AED]" />
                  {edu.period}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Award className="h-3.5 w-3.5 text-[#3B82F6]" />
                  Verified Academic Record
                </span>
              </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
