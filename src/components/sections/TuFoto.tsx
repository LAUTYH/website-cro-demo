"use client";

import { useState } from "react";
import { shows } from "@/data/shows";
import { Placeholder } from "@/components/ui/Placeholder";
import { useI18n, MONTHS, type Locale } from "@/lib/i18n";

function formatDate(iso: string, locale: Locale) {
  const [year, month, day] = iso.split("-");
  return `${day} ${MONTHS[locale][Number(month) - 1]} ${year}`;
}

/**
 * "¿Te vimos?" — inspirada en la sección DEMOLEDORES del sitio de YSY A:
 * elegís la fecha del recital al que fuiste y aparecen las fotos del público
 * para encontrarte y descargar la tuya.
 *
 * El nombre es neutral a propósito: el fandom de C.R.O no tiene un nombre
 * establecido verificable (y "barderos" acá se confundiría con el dúo).
 *
 * Maqueta: las fechas son los shows reales pasados (por eso sólo los que no
 * son meet & greet), pero las fotos son Placeholders deterministas — no
 * usamos fotos reales de público.
 */
export function TuFoto() {
  const [selected, setSelected] = useState("");
  const { locale, t } = useI18n();

  // Sólo recitales pasados (los meet & greet no tienen fotos de público).
  const events = shows.filter((s) => s.status === "past" && !s.venue.startsWith("Meet & Greet"));
  const event = events.find((s) => s.id === selected);

  return (
    <section id="tu-foto" className="border-y border-line bg-surface/40 py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-accent">
            {t("tf.eyebrow")}
          </p>
          <h2 className="mt-4 font-display text-4xl uppercase md:text-6xl">{t("tf.title")}</h2>
          <p className="mx-auto mt-5 max-w-md text-sm text-muted">{t("tf.desc")}</p>

          <div className="mx-auto mt-9 w-full max-w-md">
            <label htmlFor="tu-foto-fecha" className="sr-only">
              {t("tf.select")}
            </label>
            {/* w-full + max-w + truncate: sin esto el <select> crece hasta la
                opción más larga y en mobile se pasaba del viewport (franja negra). */}
            <select
              id="tu-foto-fecha"
              value={selected}
              onChange={(e) => setSelected(e.target.value)}
              className="w-full max-w-full cursor-pointer truncate rounded-full border border-line bg-bg px-6 py-3.5 text-center text-xs font-bold uppercase tracking-[0.12em] text-fg focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <option value="">{t("tf.select")}</option>
              {events.map((s) => (
                <option key={s.id} value={s.id}>
                  {formatDate(s.date, locale)} · {s.city} · {s.venue}
                </option>
              ))}
            </select>
          </div>
        </div>

        {event && (
          <div className="mt-14">
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-muted">
              {formatDate(event.date, locale)} · {event.city} · {event.venue}
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {Array.from({ length: 8 }, (_, i) => (
                <figure key={i} className="group relative overflow-hidden rounded-sm">
                  {/* Placeholder determinista: mismo show, mismas "fotos". */}
                  <Placeholder seed={`${event.id}-foto-${i}`} ratio="square" />
                  <figcaption className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-bg/80 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="text-[10px] uppercase tracking-[0.14em] text-fg/80">
                      {t("tf.photo")} {i + 1}
                    </span>
                    <span className="rounded-full bg-accent px-3 py-1 text-[9px] font-bold uppercase tracking-[0.12em]">
                      {t("tf.download")}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <p className="mt-6 text-center text-[10px] uppercase tracking-[0.2em] text-muted">
              {t("tf.demo")}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
