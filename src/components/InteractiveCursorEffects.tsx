import { useEffect, useRef, useState } from 'react';

interface Ripple {
  id: number;
  x: number;
  y: number;
}

export function InteractiveCursorEffects() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isPointerHover, setIsPointerHover] = useState(false);
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateAvailability = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches);
    };

    updateAvailability();
    finePointer.addEventListener('change', updateAvailability);
    reducedMotion.addEventListener('change', updateAvailability);

    return () => {
      finePointer.removeEventListener('change', updateAvailability);
      reducedMotion.removeEventListener('change', updateAvailability);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ringPos = { x: target.x, y: target.y };
    let rafId = 0;

    const animate = () => {
      ringPos.x += (target.x - ringPos.x) * 0.22;
      ringPos.y += (target.y - ringPos.y) * 0.22;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;
      }
      if (spotlightRef.current) {
        spotlightRef.current.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    const onMouseMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      setVisible(true);

      const el = e.target as HTMLElement | null;
      const interactive = Boolean(
        el?.closest('a, button, [role="button"], [role="tab"], input, textarea')
      );
      setIsPointerHover(interactive);
    };

    const onMouseLeave = () => {
      setVisible(false);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const id = Date.now() + Math.random();
      setRipples((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 560);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('pointerdown', onPointerDown, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      {/* Soft Gradient Spotlight Glow */}
      <div
        ref={spotlightRef}
        className={`fixed top-0 left-0 -mt-[220px] -ml-[220px] h-[440px] w-[440px] rounded-full transition-opacity duration-300 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(124, 58, 237, 0.11) 0%, rgba(59, 130, 246, 0.06) 42%, transparent 72%)',
        }}
      />

      {/* Custom Outer Cursor Ring */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 -mt-4 -ml-4 h-8 w-8 rounded-full border transition-[width,height,margin,border-color,background-color,opacity] duration-200 ${
          visible ? 'opacity-100' : 'opacity-0'
        } ${
          isPointerHover
            ? '-mt-5 -ml-5 h-10 w-10 border-[#7C3AED]/70 bg-[#7C3AED]/10 dark:border-[#A78BFA]/80'
            : 'border-[#3B82F6]/45 bg-transparent dark:border-[#60A5FA]/55'
        }`}
      />

      {/* Custom Inner Cursor Dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 -mt-1 -ml-1 h-2 w-2 rounded-full bg-[#7C3AED] shadow-sm transition-opacity duration-200 dark:bg-[#A78BFA] ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Click Ripples */}
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          style={{ left: ripple.x, top: ripple.y }}
          className="animate-click-ripple fixed h-10 w-10 rounded-full border-2 border-[#7C3AED]/55 dark:border-[#A78BFA]/65"
        />
      ))}
    </div>
  );
}
