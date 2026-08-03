type Ratio = "square" | "portrait" | "wide" | "fill";

const ratioClass: Record<Ratio, string> = {
  square: "aspect-square",
  portrait: "aspect-[9/16]",
  wide: "aspect-video",
  fill: "absolute inset-0",
};

/** Hash estable: el mismo id produce siempre el mismo gradiente, en server y cliente. */
function hueFrom(seed: string): number {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = (h * 31 + seed.charCodeAt(i)) % 360;
  }
  return h;
}

interface PlaceholderProps {
  seed: string;
  ratio?: Ratio;
  label?: string;
  className?: string;
}

/**
 * Bloque de relleno para la maqueta. Mantiene el ratio correcto sin usar
 * material con derechos. Reemplazar por <Image> cuando haya assets reales.
 */
export function Placeholder({ seed, ratio = "square", label, className = "" }: PlaceholderProps) {
  const hue = hueFrom(seed);

  return (
    <div
      aria-hidden={!label}
      role={label ? "img" : undefined}
      aria-label={label}
      className={`${ratioClass[ratio]} relative overflow-hidden bg-surface ${className}`}
      style={{
        backgroundImage: `linear-gradient(135deg,
          hsl(${hue} 55% 22%) 0%,
          hsl(${(hue + 40) % 360} 45% 8%) 55%,
          hsl(${(hue + 90) % 360} 60% 14%) 100%)`,
      }}
    >
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, #fff 0 1px, transparent 1px 9px)",
        }}
      />
    </div>
  );
}
