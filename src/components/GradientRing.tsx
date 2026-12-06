// Hover'da arkada beliren mavi gradyan çerçeve.
export default function GradientRing({ show = "group-hover:opacity-100", animated = false }: { show?: string; animated?: boolean }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute rounded-full opacity-0 transition-opacity duration-300 ${show} ${
        animated ? "accent-gradient-animated" : "accent-gradient"
      }`}
      style={{ inset: -2 }}
    />
  );
}
