"use client";

import { useState } from "react";
import { shows } from "@/data/shows";
import { useI18n, MONTHS } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";
import type { Show } from "@/types";

const PAST_VISIBLE = 6;

/**
 * "2026-08-14" → "14 AGO 2026" (o "14 AUG 2026" en inglés).
 *
 * Formateo manual a propósito: Intl en es-AR devuelve "14 de ago de 2026",
 * que rompe la fila en dos líneas. Además evita que el resultado dependa de
 * la zona horaria del servidor y difiera del render en cliente.
 */
function formatDate(iso: string, locale: Locale) {
  const [year, month, day] = iso.split("-");
  return `${day} ${MONTHS[locale][Number(month) - 1]} ${year}`;
}

function StatusButton({ show, t }: { show: Show; t: (k: string) => string }) {
  if (show.status === "past") {
    return (
      <span className="inline-block w-44 text-center text-[11px] font-semibold uppercase tracking-[0.1em] text-muted md:w-32">
        {t("shows.past")}
      </span>
    );
  }
  if (show.status === "sold_out") {
    return (
      <span className="inline-block w-44 rounded-full bg-fg px-6 py-2 text-center text-[11px] font-bold uppercase tracking-[0.1em] text-bg md:w-32">
        {t("shows.soldout")}
      </span>
    );
  }
  return (
    <a
      href={show.url ?? "#"}
      target={show.url ? "_blank" : undefined}
      rel={show.url ? "noopener noreferrer" : undefined}
      className="inline-block w-44 rounded-full bg-accent px-6 py-2 text-center text-[11px] font-bold uppercase tracking-[0.1em] transition-opacity hover:opacity-85 md:w-32"
    >
      {t("shows.tickets")}
    </a>
  );
}

function ShowRow({ show, locale, t }: { show: Show; locale: Locale; t: (k: string) => string }) {
  const past = show.status === "past";
  return (
    // Mobile: todo apilado y centrado. Desde `md` vuelve a la grilla en fila.
    <li
      className={`flex flex-col items-center gap-2 border-b border-line py-6 text-center md:grid md:grid-cols-[180px_1fr_1fr_auto] md:items-center md:gap-6 md:py-5 md:text-left ${
        past ? "text-fg/55" : ""
      }`}
    >
      <span className="font-display text-sm tracking-wide md:text-base">{formatDate(show.date, locale)}</span>
      <span className="text-sm font-semibold uppercase tracking-wide">
        <span aria-hidden="true">{show.countryFlag}</span> {show.city}
      </span>
      <span className="text-xs uppercase tracking-wide text-muted md:text-sm">{show.venue}</span>
      <StatusButton show={show} t={t} />
    </li>
  );
}

export function Shows() {
  const [expanded, setExpanded] = useState(false);
  const { locale, t } = useI18n();

  const upcoming = shows.filter((s) => s.status !== "past");
  const past = shows.filter((s) => s.status === "past");
  const visiblePast = expanded ? past : past.slice(0, PAST_VISIBLE);

  return (
    <section id="shows" className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
      <h2 className="text-center font-display text-4xl uppercase md:text-6xl">{t("shows.title")}</h2>

      {upcoming.length > 0 && (
        <>
          <p className="mt-8 text-center text-[11px] font-bold uppercase tracking-[0.3em] text-accent md:text-left">
            {t("shows.upcoming")}
          </p>
          <ul className="mt-4">
            {upcoming.map((show) => (
              <ShowRow key={show.id} show={show} locale={locale} t={t} />
            ))}
          </ul>
        </>
      )}

      {past.length > 0 && (
        <>
          <p className="mt-16 text-center text-[11px] font-bold uppercase tracking-[0.3em] text-muted md:text-left">
            {t("shows.tour")}
          </p>
          <ul className="mt-4">
            {visiblePast.map((show) => (
              <ShowRow key={show.id} show={show} locale={locale} t={t} />
            ))}
          </ul>

          {past.length > PAST_VISIBLE && !expanded && (
            <div className="mt-12 text-center">
              <button
                type="button"
                onClick={() => setExpanded(true)}
                className="rounded-full border border-fg px-8 py-3 text-[11px] font-bold uppercase tracking-[0.14em] transition-colors hover:bg-fg hover:text-bg"
              >
                {t("shows.seeAll", { n: past.length })}
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
