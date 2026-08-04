"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { site } from "@/data/site";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useI18n } from "@/lib/i18n";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Debajo de esto se sirve el video vertical. Coincide con el breakpoint `md`. */
const MOBILE_QUERY = "(max-width: 767px)";

const VIDEO_MOBILE = "/hero/hero-mobile.mp4";
const VIDEO_DESKTOP = "/hero/hero-loop.mp4";

/**
 * Hero: video del show a sangre, sin nada encima.
 *
 * Tenía un enjambre de murciélagos WebGL por delante del video — se sacó por
 * pedido. `HeroCanvas` / `HeroScene` / `ParticleField` ya no existen (ver
 * CLAUDE.md); no los vuelvas a colgar acá.
 *
 * **Dos videos distintos, uno por formato de pantalla:**
 *  - Desktop: `hero-loop.mp4` — el aftermovie del Movistar Arena entero,
 *    horizontal 1276×720, 90s, 24MB, a calidad original (no lo re-comprimas: la
 *    fuente ya está comprimida y re-encodearla lo agranda).
 *  - Mobile: `hero-mobile.mp4` — vertical 720×1280, 31s, 7.6MB. En una pantalla
 *    alta el horizontal quedaba recortadísimo por `object-cover`.
 *
 * Los dos conservan pista de audio: el hero tiene controles de sonido y sin ella
 * quedarían rotos. Van muted+loop+playsInline+autoPlay — los cuatro hacen falta
 * para que iOS deje arrancar solo — con `poster` (uno por formato) para que nunca
 * se vea un hueco negro.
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
  /** Volumen elegido por el usuario; se recuerda aunque silencie. */
  const [volume, setVolume] = useState(0.7);

  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    if (!v.muted) {
      // Al activar el sonido, recuperar el volumen elegido (nunca 0).
      const vol = volume > 0 ? volume : 0.7;
      v.volume = vol;
      setVolume(vol);
      if (v.paused) void v.play();
    }
    setMuted(v.muted);
    setPlaying(!v.paused);
  };

  const changeVolume = (val: number) => {
    const v = videoRef.current;
    if (!v) return;
    v.volume = val;
    // Mover el slider desde 0 activa el sonido; bajarlo a 0 lo silencia.
    v.muted = val === 0;
    setMuted(v.muted);
    setVolume(val);
    if (!v.muted && v.paused) void v.play();
  };

  // Red de seguridad del `<source media>` de arriba. Cubre dos agujeros reales:
  //  1. Navegadores que ignoran `media` dentro de `<video>` (Firefox) y se quedan
  //     con el primer `<source>` — ahí quedaría el horizontal en un celular.
  //  2. La selección de fuente ocurre UNA sola vez: si la ventana cruza el
  //     breakpoint (rotar el teléfono, achicar el navegador), el `<video>` no la
  //     rehace solo.
  // En el caso normal (Chrome/Safari, que sí respetan `media`) no hace nada.
  //
  // ⚠️ Lee `matchMedia` EN VIVO, no un valor de hook. El hook devuelve
  // `false` en el servidor y todavía vale `false` en el render de hidratación, así
  // que usarlo acá hacía que este efecto pisara con el video de desktop la
  // elección correcta del navegador en un celular — exactamente el bug que venía
  // a evitar. Dentro de un efecto, `matchMedia` ya es el valor real.
  useEffect(() => {
    const v = videoRef.current;
    if (!v || reduced) return;

    const mq = window.matchMedia(MOBILE_QUERY);
    const corregir = () => {
      const quiero = mq.matches ? VIDEO_MOBILE : VIDEO_DESKTOP;
      if (!v.currentSrc || v.currentSrc.endsWith(quiero)) return;
      const estabaAndando = !v.paused;
      v.src = quiero; // el atributo `src` gana sobre los `<source>` hijos
      v.load(); // `muted` y `volume` sobreviven al load: no hay que restaurarlos
      if (estabaAndando) void v.play();
    };

    // Al montar, `currentSrc` puede no estar resuelto todavía.
    if (v.currentSrc) corregir();
    else v.addEventListener("loadedmetadata", corregir, { once: true });
    mq.addEventListener("change", corregir);

    return () => {
      v.removeEventListener("loadedmetadata", corregir);
      mq.removeEventListener("change", corregir);
    };
  }, [reduced]);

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

      // 1. Entrada: el video entra con un zoom largo y suave. El `delay` lo sincroniza
      //    con `HeroIntro`: el velo negro se mantiene 0.45s y recién ahí empieza a
      //    fundirse, así que sin esa espera el zoom transcurriría tapado.
      //    (Los murciélagos convergen aparte, en ParticleField.)
      gsap
        .timeline({ delay: 0.5 })
        .from(".hero-media", { scale: 1.12, duration: 2.6, ease: "power3.out" });

      // 2. Al scrollear: el video sigue el zoom y se funde al negro del resto del
      //    sitio.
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
        .fromTo(".hero-media", { scale: 1, yPercent: 0 }, { scale: 1.26, yPercent: 8, opacity: 0.1, ease: "power2.out" }, 0);

      // Las fuentes cargan async y mueven el layout: sin este refresh el
      // ScrollTrigger conserva las medidas de antes de que entre la tipografía.
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
    },
    // revertOnUpdate: al cambiar la preferencia se limpia y se reconstruye.
    { scope, dependencies: [reduced], revertOnUpdate: true },
  );

  return (
    <section ref={scope} id="home" className="relative h-svh min-h-[600px] overflow-hidden bg-bg">
      {/* Video a sangre. Con reduced-motion se muestra sólo el póster.
          `.hero-poster` pinta el fotograma inicial por CSS (ver globals.css): se ve
          hasta que el video tiene imagen, y ES la imagen cuando hay reduced-motion. */}
      <div className="hero-media hero-poster absolute inset-0 origin-center">
        {!reduced && (
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          >
            {/* Dos `<source>` con `media` en vez de elegir el src por JS: el
                navegador resuelve cuál bajar ANTES de pedir nada. Si se eligiera
                por JS, el HTML del servidor ya traería un src y en mobile se
                empezarían a bajar los 24MB del horizontal antes de poder
                corregirlo.

                El desktop va PRIMERO y es el que lleva `media`. El orden importa
                para los navegadores que ignoran `media` en `<video>` (Firefox):
                esos se quedan con el primero, y es preferible que un mobile suyo
                baje de más a que un desktop muestre el video vertical estirado.
                Igual el efecto de más abajo corrige ese caso. */}
            <source src={VIDEO_DESKTOP} media="(min-width: 768px)" type="video/mp4" />
            <source src={VIDEO_MOBILE} type="video/mp4" />
          </video>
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

          {/* Slider de volumen. `accent-color` lo pinta con el rojo del sitio. */}
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={muted ? 0 : volume}
            onChange={(e) => changeVolume(parseFloat(e.target.value))}
            aria-label={t("hero.volume")}
            title={t("hero.volume")}
            className="h-1 w-16 cursor-pointer rounded-full bg-fg/25 [accent-color:var(--color-accent)] sm:w-24"
          />
        </div>
      )}

      {/* Sin tipografía sobre el video: el nombre lo dice la animación de apertura
          (`HeroIntro`) con el logo. El hero queda limpio, sólo el video + bats.
          Se mantiene un h1 para la estructura del documento, pero oculto. */}
      <h1 className="sr-only">{site.artist}</h1>
    </section>
  );
}
