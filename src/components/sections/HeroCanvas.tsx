"use client";

import dynamic from "next/dynamic";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

// WebGL solo existe en el browser: ssr false, y el bundle de three queda fuera
// del chunk inicial. Con ssr:false no hace falta un flag de "mounted".
const HeroScene = dynamic(() => import("@/components/hero/HeroScene"), {
  ssr: false,
});

/**
 * Enjambre de murciélagos WebGL del hero.
 *
 * Con `overlay` va ENCIMA del video (fondo transparente, sin degradados propios:
 * el oscurecido y la viñeta los pone el Hero). Sin `overlay` se dibuja a sí mismo
 * el fondo negro + resplandor, para poder usarlo suelto sobre negro.
 *
 * Si WebGL falla o el JS no carga, lo único que se pierde son los murciélagos —
 * el video/el negro de abajo siguen ahí.
 */
export function HeroCanvas({ overlay = false }: { overlay?: boolean }) {
  const reduced = usePrefersReducedMotion();

  return (
    <div
      className={`absolute inset-0 overflow-hidden ${overlay ? "" : "bg-bg"}`}
      aria-hidden="true"
    >
      {!overlay && (
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              radial-gradient(60% 50% at 50% 78%, rgba(229,9,20,0.14) 0%, transparent 60%),
              radial-gradient(45% 40% at 50% 20%, rgba(90,80,180,0.10) 0%, transparent 65%)`,
          }}
        />
      )}

      <HeroScene motion={!reduced} />

      {!overlay && (
        <div className="absolute inset-0 bg-gradient-to-b from-bg/50 via-transparent to-bg" />
      )}
    </div>
  );
}
