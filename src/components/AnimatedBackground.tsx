export function AnimatedBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-gradient-to-br from-white via-[#F9F8FE] to-[#F2EEFC] select-none dark:from-[#060A14] dark:via-[#0A1022] dark:to-[#11162E]"
    >
      {/* Subtle radial lavender / soft-blue wash for depth without clutter */}
      <div
        className="absolute inset-0 opacity-75 dark:opacity-50"
        style={{
          backgroundImage:
            'radial-gradient(circle at 18% 14%, rgba(237, 233, 254, 0.7) 0%, transparent 48%), radial-gradient(circle at 84% 78%, rgba(224, 231, 255, 0.55) 0%, transparent 50%)',
        }}
      />

      {/* Soft, minimal grid texture */}
      <div
        className="bg-analytics-grid absolute inset-0 opacity-45 dark:opacity-35"
        style={{
          maskImage:
            'radial-gradient(ellipse 85% 75% at 50% 35%, #000 55%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 75% at 50% 35%, #000 55%, transparent 100%)',
        }}
      />
    </div>
  );
}
