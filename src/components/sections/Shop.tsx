"use client";

import { useI18n } from "@/lib/i18n";

/**
 * La tienda es la de Bardero$: ESTILO CABRON, merch oficial de C.R.O, Homer El
 * Mero Mero y Bardero$.
 *
 * De fondo va un video de merch/lifestyle (`/public/store-video/store-loop.mp4`,
 * ~1.2MB: recorte comprimido con ffmpeg del original que dejó el usuario, sin
 * audio). Reemplazó al collage de `Placeholder`s, que era relleno de maqueta.
 * Va muted+loop+playsInline (requisito para autoplay en iOS) y con `poster`.
 *
 * El "logo" es el wordmark BARDERO$ en display; si algún día está el asset real
 * del logo, va acá.
 */
export function Shop() {
  const { t } = useI18n();

  return (
    <section id="shop" className="relative overflow-hidden py-28 md:py-40">
      {/* Video de fondo. */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src="/store-video/store-loop.mp4"
        poster="/store-video/store-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />

      {/* Oscurecido + viñeta: el video tiene mucha luz y color, el texto va encima. */}
      <div aria-hidden="true" className="absolute inset-0 bg-bg/70" />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(70% 70% at 50% 50%, transparent 20%, rgba(0,0,0,0.85) 100%)",
        }}
      />
      {/* Fundido con las secciones de arriba y abajo. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-bg to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-bg to-transparent"
      />

      <div className="relative z-10 px-5 text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-accent">
          {t("shop.eyebrow")}
        </p>
        {/* Wordmark BARDERO$ como logo. */}
        <h2 className="mt-4 font-display text-5xl uppercase tracking-tight drop-shadow-[0_8px_30px_rgba(0,0,0,0.9)] md:text-8xl">
          Bardero$
        </h2>
        <p className="mx-auto mt-5 max-w-md text-xs uppercase tracking-[0.2em] text-fg/70">
          {t("shop.desc")}
        </p>
        <div className="mt-10">
          <a
            href="https://estilocabron.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full bg-accent px-10 py-3.5 text-[11px] font-bold uppercase tracking-[0.14em] text-fg transition-opacity hover:opacity-85"
          >
            {t("shop.cta")}
          </a>
        </div>
      </div>
    </section>
  );
}
