"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { Photo } from "@/types";
import { useI18n } from "@/lib/i18n";

/**
 * Visor de fotos a pantalla completa (estilo YSY A): foto grande centrada,
 * flechas prev/next, tira de miniaturas abajo para saltar, y descarga de la foto.
 * Se cierra con la X, el fondo o Escape; navega con ← / →.
 */
export function PhotoLightbox({
  photos,
  startIndex,
  onClose,
}: {
  photos: Photo[];
  startIndex: number;
  onClose: () => void;
}) {
  const { t } = useI18n();
  const [cur, setCur] = useState(startIndex);
  const stripRef = useRef<HTMLDivElement>(null);
  const photo = photos[cur];

  const go = useCallback(
    (d: number) => setCur((c) => (c + d + photos.length) % photos.length),
    [photos.length],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  // Centra la miniatura activa en la tira.
  useEffect(() => {
    stripRef.current
      ?.querySelector(`[data-i="${cur}"]`)
      ?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [cur]);

  return (
    <div className="fixed inset-0 z-[95] flex flex-col bg-bg/95 backdrop-blur-sm" role="dialog" aria-modal="true">
      {/* Barra superior: contador + descargar + cerrar. */}
      <div className="relative z-10 flex items-center justify-between px-5 py-4 md:px-8">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
          {cur + 1} / {photos.length}
        </span>
        <div className="flex items-center gap-3">
          <a
            href={photo.src}
            download={`cro-${photo.id}.jpg`}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-fg transition-opacity hover:opacity-85"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v12m0 0l-4-4m4 4l4-4M4 21h16" />
            </svg>
            {t("photos.download")}
          </a>
          <button
            type="button"
            onClick={onClose}
            aria-label={t("photos.close")}
            className="flex h-10 w-10 items-center justify-center rounded-full text-fg/80 transition-colors hover:bg-line hover:text-fg"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
      </div>

      {/* Área de la foto grande. Clic en el vacío cierra. */}
      <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4">
        <button type="button" aria-label={t("photos.close")} onClick={onClose} className="absolute inset-0 cursor-default" />

        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Anterior"
          className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-bg/60 text-fg/80 transition-colors hover:bg-bg hover:text-fg md:left-6"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 6l-6 6 6 6" />
          </svg>
        </button>

        <div className="relative z-[5] flex max-h-full max-w-5xl items-center justify-center">
          <Image
            key={photo.id}
            src={photo.src}
            alt={photo.alt}
            width={photo.w}
            height={photo.h}
            sizes="90vw"
            priority
            className="max-h-[74vh] w-auto rounded-md object-contain shadow-2xl shadow-black/60"
          />
        </div>

        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Siguiente"
          className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-bg/60 text-fg/80 transition-colors hover:bg-bg hover:text-fg md:right-6"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 6l6 6-6 6" />
          </svg>
        </button>
      </div>

      {/* Tira de miniaturas. */}
      <div
        ref={stripRef}
        className="relative z-10 flex items-center gap-2 overflow-x-auto px-4 py-4 md:px-8"
      >
        {photos.map((p, i) => (
          <button
            key={p.id}
            type="button"
            data-i={i}
            onClick={() => setCur(i)}
            aria-label={`Foto ${i + 1}`}
            aria-current={i === cur}
            className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-sm transition-all md:h-16 md:w-16 ${
              i === cur ? "opacity-100 ring-2 ring-accent" : "opacity-45 hover:opacity-80"
            }`}
          >
            <Image src={p.src} alt="" fill sizes="64px" className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
