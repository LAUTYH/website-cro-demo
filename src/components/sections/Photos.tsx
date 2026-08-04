"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ContainerScroll,
  ContainerSticky,
  GalleryContainer,
  GalleryCol,
} from "@/components/ui/animated-gallery";
import { PhotoLightbox } from "@/components/ui/PhotoLightbox";
import { photos, photoColumns } from "@/data/photos";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useI18n } from "@/lib/i18n";
import type { Photo } from "@/types";

// Parallax por columna, a distinta velocidad.
//
// ⚠️ Calibrado contra el alto de la sección (`h-[400vh]`) Y contra el ancho de la
// columna — no son perillas independientes. El tramo de scroll que mueve las
// columnas es `0.75 * (altoSección − 1vh)`. Hay dos límites, y hay que respetar
// los dos:
//
//   1. VELOCIDAD = (altoColumna × pct) / (0.75 × (altoSección − 1vh)) ≲ 1.3
//      Por encima de eso las fotos suben más rápido que el dedo y se siente como
//      que el scroll se traba (con -70/-82% iba a 2-2.4×).
//   2. pct ≤ (altoColumna − 1vh) / altoColumna
//      Si te pasás, la columna se queda sin fotos y deja un hueco negro abajo.
//
// El límite (2) depende del viewport, y ahí está el porqué de los dos juegos de
// valores: las columnas de desktop son ~2x más altas que las de mobile en
// relación a la pantalla, así que aguantan mucho más recorrido (73% vs 57%).
// Un único valor fijo no sirve: el de desktop deja hueco negro en mobile, y el de
// mobile desperdicia desktop.
//
// Medido a 1150px de ancho de galería: columnas de ~3590px, velocidad 1.04-1.09 y
// ~97% de cada columna recorrida (antes se recorría sólo el 65%).
const COL_YRANGE_DESKTOP: [string, string][] = [
  ["0%", "-70%"],
  ["-2%", "-72%"],
  ["0%", "-68%"],
];
const COL_YRANGE_MOBILE: [string, string][] = [
  ["0%", "-50%"],
  ["-2%", "-52%"],
  ["0%", "-46%"],
];

function Tile({ photo, onOpen }: { photo: Photo; onOpen: (p: Photo) => void }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(photo)}
      aria-label={`Ver ${photo.alt}`}
      className="group block w-full overflow-hidden rounded-md bg-surface md:rounded-lg"
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.w}
        height={photo.h}
        // La galería está capada a 1150px → la columna nunca pasa de ~360px.
        // Sin este tope, en una pantalla ancha pedía imágenes de 640px al pedo.
        sizes="(max-width: 768px) 32vw, (max-width: 1200px) 30vw, 380px"
        className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
      />
    </button>
  );
}

export function Photos() {
  const { t } = useI18n();
  const reduced = usePrefersReducedMotion();
  // Sólo elige valores de animación, no cambia el HTML → sin riesgo de hidratación.
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const yRanges = isDesktop ? COL_YRANGE_DESKTOP : COL_YRANGE_MOBILE;
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const openPhoto = (p: Photo) => setOpenIndex(photos.findIndex((x) => x.id === p.id));

  return (
    <section id="fotos" className="relative bg-bg">
      <div className="relative z-10 px-5 pt-24 text-center md:pt-32">
        <h2 className="font-display text-4xl uppercase md:text-6xl">{t("photos.title")}</h2>
      </div>

      {reduced ? (
        // Sin animación: grilla estática con todas las fotos.
        <div className="mx-auto mt-12 grid max-w-[1400px] grid-cols-2 gap-2 px-3 sm:grid-cols-3 md:gap-3 md:px-6">
          {photos.map((p) => (
            <Tile key={p.id} photo={p} onOpen={openPhoto} />
          ))}
        </div>
      ) : (
        <ContainerScroll className="mt-8 h-[400vh]">
          <ContainerSticky className="h-svh">
            <GalleryContainer className="mx-auto max-w-[1150px] px-3 md:px-6">
              {photoColumns.map((col, ci) => (
                <GalleryCol key={ci} yRange={yRanges[ci]} className={ci === 1 ? "mt-[-14%]" : ""}>
                  {col.map((p) => (
                    <Tile key={p.id} photo={p} onOpen={openPhoto} />
                  ))}
                </GalleryCol>
              ))}
            </GalleryContainer>
          </ContainerSticky>
        </ContainerScroll>
      )}

      {openIndex !== null && (
        <PhotoLightbox photos={photos} startIndex={openIndex} onClose={() => setOpenIndex(null)} />
      )}
    </section>
  );
}
