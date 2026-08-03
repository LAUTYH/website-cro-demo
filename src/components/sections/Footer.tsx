"use client";

import Image from "next/image";
import { useState } from "react";
import { site } from "@/data/site";
import { useI18n } from "@/lib/i18n";
import { SpotifyMark } from "@/components/icons/spotify";
import { YoutubeMark, AppleMusicMark } from "@/components/icons/social";
import type { SocialKey } from "@/types";

const SOCIAL_ICON: Record<SocialKey, (p: { className?: string }) => React.ReactElement> = {
  spotify: SpotifyMark,
  youtube: YoutubeMark,
  apple: AppleMusicMark,
};

/**
 * Footer amplio: newsletter centrado arriba, plataformas oficiales, navegación y
 * créditos, separados por líneas y con bastante aire (referencia: el footer del
 * sitio de Duki — se tomó el ritmo/espaciado, no el diseño).
 *
 * Maqueta: el form no envía nada, muestra un estado de éxito.
 */
export function Footer() {
  const { t, locale } = useI18n();
  const [sent, setSent] = useState(false);

  return (
    <footer id="registro" className="border-t border-line">
      {/* 1. Newsletter + plataformas */}
      <div className="mx-auto max-w-[1400px] px-5 py-20 text-center md:px-10 md:py-28">
        <p className="mx-auto max-w-xl text-[11px] font-bold uppercase tracking-[0.3em] text-fg/90 md:text-xs">
          {t("footer.newsletter")}
        </p>

        <form
          className="mx-auto mt-8 flex max-w-xl items-center gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          aria-label={t("footer.newsletter")}
        >
          <input
            id="newsletter-email"
            type="email"
            required
            placeholder={t("footer.email")}
            aria-label={t("footer.email")}
            className="min-w-0 flex-1 rounded-full border border-line bg-surface px-6 py-3.5 text-sm text-fg placeholder:text-muted focus:border-accent focus:outline-none"
          />
          <button
            type="submit"
            className="shrink-0 rounded-full bg-accent px-7 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-fg transition-opacity hover:opacity-85"
          >
            {t("footer.subscribe")}
          </button>
        </form>

        {sent && (
          <p role="status" className="mt-4 text-xs uppercase tracking-[0.2em] text-accent">
            {t("nl.doneTitle")} {t("nl.doneMsg")}
          </p>
        )}

        {/* Plataformas oficiales */}
        <ul className="mt-14 flex items-center justify-center gap-8">
          {site.socials.map((s) => {
            const Icon = SOCIAL_ICON[s.key];
            return (
              <li key={s.key}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full text-fg/70 transition-colors hover:bg-surface hover:text-accent"
                >
                  <Icon className="h-6 w-6" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      {/* 2. Navegación */}
      <div className="border-t border-line">
        <nav className="mx-auto max-w-[1400px] px-5 py-8 md:px-10">
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            {site.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-[11px] font-bold uppercase tracking-[0.14em] text-fg/70 transition-colors hover:text-accent"
                >
                  {t(`nav.${item.key}`)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* 3. Logo + créditos */}
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center gap-6 px-5 py-10 text-center md:flex-row md:justify-between md:px-10 md:text-left">
          <Image
            src="/cro-logo.png"
            alt={site.artist}
            width={1065}
            height={583}
            className="h-9 w-auto opacity-80 [filter:brightness(0)_invert(1)]"
          />

          <div className="text-[11px] leading-relaxed text-muted md:text-right">
            {site.credits.map((c) => (
              <p key={c.line}>{locale === "en" && c.lineEn ? c.lineEn : c.line}</p>
            ))}
            <p className="mt-1">© {new Date().getFullYear()} C.R.O</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
