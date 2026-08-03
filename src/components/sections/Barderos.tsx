"use client";

import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { useI18n } from "@/lib/i18n";

/**
 * Bardero$ — el dúo de C.R.O y Homer El Mero Mero.
 *
 * Sin biografía ni "conocé al artista": el que entra ya sabe quiénes son. Sólo
 * la frase, dos tapas icónicas (arte oficial: «PURE DRUG» 2016 y «Me Sueltan
 * los Ángeles» 2020, en /public/covers) y los links para escuchar.
 */

const covers = [
  { src: "/covers/barderos-pure-drug.jpg", alt: "Bardero$ — PURE DRUG (2016)" },
  { src: "/covers/barderos-me-sueltan.jpg", alt: "Bardero$ — Me Sueltan los Ángeles (2020)" },
];

export function Barderos() {
  const { t } = useI18n();
  return (
    <section id="barderos" className="border-y border-line bg-surface/40 py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Textos centrados en mobile; desde lg (cuando pasa a 2 columnas)
              vuelven a la izquierda. Las tapas no se tocan. */}
          <div className="text-center lg:text-left">
            <p className="text-xs uppercase tracking-[0.3em] text-accent">C.R.O × Homer El Mero Mero</p>
            <h2 className="mt-4 font-display text-5xl uppercase leading-none md:text-7xl">
              Bardero$
            </h2>
            <p className="mt-7 font-display text-2xl uppercase leading-tight text-fg/90 md:text-3xl">
              «Esto no es música»
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4 lg:justify-start">
              <a
                href="https://barderos.bio.to/lanzamientos"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full bg-accent px-8 py-3 text-[11px] font-bold uppercase tracking-[0.14em] text-fg transition-opacity hover:opacity-85"
              >
                {t("bard.releases")}
              </a>
              <a
                href="https://estilocabron.store/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full border border-fg px-8 py-3 text-[11px] font-bold uppercase tracking-[0.14em] transition-colors hover:bg-fg hover:text-bg"
              >
                {t("bard.cta")}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {covers.map((c, i) => (
              <a
                key={c.src}
                href="https://open.spotify.com/search/Bardero%24"
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative block aspect-square overflow-hidden rounded-sm bg-surface ${i === 1 ? "mt-10" : ""}`}
              >
                <Image
                  src={c.src}
                  alt={c.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
