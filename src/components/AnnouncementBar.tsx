"use client";

import { useI18n } from "@/lib/i18n";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * Barra de aviso arriba del nav: promo de la tienda, con el texto desplazándose
 * en loop (marquee), como en las tiendas online.
 *
 * El marquee es CSS puro: el contenido va duplicado y se anima a -50%, así el
 * salto del loop es invisible. Con `prefers-reduced-motion` no se mueve: queda
 * el texto centrado y quieto.
 *
 * Alto fijo (`h-9` = 36px): el `Nav` se posiciona justo debajo (`top-9`) y
 * `scroll-padding-top` en globals.css contempla ambos.
 */
const REPS = 4;

export function AnnouncementBar() {
  const { t } = useI18n();
  const reduced = usePrefersReducedMotion();

  const item = (
    <span className="mx-6 inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.16em] md:text-[11px]">
      {t("ann.text")} <span className="text-accent">{t("ann.code")}</span>
    </span>
  );

  return (
    <a
      href="https://estilocabron.com/"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${t("ann.text")} ${t("ann.code")}`}
      className="fixed inset-x-0 top-0 z-[60] flex h-9 items-center overflow-hidden border-b border-line bg-surface text-fg transition-colors hover:bg-line"
    >
      {reduced ? (
        <span className="w-full text-center">{item}</span>
      ) : (
        <div className="marquee flex w-max items-center" aria-hidden="true">
          {/* Duplicado: la animación va a -50% y el loop no se nota. */}
          {Array.from({ length: REPS * 2 }, (_, i) => (
            <span key={i}>{item}</span>
          ))}
        </div>
      )}

      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          .marquee { animation: marquee 28s linear infinite; }
          @keyframes marquee {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
        }
      `}</style>
    </a>
  );
}
