"use client";

import { novedad } from "@/data/novedades";
import { Reveal } from "@/components/Reveal";
import { Placeholder } from "@/components/ui/Placeholder";
import { useI18n } from "@/lib/i18n";

/**
 * Sección de novedades a pantalla completa, debajo del hero.
 *
 * Pensada para destacar UNA cosa (el próximo show / último lanzamiento) con un
 * video grande. Como en la maqueta no hay video real, se muestra un póster de
 * relleno con un botón de play; si `novedad.videoUrl` existe, se reproduce.
 *
 * La sombra superior es a propósito: funde el negro del hero hacia el póster y
 * separa las dos secciones sin un corte duro.
 */
export function Novedades() {
  const { t } = useI18n();
  return (
    <section
      id="novedades"
      className="relative flex h-svh min-h-[600px] w-full flex-col justify-end overflow-hidden bg-bg"
    >
      {/* "Video": póster a sangre. Reemplazar por <video> cuando haya asset real. */}
      {novedad.videoUrl ? (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={novedad.videoUrl}
          autoPlay
          muted
          loop
          playsInline
        />
      ) : (
        <>
          <Placeholder seed="novedades-malvinas" ratio="fill" label="Próximo show de C.R.O" />
          {/* Luces de escenario: le da vida al póster para que no lea como negro plano. */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage: `
                radial-gradient(50% 55% at 50% 34%, rgba(229,9,20,0.28) 0%, transparent 60%),
                radial-gradient(60% 50% at 18% 80%, rgba(120,30,60,0.30) 0%, transparent 65%),
                radial-gradient(55% 50% at 85% 75%, rgba(70,50,150,0.22) 0%, transparent 65%)`,
            }}
          />
        </>
      )}

      {/* Sombra pro: funde el negro del hero hacia el póster y separa las secciones. */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-48 bg-gradient-to-b from-bg via-bg/70 to-transparent" />

      {/* Piso oscuro para que el texto de abajo se lea sobre el póster. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-bg via-bg/70 to-transparent" />

      {/* Botón de play en el tercio superior, para no chocar con el título. Es un
          placeholder: el video no existe todavía. */}
      {!novedad.videoUrl && (
        <div className="pointer-events-none absolute inset-x-0 top-[26%] z-10 flex justify-center">
          <span className="relative flex h-16 w-16 items-center justify-center md:h-24 md:w-24">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/40" />
            <span className="relative inline-flex h-full w-full items-center justify-center rounded-full bg-accent shadow-lg shadow-accent/30">
              {/* Triángulo de play, ópticamente centrado (un pelín a la derecha). */}
              <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 fill-fg md:h-9 md:w-9" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </span>
        </div>
      )}

      {/* Info del evento, abajo a la izquierda. */}
      <Reveal className="relative z-10 w-full px-6 pb-14 md:px-14 md:pb-20" y={28}>
        <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-accent">
          {t("nov.eyebrow")}
        </p>
        <h2 className="mt-4 max-w-4xl font-display text-4xl uppercase leading-[0.95] md:text-6xl">
          {novedad.title}
        </h2>
        <p className="mt-5 text-sm font-semibold uppercase tracking-[0.2em] text-fg/80 md:text-base">
          {t("nov.dateLocation")}
        </p>
        <p className="mt-5 max-w-2xl text-balance text-sm leading-relaxed text-muted md:text-base">
          {t("nov.description")}
        </p>
        <a
          href={novedad.cta.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-fg px-8 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-bg transition-opacity hover:opacity-85"
        >
          {t("nov.cta")} ↗
        </a>
      </Reveal>
    </section>
  );
}
