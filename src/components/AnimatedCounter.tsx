import { useEffect, useRef, useState } from 'react';

interface AnimatedCounterProps {
  value: string;
  durationMs?: number;
}

/**
 * Animates the leading/first numeric token inside a verified stat string
 * (e.g. "541,909", "£5.9M", "42.71%", "9.23 CGPA", "+28%", "-8%", "548K+ Records")
 * while always landing on the exact original formatted string.
 */
export function AnimatedCounter({ value, durationMs = 1100 }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState(value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const match = value.match(/^([^0-9-+]*)([+-]?\d[\d,]*(?:\.\d+)?)(.*)$/);
    if (!match) {
      setDisplay(value);
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setDisplay(value);
      return;
    }

    const prefix = match[1];
    const numStr = match[2];
    const suffix = match[3];
    const hasComma = numStr.includes(',');
    const hasPlus = numStr.startsWith('+');
    const decimalMatch = numStr.match(/\.(\d+)/);
    const decimals = decimalMatch ? decimalMatch[1].length : 0;
    const target = parseFloat(numStr.replace(/,/g, ''));

    if (Number.isNaN(target)) {
      setDisplay(value);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const startAnimation = () => {
      if (hasAnimated.current) return;
      hasAnimated.current = true;
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / durationMs, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = target * eased;

        if (progress >= 1) {
          setDisplay(value);
          return;
        }

        let formatted =
          decimals > 0
            ? current.toFixed(decimals)
            : Math.round(current).toString();

        if (hasComma) {
          const parts = formatted.split('.');
          parts[0] = Number(parts[0]).toLocaleString('en-US');
          formatted = parts.join('.');
        }

        if (hasPlus && !formatted.startsWith('+')) {
          formatted = `+${formatted}`;
        }

        setDisplay(`${prefix}${formatted}${suffix}`);
        window.requestAnimationFrame(step);
      };

      window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, durationMs]);

  return <span ref={ref}>{display}</span>;
}
