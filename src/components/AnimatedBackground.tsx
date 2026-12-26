import { useEffect, useState } from 'react';
import { Database, Table2, TrendingUp } from 'lucide-react';

export function AnimatedBackground() {
  const [parallaxY, setParallaxY] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        setParallaxY(Math.min(window.scrollY * 0.06, 160));
        rafId = 0;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
    >
      {/* Subtle coordinate analytics grid */}
      <div className="bg-analytics-grid absolute inset-0 opacity-75" />

      {/* Parallax Navy / Electric Blue / Purple Ambient Gradient Orbs */}
      <div
        style={{ transform: `translate3d(0, ${-parallaxY}px, 0)` }}
        className="absolute inset-0 transition-transform duration-75 ease-out"
      >
        <div className="animate-orb-a absolute -top-36 -left-24 h-[32rem] w-[32rem] rounded-full bg-gradient-to-br from-[#0F1E3D]/14 via-[#3B82F6]/16 to-[#7C3AED]/14 blur-3xl dark:from-[#1E3A8A]/30 dark:via-[#3B82F6]/20 dark:to-[#7C3AED]/25" />
        <div className="animate-orb-b absolute top-1/4 -right-32 h-[34rem] w-[34rem] rounded-full bg-gradient-to-bl from-[#7C3AED]/16 via-[#3B82F6]/12 to-transparent blur-3xl dark:from-[#7C3AED]/28 dark:via-[#2563EB]/18 dark:to-transparent" />
        <div className="animate-orb-a absolute bottom-[-10rem] left-1/3 h-[28rem] w-[28rem] rounded-full bg-gradient-to-tr from-[#3B82F6]/12 via-[#7C3AED]/12 to-transparent blur-3xl dark:from-[#2563EB]/20 dark:via-[#8B5CF6]/18 dark:to-transparent" />
      </div>

      {/* Flowing Data Pipeline Connections (SVG) */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.22] dark:opacity-[0.28]"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id="dataFlowGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#7C3AED" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="dataFlowGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#60A5FA" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#0F1E3D" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {/* Flowing connection paths */}
        <path
          d="M-40 190 C 260 120, 440 310, 760 220 C 1020 145, 1210 260, 1480 170"
          stroke="url(#dataFlowGrad1)"
          strokeWidth="1.6"
          strokeDasharray="8 8"
          className="animate-data-flow"
        />
        <path
          d="M-40 640 C 310 530, 560 720, 890 590 C 1140 490, 1290 610, 1480 540"
          stroke="url(#dataFlowGrad2)"
          strokeWidth="1.4"
          strokeDasharray="6 10"
          className="animate-data-flow-reverse"
        />
        <path
          d="M180 -20 C 220 260, 390 420, 340 920"
          stroke="url(#dataFlowGrad1)"
          strokeWidth="1.1"
          strokeDasharray="5 9"
          className="animate-data-flow"
        />
        <path
          d="M1180 -20 C 1110 280, 1240 520, 1150 920"
          stroke="url(#dataFlowGrad2)"
          strokeWidth="1.1"
          strokeDasharray="5 9"
          className="animate-data-flow-reverse"
        />

        {/* Data Pipeline Junction Nodes */}
        <circle cx="315" cy="195" r="4" fill="#3B82F6" opacity="0.55" />
        <circle cx="760" cy="220" r="5" fill="#7C3AED" opacity="0.6" />
        <circle cx="1145" cy="200" r="4" fill="#3B82F6" opacity="0.55" />
        <circle cx="485" cy="635" r="4" fill="#7C3AED" opacity="0.55" />
        <circle cx="890" cy="590" r="5" fill="#3B82F6" opacity="0.6" />
      </svg>

      {/* Layer of Floating Data Analytics Elements (Parallaxed) */}
      <div
        style={{ transform: `translate3d(0, ${-parallaxY * 0.45}px, 0)` }}
        className="absolute inset-0 transition-transform duration-100 ease-out"
      >
        {/* 1. SQL Query Snippet (Top Left) */}
        <div className="animate-float-slow absolute top-[11%] left-[3%] hidden rounded-2xl border border-[#3B82F6]/20 bg-white/55 px-3.5 py-2.5 shadow-xs backdrop-blur-xs md:block dark:border-[#60A5FA]/20 dark:bg-[#0F172A]/55">
          <div className="mb-1 flex items-center gap-1.5 text-[10px] font-bold tracking-wider text-[#3B82F6] uppercase opacity-75">
            <Database className="h-3 w-3" />
            <span>SQL Query</span>
          </div>
          <code className="font-mono-num block text-[11px] leading-relaxed text-[#0F1E3D]/65 dark:text-slate-300/65">
            SELECT rfm_segment, COUNT(*)
            <br />
            FROM consumer360 GROUP BY 1;
          </code>
        </div>

        {/* 2. Animated Bar Chart & Trend Widget (Top Right) */}
        <div className="animate-float-delayed absolute top-[14%] right-[4%] hidden w-48 rounded-2xl border border-[#7C3AED]/20 bg-white/55 p-3 shadow-xs backdrop-blur-xs lg:block dark:border-[#8B5CF6]/20 dark:bg-[#0F172A]/55">
          <div className="mb-2 flex items-center justify-between text-[10px] font-bold text-[#7C3AED]/80 dark:text-[#A78BFA]/80">
            <span className="inline-flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              CLV Trend
            </span>
            <span className="font-mono-num">66%</span>
          </div>
          <div className="flex h-11 items-end gap-1.5">
            <span className="animate-bar-pulse h-[42%] flex-1 rounded-t bg-[#3B82F6]/35" />
            <span className="animate-bar-pulse-delay h-[68%] flex-1 rounded-t bg-[#60A5FA]/40" />
            <span className="animate-bar-pulse h-[54%] flex-1 rounded-t bg-[#7C3AED]/35" />
            <span className="animate-bar-pulse-delay h-[88%] flex-1 rounded-t bg-[#7C3AED]/55" />
            <span className="animate-bar-pulse h-[72%] flex-1 rounded-t bg-[#3B82F6]/45" />
          </div>
        </div>

        {/* 3. Python Pandas Snippet (Mid Left) */}
        <div className="animate-float-delayed absolute top-[46%] left-[2.5%] hidden rounded-2xl border border-[#7C3AED]/20 bg-white/50 px-3.5 py-2.5 shadow-xs backdrop-blur-xs xl:block dark:border-[#8B5CF6]/20 dark:bg-[#0F172A]/50">
          <span className="font-mono-num text-[10px] font-bold tracking-wider text-[#7C3AED]/75 uppercase">
            Python · Pandas
          </span>
          <code className="font-mono-num mt-1 block text-[11px] leading-relaxed text-[#0F1E3D]/60 dark:text-slate-300/60">
            df.groupby(&apos;contract&apos;)[&apos;churn&apos;].mean()
          </code>
        </div>

        {/* 4. Mini Data Table Widget (Mid Right) */}
        <div className="animate-float-slow absolute top-[52%] right-[3%] hidden w-52 rounded-2xl border border-[#3B82F6]/20 bg-white/50 p-3 shadow-xs backdrop-blur-xs xl:block dark:border-[#60A5FA]/20 dark:bg-[#0F172A]/50">
          <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-bold text-[#0F1E3D]/70 dark:text-slate-300/70">
            <Table2 className="h-3 w-3 text-[#3B82F6]" />
            <span>churn_metrics.sql</span>
          </div>
          <div className="font-mono-num grid grid-cols-2 gap-1 text-[10px] text-slate-600/75 dark:text-slate-300/70">
            <span className="rounded bg-slate-200/50 px-1.5 py-0.5 dark:bg-slate-800/60">M2M</span>
            <span className="rounded bg-slate-200/50 px-1.5 py-0.5 text-right dark:bg-slate-800/60">42.71%</span>
            <span className="rounded bg-slate-200/50 px-1.5 py-0.5 dark:bg-slate-800/60">2-Year</span>
            <span className="rounded bg-slate-200/50 px-1.5 py-0.5 text-right dark:bg-slate-800/60">2.85%</span>
          </div>
        </div>

        {/* 5. Genuine KPI Pill & Sparkline (Bottom Left) */}
        <div className="animate-float-slow absolute bottom-[14%] left-[5%] hidden items-center gap-3 rounded-2xl border border-[#3B82F6]/20 bg-white/55 px-3.5 py-2.5 shadow-xs backdrop-blur-xs md:flex dark:border-[#60A5FA]/20 dark:bg-[#0F172A]/55">
          <svg className="h-7 w-14" viewBox="0 0 60 28" fill="none">
            <path
              d="M2 22 L14 18 L24 20 L36 10 L46 13 L58 4"
              stroke="#7C3AED"
              strokeOpacity="0.65"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="90"
              className="animate-sparkline"
            />
          </svg>
          <div>
            <p className="font-mono-num text-xs font-bold text-[#0F1E3D]/70 dark:text-white/75">
              541,909
            </p>
            <p className="text-[10px] font-medium text-slate-500/80 dark:text-slate-400/80">
              Transactions ETL
            </p>
          </div>
        </div>

        {/* 6. Database & Stock Return Badge (Bottom Right) */}
        <div className="animate-float-delayed absolute right-[6%] bottom-[12%] hidden items-center gap-2.5 rounded-2xl border border-[#7C3AED]/20 bg-white/55 px-3.5 py-2.5 shadow-xs backdrop-blur-xs md:flex dark:border-[#8B5CF6]/20 dark:bg-[#0F172A]/55">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#3B82F6]/15 text-[#3B82F6]">
            <Database className="h-3.5 w-3.5" />
          </div>
          <div>
            <p className="font-mono-num text-xs font-bold text-[#0F1E3D]/70 dark:text-white/75">
              INFY +28%
            </p>
            <p className="text-[10px] font-medium text-slate-500/80 dark:text-slate-400/80">
              MySQL · yfinance
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
