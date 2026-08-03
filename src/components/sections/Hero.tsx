"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { site } from "@/data/site";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useI18n } from "@/lib/i18n";
import { HeroCanvas } from "@/components/sections/HeroCanvas";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Hero: video del show a sangre + enjambre de murciélagos encima + tipografía.
 *
 * El video (`/public/hero/hero-loop.mp4`) es un recorte de 18s del aftermovie del
 * Movistar Arena, comprimido a ~2.4MB (el original de 25MB queda en la carpeta
 * pero NO se sirve: bloqueaba la carga). Va muted+loop+playsInline para que el
 * autoplay funcione en iOS, con `poster` para que nunca se vea un hueco negro.
 *
 * Reemplazó a la figura recortada (`HeroPortrait`, ya sin usar): un plano fijo se
 * sentía chato, el video le da el movimiento que pedía la home.
 */
export function Hero() {
  const scope = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const { t } = useI18n();

  // Controles del video: el usuario decide si suena y si corre.
  // Arranca SIEMPRE muteado — los navegadores bloquean el autoplay con sonido,
  // así que el audio sólo puede activarse con un gesto del usuario.
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);

  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    // Si estaba pausado y activás el sonido, que además arranque.
    if (!v.muted && v.paused) void v.play();
    setMuted(v.muted);
    setPlaying(!v.paused);
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  useGSAP(
    () => {
      if (reduced) return;

      // 1. Entrada: el video entra con un zoom largo y suave y la tipografía
      //    aparece detrás. (Los murciélagos convergen aparte, en ParticleField.)
      gsap
        .timeline({ delay: 0.1 })
        .from(".hero-media", { scale: 1.12, duration: 2.6, ease: "power3.out" })
        .from(".hero-type", { yPercent: 12, opacity: 0, duration: 1.2, ease: "power3.out" }, 0.4);

      // 2. Al scrollear: el video sigue el zoom y se funde al negro del resto del
      //    sitio, mientras la tipografía sube y se va.
      //
      //    `scrub: true` (directo). Con scrub numérico ScrollTrigger interpone un
      //    tween de inercia que acá se creaba pero nunca avanzaba.
      const out = gsap.timeline({
        scrollTrigger: {
          trigger: scope.current,
          start: "top top",
          // Rango corto (~40% del viewport) para que el zoom arranque enseguida.
          end: "+=40%",
          scrub: true,
        },
      });

      out
        // `power2.out` adelanta el zoom: a poco de scrollear ya se agrandó bastante,
        // en vez de repartirse parejo y sentirse lento al principio.
        .fromTo(".hero-media", { scale: 1, yPercent: 0 }, { scale: 1.26, yPercent: 8, opacity: 0.1, ease: "power2.out" }, 0)
        .fromTo(".hero-type", { yPercent: 0, opacity: 1 }, { yPercent: 16, opacity: 0, ease: "power1.in" }, 0);

      // Las fuentes cargan async y mueven el layout: sin este refresh el
      // ScrollTrigger conserva las medidas de antes de que entre la tipografía.
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
    },
    // revertOnUpdate: al cambiar la preferencia se limpia y se reconstruye.
    { scope, dependencies: [reduced], revertOnUpdate: true },
  );

  return (
    <section ref={scope} id="home" className="relative h-svh min-h-[600px] overflow-hidden bg-bg">
      {/* Video a sangre. Con reduced-motion se muestra sólo el póster. */}
      <div className="hero-media absolute inset-0 origin-center">
        {reduced ? (
          <Image
            src="/hero/hero-poster.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        ) : (
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            src="/hero/hero-loop.mp4"
            poster="/hero/hero-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
        )}
      </div>

      {/* Oscurecido + viñeta: el video es un show con luces fuertes y la
          tipografía tiene que leerse igual. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-bg/45" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(75% 75% at 50% 45%, transparent 25%, rgba(0,0,0,0.72) 100%)",
        }}
      />

      {/* Murciélagos por encima del video (fondo transparente). */}
      <div className="pointer-events-none absolute inset-0 z-[1] opacity-70">
        <HeroCanvas overlay />
      </div>

      {/* Scrim arriba (nav) y abajo (fundido hacia la sección siguiente). */}
      {/* Un poco más alto que el nav + la barra de aviso, para que ambos se lean. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-44 bg-gradient-to-b from-bg/85 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-40 bg-gradient-to-t from-bg to-transparent"
      />

      {/* Controles del video, discretos abajo a la derecha. No se renderizan con
          reduced-motion (ahí sólo hay póster, no hay video que controlar). */}
      {!reduced && (
        <div className="absolute bottom-6 right-5 z-20 flex items-center gap-2 md:bottom-8 md:right-8">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? t("hero.pause") : t("hero.play")}
            title={playing ? t("hero.pause") : t("hero.play")}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-fg/25 bg-bg/40 text-fg/85 backdrop-blur-sm transition-colors hover:border-accent hover:text-accent"
          >
            {playing ? (
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                <path d="M8 5h3v14H8zM13 5h3v14h-3z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>

          <button
            type="button"
            onClick={toggleSound}
            aria-label={muted ? t("hero.unmute") : t("hero.mute")}
            title={muted ? t("hero.unmute") : t("hero.mute")}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-fg/25 bg-bg/40 text-fg/85 backdrop-blur-sm transition-colors hover:border-accent hover:text-accent"
          >
            {muted ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5 6 9H3v6h3l5 4V5Z" />
                <path strokeLinecap="round" d="m17 9 4 6M21 9l-4 6" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5 6 9H3v6h3l5 4V5Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a8 8 0 0 1 0 12" />
              </svg>
            )}
          </button>
        </div>
      )}

      {/* Tipografía. */}
      <div className="hero-type absolute inset-x-0 bottom-[14%] z-10 px-6 text-fg md:bottom-auto md:left-[8%] md:right-auto md:top-1/2 md:w-[60%] md:-translate-y-1/2 md:px-0">
        <h1 className="font-display text-[21vw] leading-[0.82] tracking-tighter drop-shadow-[0_8px_30px_rgba(0,0,0,0.8)] md:text-[13vw] lg:text-[11rem]">
          {site.artist}
        </h1>
        <p className="mt-3 max-w-sm text-[10px] uppercase tracking-[0.3em] text-fg/70 md:text-xs">
          {t("hero.tagline")}
        </p>
      </div>
    </section>
  );
}
