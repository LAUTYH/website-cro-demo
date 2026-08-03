"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { Release } from "@/types";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useI18n } from "@/lib/i18n";
import { SpotifyMark } from "@/components/icons/spotify";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Presentación cinemática del último lanzamiento (adaptada del "cinematic
 * landing hero" de 21st.dev), pinneada al scroll.
 *
 * Coreografía:
 *  1. Texto gigante de intro (blur + clip-path reveal).
 *  2. Al scrollear, el texto se desenfoca y el escenario aparece en fundido —
 *     NO como un bloque/tarjeta que sube (sobre la página negra ese rectángulo
 *     se veía feo): es una capa a sangre completa con un degradado de sombra
 *     arriba, más un sheen que sigue al mouse.
 *  3. La tapa del disco vuela en 3D a su lugar (con tilt que sigue al mouse) y
 *     los textos entran por los costados.
 *  4. Todo se hunde, el escenario se funde a negro y el pin libera directo en
 *     Música. Sin CTA final propio: el botón de escuchar ya está en el panel
 *     izquierdo y repetirlo era redundante.
 */

const STYLES = `
  .film-grain {
      position: absolute; inset: 0; width: 100%; height: 100%;
      pointer-events: none; z-index: 50; opacity: 0.05; mix-blend-mode: overlay;
      background: url('data:image/svg+xml;utf8,<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><filter id="noiseFilter"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(%23noiseFilter)"/></svg>');
  }

  .cine-grid-bg {
      background-size: 60px 60px;
      background-image:
          linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px);
      mask-image: radial-gradient(ellipse at center, black 0%, transparent 70%);
      -webkit-mask-image: radial-gradient(ellipse at center, black 0%, transparent 70%);
  }

  /* Texto de intro: brillo suave sobre el negro. */
  .cine-glow {
      color: var(--color-fg);
      text-shadow: 0 10px 30px rgba(255,255,255,0.16), 0 2px 4px rgba(255,255,255,0.08);
  }

  /* Degradado metálico recortado en el texto. */
  .cine-silver {
      background: linear-gradient(180deg, #ffffff 0%, #a1a1aa 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      transform: translateZ(0);
      filter: drop-shadow(0px 12px 24px rgba(0,0,0,0.8)) drop-shadow(0px 4px 8px rgba(0,0,0,0.6));
  }

  /* El escenario: capa a sangre con tinte de acento y sombra degradada arriba,
     en lugar del bloque/tarjeta del componente original.
     Rojo → negro (nada de marrón/gris: el #1c0c06 de antes era resto de la era
     naranja y desentonaba con el resto de la página). */
  .cine-stage-skin {
      background:
          linear-gradient(180deg, rgba(0,0,0,0.85) 0%, transparent 22%),
          radial-gradient(90% 80% at 30% 70%, rgba(229,9,20,0.16) 0%, transparent 60%),
          linear-gradient(145deg, #1a0407 0%, #000000 62%);
  }

  /* Marco físico de la tapa del disco. */
  .sleeve-bezel {
      background-color: #111;
      box-shadow:
          inset 0 0 0 2px #52525b,
          inset 0 0 0 7px #000,
          0 40px 80px -15px rgba(0,0,0,0.9),
          0 15px 25px -5px rgba(0,0,0,0.7);
      transform-style: preserve-3d;
  }

  .screen-glare {
      background: linear-gradient(110deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0) 45%);
  }
`;

interface CinematicReleaseProps {
  release: Release;
}

export function CinematicRelease({ release }: CinematicReleaseProps) {
  const scope = useRef<HTMLElement>(null);
  const sleeveRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);
  const reduced = usePrefersReducedMotion();
  const { t } = useI18n();

  // Interacción de mouse (rAF-throttled): la tapa del disco se inclina en 3D.
  //
  // Antes había además un "sheen" (un reflejo blanco que seguía al cursor):
  // se sacó por pedido — leía como una luz blanca pegada al puntero. No lo
  // reintroduzcas.
  useEffect(() => {
    if (reduced) return;

    const onMove = (e: MouseEvent) => {
      const el = scope.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;

      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const sleeve = sleeveRef.current;
        if (!sleeve) return;

        const xv = (e.clientX / window.innerWidth - 0.5) * 2;
        const yv = (e.clientY / window.innerHeight - 0.5) * 2;
        gsap.to(sleeve, { rotationY: xv * 10, rotationX: -yv * 10, duration: 1.2, ease: "power3.out" });
      });
    };

    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, [reduced]);

  // La sección va pinneada: si algo de ABAJO cambia de alto (p. ej. "Ver toda la
  // gira" en Shows expande 36 filas), las medidas del pin quedan viejas y la
  // tarjeta aparece corrida/pisada. ScrollTrigger refresca solo en resize de
  // ventana, no ante cambios de contenido — así que lo forzamos con un
  // ResizeObserver sobre el body (con debounce por rAF).
  useEffect(() => {
    if (reduced) return;

    let timer = 0;
    let lastHeight = document.documentElement.scrollHeight;

    const ro = new ResizeObserver(() => {
      // Sólo interesa que cambie el ALTO del documento (que es lo que descoloca
      // al pin). Ignorar el resto evita refrescos por ruido de layout.
      const h = document.documentElement.scrollHeight;
      if (h === lastHeight) return;
      lastHeight = h;

      clearTimeout(timer);
      timer = window.setTimeout(() => {
        // `refresh()` reescribe el alto del `.pin-spacer` → eso vuelve a
        // disparar este mismo observer → refresh → … Un bucle de refrescos
        // deja el scroll pastoso ("no avanza si no lo forzás"). Desconectar
        // durante el refresh corta esa retroalimentación.
        ro.disconnect();
        ScrollTrigger.refresh();
        lastHeight = document.documentElement.scrollHeight;
        ro.observe(document.body);
      }, 250);
    });

    ro.observe(document.body);
    return () => {
      ro.disconnect();
      clearTimeout(timer);
    };
  }, [reduced]);

  useGSAP(
    () => {
      if (reduced) return;

      // Estados iniciales en runtime (no en CSS): sin JS todo queda visible.
      // El texto de intro NO se anima al aparecer (por pedido): arranca visible y
      // sólo se agranda con el scroll (ver el zoom suave más abajo).
      gsap.set(".cine-stage", { autoAlpha: 0 });
      gsap.set([".cine-left", ".cine-right", ".cine-sleeve-wrap"], { autoAlpha: 0 });

      // Coreografía pinneada y scrubbed. ~1.8 viewports: repartida sobre más
      // scroll, la tarjeta tardaba demasiado en aparecer y en irse.
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: scope.current,
          start: "top top",
          end: "+=180%",
          pin: true,
          // `scrub: true` directo — el scrub numérico interpone un tween de
          // inercia que en este proyecto se creaba pero nunca avanzaba.
          scrub: true,
          anticipatePin: 1,
          // Al pinnear se recalcula sobre el contenido de abajo.
          invalidateOnRefresh: true,
        },
      });

      tl
        // 1. Zoom suave del texto al bajar: crece de forma pareja (ease "none",
        //    así sigue el scroll 1:1) y recién sobre el final se funde para dejar
        //    lugar al escenario. El blur es leve — antes se comía el texto.
        .to(".cine-intro", { scale: 1.5, ease: "none", duration: 2 }, 0)
        .to(".cine-intro", { filter: "blur(6px)", opacity: 0, ease: "power2.in", duration: 1.1 }, 0.9)
        .to(".cine-grid-bg", { scale: 1.15, opacity: 0.12, ease: "power2.inOut", duration: 2 }, 0)
        // 2. El escenario aparece en fundido (nada de bloques que suben).
        .to(".cine-stage", { autoAlpha: 1, ease: "power2.inOut", duration: 1.8 }, 0.5)
        // 3. La tapa del disco vuela en 3D hacia su lugar.
        .fromTo(
          ".cine-sleeve-wrap",
          { y: 300, z: -500, rotationX: 50, rotationY: -30, autoAlpha: 0, scale: 0.6 },
          { y: 0, z: 0, rotationX: 0, rotationY: 0, autoAlpha: 1, scale: 1, ease: "expo.out", duration: 2.5 },
          "-=0.6",
        )
        // Textos laterales.
        .fromTo(".cine-left", { x: -50, autoAlpha: 0 }, { x: 0, autoAlpha: 1, ease: "power4.out", duration: 1.5 }, "-=1.5")
        .fromTo(".cine-right", { x: 50, autoAlpha: 0, scale: 0.85 }, { x: 0, autoAlpha: 1, scale: 1, ease: "expo.out", duration: 1.5 }, "<")
        // 4. Y queda armado hasta que el pin suelta.
        //
        // ⚠️ Acá NO va un fundido a negro final. Antes la timeline terminaba con
        // el escenario y la tapa en `autoAlpha: 0`, así que el último tramo del
        // pin era una PANTALLA ENTERA NEGRA entre esta sección y Música. Dejando
        // todo visible, el pin suelta y la sección se va hacia arriba con el
        // scroll normal, que es la transición natural.
        .to({}, { duration: 1.5 });

      // Las fuentes cargan async y mueven el layout del pin.
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
    },
    { scope, dependencies: [reduced], revertOnUpdate: true },
  );

  const metaLine = `C.R.O${release.feat ? ` × ${release.feat}` : ""} · ${release.year}`;

  return (
    <section
      ref={scope}
      id="lanzamientos"
      className="relative flex h-svh min-h-[620px] w-full items-center justify-center overflow-hidden bg-bg"
      style={{ perspective: "1500px" }}
    >
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />
      <div className="film-grain" aria-hidden="true" />
      <div className="cine-grid-bg pointer-events-none absolute inset-0 z-0 opacity-50" aria-hidden="true" />

      {/* CAPA DE FONDO: texto de intro. Con reduced-motion no se renderiza
          (quedaría superpuesto al escenario, que es el contenido real). */}
      {!reduced && (
        <div className="cine-intro absolute z-10 flex w-full flex-col items-center justify-center px-4 text-center will-change-transform">
          {/* Los <br> sólo existen en mobile: ahí el texto queda en 4 líneas
              parejas ("Lo nuevo / de C.R.O / ya está / disponible."). Desde `md`
              se ocultan y vuelve a leerse en dos líneas largas. */}
          <h2 className="cine-line-1 cine-glow font-display text-4xl uppercase leading-tight tracking-tight md:leading-none md:text-6xl lg:text-7xl">
            {t("cine.introLine1a")} <br className="md:hidden" />
            {t("cine.introLine1b")}
          </h2>
          <p className="cine-line-2 cine-silver mt-3 pr-[0.12em] font-display text-4xl uppercase leading-tight tracking-tighter md:leading-none md:text-6xl lg:text-7xl">
            {t("cine.introLine2a")} <br className="md:hidden" />
            {t("cine.introLine2b")}
          </p>
        </div>
      )}

      {/* EL ESCENARIO: capa a sangre con sombra degradada arriba y sheen. */}
      <div className="cine-stage cine-stage-skin absolute inset-0 z-20">

        {/* pt-28 en mobile: el header (barra de aviso + nav, fijos) tapaba el
            título "LA NUEVA OLA", que va primero en el orden vertical. Desde `lg`
            el layout es en columnas y no hace falta. */}
        <div className="relative z-10 mx-auto flex h-full w-full max-w-7xl flex-col items-center justify-evenly px-4 pb-8 pt-28 lg:grid lg:grid-cols-3 lg:gap-8 lg:px-12 lg:py-0">
          {/* 1. ARRIBA (mobile) / DERECHA (desktop): el título del single. */}
          <div className="cine-right order-1 z-20 flex w-full justify-center lg:order-3 lg:justify-end">
            {/* pr-[0.12em]: el clip del degradado corta la última letra ("A") si
                la caja queda justa; el padding derecho le da aire. */}
            <h3 className="cine-silver pr-[0.12em] text-center font-display text-4xl uppercase leading-[0.9] tracking-tighter sm:text-5xl md:text-6xl lg:text-right lg:text-7xl">
              {release.title}
            </h3>
          </div>

          {/* 2. CENTRO: la tapa del disco en su marco físico, con tilt 3D. */}
          <div
            // Alto reservado más chico en mobile (la tapa va con scale 0.8): con
            // 340px + el pt-28 del header no entraba todo en pantallas S.
            className="cine-sleeve-wrap relative z-10 order-2 flex h-[260px] w-full items-center justify-center will-change-transform sm:h-[310px] lg:order-2 lg:h-[560px]"
            style={{ perspective: "1000px" }}
          >
            <div className="relative flex h-full w-full scale-[0.8] items-center justify-center md:scale-90 lg:scale-100">
              <div
                ref={sleeveRef}
                className="sleeve-bezel relative h-[300px] w-[300px] rounded-[1.5rem] will-change-transform lg:h-[420px] lg:w-[420px]"
              >
                <div className="absolute inset-[7px] overflow-hidden rounded-[1.1rem] bg-[#050505] shadow-[inset_0_0_15px_rgba(0,0,0,1)]">
                  <Image
                    src={release.cover}
                    alt={`Portada de ${release.title}`}
                    fill
                    sizes="(max-width: 1024px) 300px, 420px"
                    className="object-cover"
                  />
                  <div className="screen-glare pointer-events-none absolute inset-0 z-40" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>

          {/* 3. ABAJO (mobile) / IZQUIERDA (desktop): info + CTA. */}
          <div className="cine-left order-3 z-20 flex w-full flex-col justify-center px-4 text-center lg:order-1 lg:px-0 lg:text-left">
            <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-accent">{t("cine.kicker")}</p>
            <p className="mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-fg/85 md:text-base">{metaLine}</p>
            <p className="mx-auto mt-4 hidden max-w-sm text-sm leading-relaxed text-fg/60 md:block lg:mx-0 lg:text-base">
              {t("cine.description", { feat: release.feat ?? "" })}
            </p>
            <div className="mt-7 flex justify-center lg:justify-start">
              <a
                href={release.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-accent px-7 py-3 text-xs font-bold uppercase tracking-[0.14em] text-fg transition-opacity hover:opacity-85"
              >
                <SpotifyMark className="h-5 w-5" />
                {t("cine.listen")}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
