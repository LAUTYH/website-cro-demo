"use client";

import Image from "next/image";
import { releases } from "@/data/releases";
import { lanzamientos } from "@/data/lanzamientos";
import { Reveal } from "@/components/Reveal";
import { FeatureCarousel } from "@/components/ui/feature-carousel";
import { SpotifyMark } from "@/components/icons/spotify";
import { useI18n } from "@/lib/i18n";
import type { Release } from "@/types";

function GridCard({ release }: { release: Release }) {
  const { t } = useI18n();
  return (
    <a
      href={release.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block"
      aria-label={`${release.title} — escuchar en Spotify`}
    >
      <div className="relative aspect-square overflow-hidden rounded-md bg-surface">
        <Image
          src={release.cover}
          alt={`Portada de ${release.title}`}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 22vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-bg/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent">
            <SpotifyMark className="h-8 w-8 text-fg" />
          </span>
        </div>
      </div>
      <h3 className="mt-4 font-display text-lg uppercase leading-tight tracking-wide transition-colors group-hover:text-accent">
        {release.title}
      </h3>
      <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-muted">
        {t(`music.kind.${release.kind}`)} · {release.year}
      </p>
    </a>
  );
}

export function Music() {
  const { t } = useI18n();

  return (
    <section id="musica" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        {/* Coverflow de lanzamientos recientes (arte horizontal). */}
        <h2 className="text-center font-display text-4xl uppercase md:text-6xl">
          {t("music.latest")}
        </h2>
        <div className="mt-12">
          <FeatureCarousel items={lanzamientos} />
        </div>

        {/* Discografía completa — mismo título grande. Separación amplia entre los
            dos bloques, para que no se lean como uno solo. */}
        <h2 className="mt-44 text-center font-display text-4xl uppercase md:mt-56 md:text-6xl">
          {t("music.discography")}
        </h2>
        <Reveal className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
          {releases.map((release) => (
            <GridCard key={release.id} release={release} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
