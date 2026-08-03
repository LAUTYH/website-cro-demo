"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { useI18n, type Locale } from "@/lib/i18n";
import { useNewsletter } from "@/components/NewsletterModal";

const LOCALES: { code: Locale; label: string }[] = [
  { code: "es", label: "ES" },
  { code: "en", label: "EN" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { locale, setLocale, t } = useI18n();
  const { open: openNewsletter } = useNewsletter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // El hero ahora es oscuro (figura recortada sobre negro): el texto va claro
  // siempre. Arriba de todo el nav flota transparente; apenas se scrollea aparece
  // el fondo sólido.
  const solid = scrolled || open;

  return (
    // top-9 = debajo de la AnnouncementBar (h-9), que va fija arriba de todo.
    <header
      className={`fixed inset-x-0 top-9 z-50 text-fg transition-colors duration-300 ${
        solid ? "bg-bg/95 backdrop-blur-sm" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-[1600px] items-center justify-between px-5 py-4 md:px-10">
        <a href="#home" className="shrink-0" aria-label={`${site.artist} — inicio`}>
          {/* Logo icónico de C.R.O (murciélagos + aureola). El PNG es negro sobre
              transparente; el filtro lo fuerza a blanco y no depende del tema. */}
          <Image
            src="/cro-logo.png"
            alt={site.artist}
            width={1065}
            height={583}
            priority
            className="h-8 w-auto [filter:brightness(0)_invert(1)] md:h-10"
          />
        </a>

        {/* Desktop */}
        <ul className="hidden items-center gap-7 lg:flex">
          {site.nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs font-semibold uppercase tracking-[0.14em] text-fg/80 transition-colors hover:text-accent"
              >
                {t(`nav.${item.key}`)}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-5 lg:flex">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-widest">
            {LOCALES.map((l, i) => (
              <span key={l.code} className="flex items-center gap-2">
                {i > 0 && <span className="opacity-40">|</span>}
                <button
                  type="button"
                  onClick={() => setLocale(l.code)}
                  aria-pressed={locale === l.code}
                  className={locale === l.code ? "opacity-100" : "opacity-50 hover:opacity-100"}
                >
                  {l.label}
                </button>
              </span>
            ))}
          </div>
          {/* Abre la alerta de suscripción (antes sólo bajaba al footer). */}
          <button
            type="button"
            onClick={openNewsletter}
            className="rounded-full bg-accent px-6 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-fg transition-opacity hover:opacity-85"
          >
            {t("nav.cta")}
          </button>
        </div>

        {/* Mobile */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Menú"
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
        >
          <span
            className={`h-0.5 w-6 bg-current transition-transform ${open ? "translate-y-2 rotate-45" : ""}`}
          />
          <span className={`h-0.5 w-6 bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
          <span
            className={`h-0.5 w-6 bg-current transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </nav>

      {open && (
        <div className="border-t border-line px-5 pb-8 pt-4 lg:hidden">
          <ul className="flex flex-col gap-5">
            {site.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="font-display text-2xl uppercase"
                >
                  {t(`nav.${item.key}`)}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-7 flex items-center gap-4">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openNewsletter();
              }}
              className="inline-block rounded-full bg-accent px-7 py-3 text-xs font-bold uppercase tracking-[0.12em]"
            >
              {t("nav.cta")}
            </button>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-widest">
              {LOCALES.map((l, i) => (
                <span key={l.code} className="flex items-center gap-2">
                  {i > 0 && <span className="opacity-40">|</span>}
                  <button
                    type="button"
                    onClick={() => setLocale(l.code)}
                    aria-pressed={locale === l.code}
                    className={locale === l.code ? "opacity-100" : "opacity-50"}
                  >
                    {l.label}
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
