"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll suave (Lenis) — el "leve delay" para que el scroll y las animaciones
 * scrubeadas se sientan más suaves al bajar.
 *
 * Integración estándar con ScrollTrigger: Lenis mueve el scroll real de la
 * ventana, avisa a ScrollTrigger en cada frame, y su `raf` se maneja desde el
 * ticker de GSAP (una sola fuente de tiempo). Los pins y scrubs siguen andando.
 *
 * Sólo en desktop (`pointer: fine`): en mobile el scroll queda nativo — smoothear
 * el touch se siente raro y evita tocar el fix de overflow móvil. Con
 * prefers-reduced-motion no se activa.
 *
 * También engancha los links de ancla (`#shows`, `#musica`, …) para que el salto
 * sea un desplazamiento animado en vez de un corte seco. En mobile eso lo resuelve
 * `scroll-behavior: smooth` desde globals.css.
 */

/** Alto del nav fijo + la barra de aviso: se descuenta para que la sección no
 *  quede tapada al saltar a un ancla. */
const NAV_OFFSET = 108;

export function SmoothScroll() {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });

    lenis.on("scroll", ScrollTrigger.update);
    const onTick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    // Resincronizar Lenis después de cada `ScrollTrigger.refresh()`. NO es
    // opcional: `refresh()` revierte el pin de la sección cinemática (el documento
    // se acorta ~2900px), remide y lo vuelve a aplicar, escribiendo el scroll
    // directo en la ventana. Lenis no se entera de nada de eso y quedan dos daños,
    // los dos permanentes:
    //   1. Su `limit` (que clampea el scroll con `clamp(0, target, limit)`) puede
    //      quedar medido CON EL PIN REVERTIDO → te frena miles de px antes del
    //      final. Su ResizeObserver propio no salva: tiene 250ms de debounce y el
    //      refresh cambia el alto dos veces seguidas, reiniciándolo.
    //   2. Su posición interna (`animatedScroll`) se desincroniza de la real. Su
    //      `onNativeScroll` sólo corrige si `isScrolling` es false o "native" —
    //      si venías scrolleando suave ("smooth"), la ignora.
    // Síntoma: elegís una fecha en "¿Te vimos?" (la grilla suma ~800px de alto,
    // dispara el refresh) y la rueda deja de bajar. `resize()` remide y reajusta
    // `animatedScroll = targetScroll = actualScroll` de una; colgado del evento
    // "refresh" garantiza que la última medición es con el pin ya aplicado.
    const onRefresh = () => lenis.resize();
    ScrollTrigger.addEventListener("refresh", onRefresh);

    // Anclas → desplazamiento animado. Delegado en document, así vale para el
    // nav, el footer y cualquier link nuevo sin tener que tocarlos.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return;
      const a = (e.target as Element)?.closest?.("a[href^='#']") as HTMLAnchorElement | null;
      const href = a?.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target as HTMLElement, { offset: -NAV_OFFSET, duration: 1.4 });
      history.replaceState(null, "", href);
    };

    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      ScrollTrigger.removeEventListener("refresh", onRefresh);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      gsap.ticker.lagSmoothing(500, 33); // restaura el default de GSAP
    };
  }, [reduced]);

  return null;
}
