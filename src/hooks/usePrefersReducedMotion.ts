"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/**
 * Suscripción a prefers-reduced-motion.
 *
 * useSyncExternalStore en vez de useState+useEffect: leer una media query es
 * exactamente "suscribirse a un store externo", y evita el setState en effect
 * que el React Compiler rechaza.
 *
 * Se prefiere esto antes que gsap.matchMedia() dentro de useGSAP: anidar los dos
 * contextos de GSAP hacía que el ScrollTrigger se sincronizara una sola vez al
 * crearse y después nunca más.
 */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false, // en el servidor asumimos movimiento; el cliente corrige.
  );
}
