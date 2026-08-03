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
import { useI18n } from "@/lib/i18n";
import type { Photo } from "@/types";

// Parallax por columna, a distinta velocidad.
//
// ⚠️ Estos números están calibrados contra el alto de la sección (`h-[400vh]`).
// Las columnas miden ~5400px y el tramo de scroll que las mueve es
// `0.75 * (altoSección - 1vh)`. Si el desplazamiento (alto × %) supera mucho ese
// tramo, el contenido sube MÁS RÁPIDO que el dedo: con -70/-82% iba a 2-2.4× y se
// sentía como que el scroll se trababa. Manteniéndolo en ~1.2-1.3× se siente un
// parallax natural. Si tocás el alto de la sección o el nº de fotos, recalculá:
//   velocidad = (altoColumna × pct) / (0.75 × (altoSección − 1vh))
const COL_YRANGE: [string, string][] = [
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
        sizes="(max-width: 768px) 32vw, 30vw"
        className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
      />
    </button>
  );
}

export function Photos() {
  const { t } = useI18n();
  const reduced = usePrefersReducedMotion();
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
            <GalleryContainer className="px-3 md:px-6">
              {photoColumns.map((col, ci) => (
                <GalleryCol key={ci} yRange={COL_YRANGE[ci]} className={ci === 1 ? "mt-[-14%]" : ""}>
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
