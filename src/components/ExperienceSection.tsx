import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { INTERNSHIPS } from '../data/portfolioData';
import { RevealOnScroll } from './RevealOnScroll';

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="max-w-2xl">
          <span className="inline-flex items-center rounded-full bg-[#7C3AED]/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#7C3AED] uppercase dark:bg-[#8B5CF6]/20 dark:text-[#C4B5FD]">
            Experience
          </span>
          <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#0F1E3D] sm:text-4xl lg:text-[2.55rem] dark:text-white">
            Internship Experience
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-[1.08rem] dark:text-slate-300">
            Applying data preparation, Python analysis, dashboard design, and stakeholder
            requirements translation in industry settings.
          </p>
        </RevealOnScroll>

        {/* Vertical Timeline */}
        <div className="relative mt-12 space-y-8 pl-6 before:absolute before:top-2 before:bottom-2 before:left-2.5 before:w-0.5 before:bg-gradient-to-b before:from-[#7C3AED] before:via-[#3B82F6] before:to-slate-200 sm:pl-10 sm:before:left-4 dark:before:to-slate-800">
          {INTERNSHIPS.map((exp, index) => (
            <RevealOnScroll key={exp.id} delayMs={index * 110}>
              <article className="relative">
                {/* Timeline marker */}
                <span
                  aria-hidden="true"
                  className={`absolute top-6 -left-[22px] flex h-5 w-5 items-center justify-center rounded-full ring-4 ring-[#F6F8FD] sm:-left-[34px] dark:ring-[#060A14] ${
                    index === 0 ? 'bg-[#7C3AED]' : 'bg-[#3B82F6]'
                  }`}
                >
                  <span className="h-2 w-2 rounded-full bg-white" />
                </span>

                <div className="rounded-2xl border border-slate-200/90 bg-white/95 p-6 shadow-sm backdrop-blur-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#7C3AED]/45 hover:shadow-lg sm:p-8 dark:border-slate-800 dark:bg-[#11192C]/95 dark:hover:border-[#8B5CF6]/55">
                  <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-start dark:border-slate-800">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F1E3D]/6 text-[#0F1E3D] dark:bg-[#7C3AED]/20 dark:text-[#C4B5FD]">
                          <Briefcase className="h-4.5 w-4.5" />
                        </span>
                        <div>
                          <h3 className="font-display text-xl font-bold text-[#0F1E3D] sm:text-2xl dark:text-white">
                            {exp.role}
                          </h3>
                          <p className="text-sm font-semibold text-[#7C3AED] sm:text-base dark:text-[#A78BFA]">
                            {exp.company}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 dark:bg-slate-800">
                        <Calendar className="h-3.5 w-3.5 text-[#3B82F6]" />
                        {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1.5 dark:bg-slate-800">
                        <MapPin className="h-3.5 w-3.5 text-[#7C3AED]" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 font-mono-num text-xs font-medium text-slate-500 dark:text-slate-400">
                    Timeline: {exp.duration}
                  </p>

                  <ul className="mt-4 space-y-2.5">
                    {exp.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300"
                      >
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#3B82F6]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg bg-[#7C3AED]/8 px-2.5 py-1 text-xs font-semibold text-[#7C3AED] dark:bg-[#8B5CF6]/15 dark:text-[#C4B5FD]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
