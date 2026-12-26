import { useState } from 'react';
import {
  Mail,
  MapPin,
  Phone,
  Send,
  ExternalLink,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { PlaceholderNotice } from './PlaceholderNoticeModal';
import { RevealOnScroll } from './RevealOnScroll';
import { TiltCard } from './TiltCard';

interface ContactSectionProps {
  onPlaceholderClick?: (notice: PlaceholderNotice) => void;
}

function GitHubOfficialIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function LinkedInOfficialIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export function ContactSection(_props: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [mailtoLaunched, setMailtoLaunched] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim() || 'Recruiter'}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${mailSubject}&body=${mailBody}`;
    setMailtoLaunched(true);
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <RevealOnScroll className="max-w-3xl">
          <span className="inline-flex items-center rounded-full bg-[#3B82F6]/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#2563EB] uppercase dark:bg-[#60A5FA]/15 dark:text-[#93C5FD]">
            Get In Touch
          </span>
          <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#0F1E3D] sm:text-4xl lg:text-[2.55rem] lg:leading-[1.15] dark:text-white">
            Let&apos;s Connect and Create Something Meaningful With Data.
          </h2>
          <p className="mt-4 text-base leading-[1.75] text-slate-600 sm:text-[1.08rem] dark:text-slate-300">
            Seeking entry-level Data Analyst opportunities and collaborative analytics projects.
            Connect with me on GitHub, LinkedIn, or reach out directly via email.
          </p>
        </RevealOnScroll>

        {/* Three Equally Sized Glassmorphism Social & Email Contact Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {/* Card 1: GitHub Profile */}
          <RevealOnScroll delayMs={40}>
            <TiltCard maxTilt={3.5} className="h-full rounded-2xl">
              <a
                href={PERSONAL_INFO.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/85 bg-white/80 p-6 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#7C3AED]/55 hover:shadow-[0_18px_40px_-12px_rgba(124,58,237,0.28)] dark:border-slate-700/80 dark:bg-[#11192C]/80 dark:hover:border-[#8B5CF6]/65 dark:hover:shadow-[0_18px_40px_-12px_rgba(139,92,246,0.35)]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0F1E3D] text-white shadow-xs transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#7C3AED]">
                      <GitHubOfficialIcon className="h-6 w-6" />
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100/90 px-2.5 py-1 text-[11px] font-semibold text-slate-600 transition group-hover:bg-[#7C3AED]/12 group-hover:text-[#7C3AED] dark:bg-slate-800 dark:text-slate-300 dark:group-hover:text-[#C4B5FD]">
                      <span>Open</span>
                      <ExternalLink className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  <h3 className="font-display mt-5 text-xl font-bold text-[#0F1E3D] transition-colors group-hover:text-[#7C3AED] dark:text-white dark:group-hover:text-[#A78BFA]">
                    GitHub Profile
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                    Explore my SQL, Python, and Power BI analytics code &amp; repositories.
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-200/70 pt-4 text-xs font-semibold text-[#7C3AED] dark:border-slate-800 dark:text-[#A78BFA]">
                  <span className="font-mono-num truncate">@Subhadharshini08</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </a>
            </TiltCard>
          </RevealOnScroll>

          {/* Card 2: LinkedIn Profile */}
          <RevealOnScroll delayMs={110}>
            <TiltCard maxTilt={3.5} className="h-full rounded-2xl">
              <a
                href={PERSONAL_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/85 bg-white/80 p-6 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#3B82F6]/60 hover:shadow-[0_18px_40px_-12px_rgba(59,130,246,0.3)] dark:border-slate-700/80 dark:bg-[#11192C]/80 dark:hover:border-[#60A5FA]/70 dark:hover:shadow-[0_18px_40px_-12px_rgba(96,165,250,0.35)]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0A66C2] text-white shadow-xs transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#2563EB]">
                      <LinkedInOfficialIcon className="h-5.5 w-5.5" />
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100/90 px-2.5 py-1 text-[11px] font-semibold text-slate-600 transition group-hover:bg-[#3B82F6]/12 group-hover:text-[#2563EB] dark:bg-slate-800 dark:text-slate-300 dark:group-hover:text-[#93C5FD]">
                      <span>Open</span>
                      <ExternalLink className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  <h3 className="font-display mt-5 text-xl font-bold text-[#0F1E3D] transition-colors group-hover:text-[#2563EB] dark:text-white dark:group-hover:text-[#60A5FA]">
                    LinkedIn Profile
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                    Connect with me professionally for Data Analyst roles &amp; networking.
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-200/70 pt-4 text-xs font-semibold text-[#2563EB] dark:border-slate-800 dark:text-[#60A5FA]">
                  <span className="truncate">subhadharshini-s-2186722a3</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </a>
            </TiltCard>
          </RevealOnScroll>

          {/* Card 3: Email Me */}
          <RevealOnScroll delayMs={180}>
            <TiltCard maxTilt={3.5} className="h-full rounded-2xl">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/85 bg-white/80 p-6 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#7C3AED]/55 hover:shadow-[0_18px_40px_-12px_rgba(124,58,237,0.28)] dark:border-slate-700/80 dark:bg-[#11192C]/80 dark:hover:border-[#8B5CF6]/65 dark:hover:shadow-[0_18px_40px_-12px_rgba(139,92,246,0.35)]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#3B82F6] to-[#7C3AED] text-white shadow-xs transition-transform duration-300 group-hover:scale-110">
                      <Mail className="h-6 w-6" />
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100/90 px-2.5 py-1 text-[11px] font-semibold text-slate-600 transition group-hover:bg-[#7C3AED]/12 group-hover:text-[#7C3AED] dark:bg-slate-800 dark:text-slate-300 dark:group-hover:text-[#C4B5FD]">
                      <span>Mailto</span>
                    </span>
                  </div>

                  <h3 className="font-display mt-5 text-xl font-bold text-[#0F1E3D] transition-colors group-hover:text-[#7C3AED] dark:text-white dark:group-hover:text-[#A78BFA]">
                    Email Me
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                    Click to open your default email client and send a message directly.
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-200/70 pt-4 text-xs font-semibold text-[#7C3AED] dark:border-slate-800 dark:text-[#A78BFA]">
                  <span className="truncate">{PERSONAL_INFO.email}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </a>
            </TiltCard>
          </RevealOnScroll>
        </div>

        {/* Direct Contact Details + Contact Form */}
        <RevealOnScroll delayMs={120} className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="flex items-center gap-3.5 rounded-2xl border border-slate-200/90 bg-white/90 p-4 shadow-2xs backdrop-blur-xs transition hover:border-[#7C3AED]/45 dark:border-slate-800 dark:bg-[#11192C]/90"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#7C3AED]/10 text-[#7C3AED] dark:bg-[#8B5CF6]/20 dark:text-[#A78BFA]">
                <Mail className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Email</p>
                <p className="truncate text-sm font-semibold text-[#0F1E3D] dark:text-white">
                  {PERSONAL_INFO.email}
                </p>
              </div>
            </a>

            <a
              href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-3.5 rounded-2xl border border-slate-200/90 bg-white/90 p-4 shadow-2xs backdrop-blur-xs transition hover:border-[#3B82F6]/45 dark:border-slate-800 dark:bg-[#11192C]/90"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#3B82F6]/10 text-[#3B82F6] dark:bg-[#60A5FA]/20 dark:text-[#60A5FA]">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Phone</p>
                <p className="font-mono-num text-sm font-semibold text-[#0F1E3D] dark:text-white">
                  {PERSONAL_INFO.phone}
                </p>
              </div>
            </a>

            <div className="flex items-center gap-3.5 rounded-2xl border border-slate-200/90 bg-white/90 p-4 shadow-2xs backdrop-blur-xs dark:border-slate-800 dark:bg-[#11192C]/90">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-[#0F1E3D] dark:bg-slate-800 dark:text-slate-200">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Location</p>
                <p className="text-sm font-semibold text-[#0F1E3D] dark:text-white">
                  {PERSONAL_INFO.location}
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form (Mailto Fallback) */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-slate-200/90 bg-white/90 p-6 shadow-sm backdrop-blur-md sm:p-8 dark:border-slate-800 dark:bg-[#11192C]/90"
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl font-bold text-[#0F1E3D] dark:text-white">
                  Send a Message
                </h3>
                <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  Opens your default email client (mailto)
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-slate-200 bg-[#F7F8FC] px-3.5 py-2.5 text-sm text-[#0F1E3D] outline-none transition focus:border-[#7C3AED] focus:bg-white dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:border-[#8B5CF6]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-slate-200 bg-[#F7F8FC] px-3.5 py-2.5 text-sm text-[#0F1E3D] outline-none transition focus:border-[#7C3AED] focus:bg-white dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:border-[#8B5CF6]"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Data Analyst Opportunity / Collaboration"
                  className="w-full rounded-xl border border-slate-200 bg-[#F7F8FC] px-3.5 py-2.5 text-sm text-[#0F1E3D] outline-none transition focus:border-[#7C3AED] focus:bg-white dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:border-[#8B5CF6]"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about the role, team, or analytics project..."
                  className="w-full resize-y rounded-xl border border-slate-200 bg-[#F7F8FC] px-3.5 py-2.5 text-sm text-[#0F1E3D] outline-none transition focus:border-[#7C3AED] focus:bg-white dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:border-[#8B5CF6]"
                />
              </div>

              {mailtoLaunched && (
                <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>
                    Email draft opened in your mail client addressed to {PERSONAL_INFO.email}.
                  </span>
                </div>
              )}

              <button
                type="submit"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0F1E3D] to-[#7C3AED] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg focus:ring-2 focus:ring-[#7C3AED]/40 focus:outline-none sm:w-auto"
              >
                <Send className="h-4 w-4" />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
