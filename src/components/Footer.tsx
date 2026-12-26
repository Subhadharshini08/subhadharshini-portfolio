import { Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { PlaceholderNotice } from './PlaceholderNoticeModal';

interface FooterProps {
  onPlaceholderClick?: (notice: PlaceholderNotice) => void;
}

export function Footer(_props: FooterProps) {
  return (
    <footer className="border-t border-slate-200/80 bg-white/90 py-10 backdrop-blur-xs dark:border-slate-800 dark:bg-[#090E1A]/90">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div>
          <p className="font-display text-sm font-bold text-[#0F1E3D] dark:text-white">
            Designed &amp; Built by {PERSONAL_INFO.name}.
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Aspiring Data Analyst | {PERSONAL_INFO.graduationYear} · © {new Date().getFullYear()}{' '}
            {PERSONAL_INFO.name}. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs font-semibold text-slate-600 dark:text-slate-300">
          <a
            href={PERSONAL_INFO.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition hover:text-[#7C3AED]"
          >
            <Github className="h-4 w-4" />
            <span>GitHub</span>
          </a>

          <span className="text-slate-300 dark:text-slate-700">|</span>

          <a
            href={PERSONAL_INFO.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition hover:text-[#3B82F6]"
          >
            <Linkedin className="h-4 w-4" />
            <span>LinkedIn</span>
          </a>

          <span className="text-slate-300 dark:text-slate-700">|</span>

          <a
            href={PERSONAL_INFO.socials.email}
            className="inline-flex items-center gap-1.5 transition hover:text-[#7C3AED]"
          >
            <Mail className="h-4 w-4" />
            <span>Email</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
