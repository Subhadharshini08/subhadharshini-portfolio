import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Award,
  BarChart3,
  Briefcase,
  Cpu,
  Download,
  Home,
  Layers,
  Mail,
  Menu,
  Moon,
  Sun,
  User,
  X,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

const NAV_LINKS = [
  { label: 'Home', id: 'home', icon: Home },
  { label: 'About', id: 'about', icon: User },
  { label: 'Skills', id: 'skills', icon: Cpu },
  { label: 'Experience', id: 'experience', icon: Briefcase },
  { label: 'Projects', id: 'projects', icon: Layers },
  { label: 'Certifications', id: 'certifications', icon: Award },
  { label: 'Contact', id: 'contact', icon: Mail },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);

      if (location.pathname !== '/') return;
      const scrollPos = window.scrollY + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(NAV_LINKS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false);
    setActiveSection(sectionId);
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId } });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-3 z-40 mx-auto w-full max-w-7xl px-3 sm:px-6 lg:px-8">
      <div
        className={`relative rounded-full p-[1px] transition-all duration-300 ${
          scrolled
            ? 'bg-gradient-to-r from-[#3B82F6]/45 via-[#7C3AED]/50 to-[#3B82F6]/45 shadow-[0_12px_36px_-10px_rgba(15,30,61,0.22)] dark:shadow-[0_12px_36px_-10px_rgba(124,58,237,0.3)]'
            : 'bg-gradient-to-r from-slate-200/90 via-[#7C3AED]/25 to-slate-200/90 shadow-md dark:from-slate-800 dark:via-[#8B5CF6]/35 dark:to-slate-800'
        }`}
      >
        <div className="flex items-center justify-between gap-2 rounded-full bg-white/80 px-3 py-2 backdrop-blur-xl sm:px-4 dark:bg-[#0B1222]/82">
          {/* Brand */}
          <Link
            to="/"
            onClick={() => handleNavClick('home')}
            className="group flex shrink-0 items-center gap-2.5 rounded-full pr-1 focus:outline-none"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#0F1E3D] to-[#7C3AED] text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
              <BarChart3 className="h-4.5 w-4.5" />
            </span>
            <div className="leading-tight">
              <span className="font-display block text-sm font-bold tracking-tight text-[#0F1E3D] dark:text-white">
                {PERSONAL_INFO.shortName}
              </span>
              <span className="hidden text-[10px] font-semibold tracking-wide text-slate-500 uppercase sm:block dark:text-slate-400">
                Data Analyst
              </span>
            </div>
          </Link>

          {/* Desktop Floating Pill Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-0.5 rounded-full bg-slate-100/75 p-1 xl:gap-1 lg:flex dark:bg-slate-900/75"
          >
            {NAV_LINKS.map((item) => {
              const Icon = item.icon;
              const isActive =
                location.pathname === '/' && activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`group relative flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-250 xl:px-3.5 xl:text-[13px] ${
                    isActive
                      ? 'bg-white text-[#0F1E3D] shadow-xs dark:bg-[#19233D] dark:text-white'
                      : 'text-slate-600 hover:bg-white/60 hover:text-[#0F1E3D] dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
                  }`}
                >
                  <Icon
                    className={`h-3.5 w-3.5 transition-transform duration-200 group-hover:scale-110 ${
                      isActive
                        ? 'text-[#7C3AED] dark:text-[#A78BFA]'
                        : 'text-slate-400 group-hover:text-[#3B82F6]'
                    }`}
                  />
                  <span>{item.label}</span>
                  {/* Animated active underline */}
                  <span
                    aria-hidden="true"
                    className={`absolute right-3 bottom-0.5 left-3 h-[2px] rounded-full bg-gradient-to-r from-[#3B82F6] to-[#7C3AED] transition-all duration-300 ${
                      isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Right Actions: Theme + Separate Resume Pill */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/90 bg-white/90 text-slate-700 transition duration-200 hover:scale-105 hover:border-[#7C3AED]/40 dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-200"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-[#0F1E3D]" />
              )}
            </button>

            <a
              href={PERSONAL_INFO.resumePdfPath}
              download={PERSONAL_INFO.resumeDownloadFilename}
              className="hidden items-center gap-1.5 rounded-full bg-gradient-to-r from-[#0F1E3D] via-[#1D356B] to-[#7C3AED] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_-6px_rgba(124,58,237,0.55)] focus:ring-2 focus:ring-[#7C3AED]/40 focus:outline-none sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/90 bg-white/90 text-slate-700 transition hover:bg-slate-50 lg:hidden dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-200"
            >
              {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Glass Drawer */}
      {mobileOpen && (
        <div className="mt-2.5 rounded-3xl border border-slate-200/80 bg-white/92 p-4 shadow-xl backdrop-blur-xl lg:hidden dark:border-slate-700/80 dark:bg-[#0D1528]/92">
          <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((item) => {
              const Icon = item.icon;
              const isActive =
                location.pathname === '/' && activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-2 rounded-2xl px-3.5 py-2.5 text-left text-sm font-semibold transition ${
                    isActive
                      ? 'bg-[#7C3AED]/12 text-[#7C3AED] dark:bg-[#8B5CF6]/20 dark:text-[#C4B5FD]'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
          <a
            href={PERSONAL_INFO.resumePdfPath}
            download={PERSONAL_INFO.resumeDownloadFilename}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#0F1E3D] to-[#7C3AED] px-4 py-2.5 text-sm font-semibold text-white shadow-sm"
          >
            <Download className="h-4 w-4" />
            <span>Download Resume</span>
          </a>
        </div>
      )}
    </header>
  );
}
