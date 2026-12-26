import {
  ArrowRight,
  BarChart2,
  Database,
  Download,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { PlaceholderNotice } from './PlaceholderNoticeModal';
import { MagneticWrapper } from './MagneticWrapper';
import { AnimatedCounter } from './AnimatedCounter';

interface HeroProps {
  onPlaceholderClick?: (notice: PlaceholderNotice) => void;
}

export function Hero(_props: HeroProps) {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-200/70 pt-10 pb-18 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28 dark:border-slate-800/70"
    >
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-6 xl:gap-8 lg:px-8">
        {/* LEFT COLUMN */}
        <div className="min-w-0 lg:col-span-7 xl:col-span-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#7C3AED]/25 bg-white/90 px-4 py-1.5 text-xs font-semibold text-[#0F1E3D] shadow-xs backdrop-blur-xs sm:text-[13px] dark:border-[#8B5CF6]/35 dark:bg-slate-900/90 dark:text-slate-200">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            <span>B.Tech AI &amp; Data Science · Class of 2027 · CGPA 9.23</span>
          </div>

          <h1 className="hero-gradient-text font-display mt-6 text-[clamp(1.65rem,6.5vw,2.5rem)] leading-[1.12] font-extrabold tracking-tight sm:text-[clamp(2.25rem,4.6vw,3.15rem)] sm:whitespace-nowrap lg:text-[clamp(2.15rem,3.6vw,3.25rem)] lg:whitespace-nowrap">
            Hi, I&apos;m{' '}
            <span className="whitespace-nowrap">Subhadharshini&nbsp;S.</span>
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <span className="font-display text-2xl font-bold text-[#7C3AED] sm:text-[1.75rem] dark:text-[#A78BFA]">
              {PERSONAL_INFO.heroRole}
            </span>
            <span className="hidden text-slate-300 sm:inline dark:text-slate-600">|</span>
            <span className="font-display text-xl font-bold text-slate-800 sm:text-[1.65rem] dark:text-slate-100">
              {PERSONAL_INFO.heroTagline}
            </span>
          </div>

          <p className="mt-6 max-w-2xl text-base leading-[1.75] text-slate-600 sm:text-[1.15rem] dark:text-slate-300">
            {PERSONAL_INFO.heroDescription}
          </p>

          {/* Magnetic Action Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <MagneticWrapper>
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="group inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#0F1E3D] via-[#1B3366] to-[#7C3AED] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#7C3AED]/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#7C3AED]/30 focus:ring-2 focus:ring-[#7C3AED]/40 focus:outline-none sm:text-base"
              >
                <span>Explore My Projects</span>
                <ArrowRight className="h-4.5 w-4.5 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </MagneticWrapper>

            <MagneticWrapper>
              <a
                href={PERSONAL_INFO.resumePdfPath}
                download={PERSONAL_INFO.resumeDownloadFilename}
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-300/90 bg-white/90 px-5 py-3.5 text-sm font-semibold text-[#0F1E3D] shadow-xs backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7C3AED]/55 hover:bg-white sm:text-base dark:border-slate-700 dark:bg-slate-800/85 dark:text-white dark:hover:border-[#8B5CF6]/60 dark:hover:bg-slate-800"
              >
                <Download className="h-4.5 w-4.5 text-[#7C3AED] dark:text-[#A78BFA]" />
                <span>Download Resume</span>
              </a>
            </MagneticWrapper>

            <MagneticWrapper>
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 rounded-2xl border border-[#3B82F6]/25 bg-[#3B82F6]/10 px-5 py-3.5 text-sm font-semibold text-[#0F1E3D] transition hover:bg-[#3B82F6]/20 sm:text-base dark:bg-[#3B82F6]/20 dark:text-blue-200 dark:hover:bg-[#3B82F6]/30"
              >
                <span>Contact Me</span>
              </button>
            </MagneticWrapper>
          </div>

          {/* Social Links & Quick Stack */}
          <div className="mt-9 flex flex-wrap items-center gap-5 border-t border-slate-200/80 pt-6 dark:border-slate-800">
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                Connect:
              </span>
              <a
                href={PERSONAL_INFO.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/90 text-slate-700 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:scale-105 hover:border-[#0F1E3D] hover:text-[#0F1E3D] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-200 dark:hover:border-[#8B5CF6] dark:hover:text-white"
              >
                <Github className="h-4.5 w-4.5" />
              </a>
              <a
                href={PERSONAL_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/90 text-slate-700 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:scale-105 hover:border-[#3B82F6] hover:text-[#3B82F6] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-200 dark:hover:border-[#60A5FA] dark:hover:text-[#60A5FA]"
              >
                <Linkedin className="h-4.5 w-4.5" />
              </a>
              <a
                href={PERSONAL_INFO.socials.email}
                aria-label="Send Email"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/90 text-slate-700 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:scale-105 hover:border-[#7C3AED] hover:text-[#7C3AED] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-200 dark:hover:border-[#A78BFA] dark:hover:text-[#A78BFA]"
              >
                <Mail className="h-4.5 w-4.5" />
              </a>
            </div>

            <div className="hidden h-5 w-px bg-slate-200 sm:block dark:bg-slate-700" />

            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
              {['SQL', 'Python', 'Power BI', 'Excel', 'Tableau'].map((tool) => (
                <span
                  key={tool}
                  className="rounded-lg border border-slate-200/80 bg-white/85 px-2.5 py-1 backdrop-blur-xs transition hover:border-[#7C3AED]/40 dark:border-slate-700 dark:bg-slate-800/70"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Circular Profile Photo + Futuristic Analytics Rings */}
        <div className="flex min-w-0 items-center justify-center lg:col-span-5 xl:col-span-4">
          <div className="relative flex h-[310px] w-full max-w-[330px] items-center justify-center sm:h-[380px] sm:max-w-[380px]">
            {/* Outer subtle orbital rings */}
            <div
              aria-hidden="true"
              className="absolute inset-2 rounded-full border border-dashed border-[#3B82F6]/40 dark:border-[#60A5FA]/35"
            />
            <div
              aria-hidden="true"
              className="absolute inset-7 rounded-full border border-[#7C3AED]/25 bg-gradient-to-tr from-[#3B82F6]/10 via-transparent to-[#7C3AED]/14 dark:border-[#8B5CF6]/30"
            />

            {/* Decorative data node dots */}
            <span
              aria-hidden="true"
              className="absolute top-6 left-12 h-3 w-3 rounded-full bg-[#7C3AED] ring-4 ring-[#7C3AED]/20"
            />
            <span
              aria-hidden="true"
              className="absolute right-8 bottom-14 h-2.5 w-2.5 rounded-full bg-[#3B82F6] ring-4 ring-[#3B82F6]/20"
            />

            {/* Circular Profile Photo */}
            <div className="relative z-10 h-58 w-58 overflow-hidden rounded-full border-4 border-white bg-slate-100 shadow-2xl shadow-[#0F1E3D]/20 ring-2 ring-[#7C3AED]/25 sm:h-72 sm:w-72 dark:border-[#162033] dark:ring-[#8B5CF6]/35">
              <img
                src={PERSONAL_INFO.profileImagePath}
                alt="Subhadharshini S — Aspiring Data Analyst"
                className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                loading="eager"
              />
            </div>

            {/* Subtle floating analytics badge 1 */}
            <div className="animate-float-slow absolute -top-1 right-0 z-20 flex items-center gap-2.5 rounded-2xl border border-slate-200/90 bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-md sm:right-2 dark:border-slate-700 dark:bg-[#11192C]/95">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#7C3AED]/12 text-[#7C3AED] dark:bg-[#8B5CF6]/20 dark:text-[#A78BFA]">
                <TrendingUp className="h-4 w-4" />
              </div>
              <div>
                <p className="font-mono-num text-xs font-bold text-[#0F1E3D] sm:text-sm dark:text-white">
                  <AnimatedCounter value="541,909+" />
                </p>
                <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                  Retail Transactions
                </p>
              </div>
            </div>

            {/* Subtle floating analytics badge 2 */}
            <div className="animate-float-delayed absolute bottom-2 left-0 z-20 flex items-center gap-2.5 rounded-2xl border border-slate-200/90 bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-md dark:border-slate-700 dark:bg-[#11192C]/95">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#3B82F6]/12 text-[#3B82F6] dark:bg-[#60A5FA]/20 dark:text-[#60A5FA]">
                <Database className="h-4 w-4" />
              </div>
              <div>
                <p className="font-mono-num text-xs font-bold text-[#0F1E3D] dark:text-white">
                  SQL · Python · BI
                </p>
                <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                  End-to-End Pipelines
                </p>
              </div>
            </div>

            {/* Subtle floating mini bar graphic */}
            <div className="absolute right-0 bottom-20 z-20 hidden items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white/95 px-3 py-2 shadow-md backdrop-blur-md sm:flex dark:border-slate-700 dark:bg-[#11192C]/95">
              <BarChart2 className="h-4 w-4 text-[#7C3AED]" />
              <span className="font-mono-num text-xs font-bold text-[#0F1E3D] dark:text-slate-200">
                <AnimatedCounter value="9.23 CGPA" />
              </span>
              <Sparkles className="h-3.5 w-3.5 text-[#3B82F6]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
