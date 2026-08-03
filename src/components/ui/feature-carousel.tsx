"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { SpotifyMark } from "@/components/icons/spotify";
import type { Lanzamiento } from "@/types";

/** Píxeles de arrastre a partir de los cuales el gesto cuenta como swipe. */
const SWIPE_MIN = 45;

/**
 * Coverflow de lanzamientos (adaptado de 21st.dev @ravikatiyar162/feature-carousel).
 *
 * Cambios: sin shadcn/Button/lucide (chevrons inline, `cn` local), tarjetas
 * HORIZONTALES 16:9 (el original eran verticales), tema oscuro + acento, y cada
 * tarjeta linkea a Spotify. La central se abre al tocar; una lateral primero se
 * centra. Auto-avanza salvo con prefers-reduced-motion.
 *
 * Se puede **arrastrar con el dedo** (pointer events, así vale para touch y
 * mouse): `touch-action: pan-y` deja pasar el scroll vertical pero el gesto
 * horizontal lo toma el carrusel. Si hubo arrastre, el click del link se cancela
 * (si no, soltar el dedo sobre la tapa abriría Spotify).
 *
 * Las flechas: al costado en desktop, **abajo junto a los puntitos en mobile**.
 */
export function FeatureCarousel({ items }: { items: Lanzamiento[] }) {
  const [current, setCurrent] = useState(0);
  const reduced = usePrefersReducedMotion();

  const next = useCallback(() => setCurrent((i) => (i + 1) % items.length), [items.length]);
  const prev = useCallback(() => setCurrent((i) => (i - 1 + items.length) % items.length), [items.length]);

  // Arrastre.
  const dragX = useRef<number | null>(null);
  const dragged = useRef(false);
  const [paused, setPaused] = useState(false);

  const onPointerDown = (e: React.PointerEvent) => {
    dragX.current = e.clientX;
    dragged.current = false;
    setPaused(true);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (dragX.current === null) return;
    if (Math.abs(e.clientX - dragX.current) > 8) dragged.current = true;
  };
  const endDrag = (e: React.PointerEvent) => {
    if (dragX.current === null) return;
    const dx = e.clientX - dragX.current;
    dragX.current = null;
    setPaused(false);
    if (Math.abs(dx) >= SWIPE_MIN) (dx < 0 ? next : prev)();
    // Se limpia en el siguiente tick: el click llega justo después del pointerup.
    setTimeout(() => (dragged.current = false), 0);
  };

  useEffect(() => {
    if (reduced || paused) return;
    const t = setInterval(next, 4500);
    return () => clearInterval(t);
  }, [next, reduced, paused]);

  const arrow = (dir: "prev" | "next", className: string) => (
    <button
      type="button"
      onClick={dir === "prev" ? prev : next}
      aria-label={dir === "prev" ? "Anterior" : "Siguiente"}
      className={cn(
        "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-bg/50 text-fg backdrop-blur-sm transition-colors hover:bg-bg",
        className,
      )}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d={dir === "prev" ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} />
      </svg>
    </button>
  );

  return (
    <div className="relative w-full [perspective:1400px]">
      <div
        className="relative flex h-[52vw] max-h-[420px] min-h-[190px] touch-pan-y select-none items-center justify-center"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {items.map((it, index) => {
          const total = items.length;
          let pos = (((index - current) % total) + total) % total;
          if (pos > Math.floor(total / 2)) pos -= total;

          const isCenter = pos === 0;
          const isAdj = Math.abs(pos) === 1;
          const hidden = Math.abs(pos) > 1;

          return (
            <a
              key={it.id}
              href={it.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                // Si el dedo arrastró, fue un swipe: no abrir el link.
                if (dragged.current) {
                  e.preventDefault();
                  return;
                }
                if (!isCenter) {
                  e.preventDefault();
                  setCurrent(index);
                }
              }}
              draggable={false}
              aria-hidden={hidden}
              className={cn(
                "group absolute aspect-video h-full overflow-hidden rounded-xl border border-line shadow-2xl shadow-black/60 transition-all duration-500 ease-out",
              )}
              style={{
                transform: `translateX(${pos * 52}%) scale(${isCenter ? 1 : isAdj ? 0.82 : 0.68}) rotateY(${pos * -9}deg)`,
                zIndex: isCenter ? 10 : isAdj ? 5 : 1,
                opacity: isCenter ? 1 : isAdj ? 0.5 : 0,
                filter: isCenter ? "blur(0px)" : "blur(3px)",
                visibility: hidden ? "hidden" : "visible",
                pointerEvents: hidden ? "none" : "auto",
              }}
            >
              {/* loading="eager": las tarjetas se superponen y rotan en 3D, así
                  que el lazy-loading de next/image no se dispara al cambiar de
                  slide y quedaban tarjetas en negro.
                  OJO: no pasar `quality` acá — Next 16 sólo acepta las calidades
                  declaradas en `images.qualities` (default [75]) y cualquier otra
                  hace fallar la imagen (tarjeta negra). */}
              <Image
                src={it.cover}
                alt={it.title}
                fill
                loading="eager"
                sizes="(max-width: 768px) 85vw, 700px"
                className="object-cover"
              />
              {isCenter && (
                <>
                  <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-5 flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent transition-transform group-hover:scale-110">
                      <SpotifyMark className="h-5 w-5 text-fg" />
                    </span>
                    <span className="font-display text-base uppercase tracking-wide text-fg drop-shadow-lg md:text-xl">
                      {it.title}
                    </span>
                  </span>
                </>
              )}
            </a>
          );
        })}

        {/* Flechas al costado: sólo desde md. En mobile van abajo. */}
        {arrow("prev", "absolute left-1 top-1/2 z-20 hidden -translate-y-1/2 md:flex md:left-6")}
        {arrow("next", "absolute right-1 top-1/2 z-20 hidden -translate-y-1/2 md:flex md:right-6")}
      </div>

      {/* Controles de abajo: en mobile las flechas flanquean los puntitos. */}
      <div className="mt-6 flex items-center justify-center gap-4">
        {arrow("prev", "md:hidden")}

        <div className="flex flex-wrap items-center justify-center gap-2">
          {items.map((it, i) => (
            <button
              key={it.id}
              type="button"
              onClick={() => setCurrent(i)}
              aria-label={`Ir a ${it.title}`}
              aria-current={i === current}
              className={cn(
                "h-1.5 rounded-full transition-all",
                i === current ? "w-6 bg-accent" : "w-1.5 bg-fg/25 hover:bg-fg/50",
              )}
            />
          ))}
        </div>

        {arrow("next", "md:hidden")}
      </div>
    </div>
  );
}
