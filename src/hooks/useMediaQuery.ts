"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Suscripción genérica a una media query.
 *
 * Mismo patrón que `usePrefersReducedMotion`: `useSyncExternalStore` en vez de
 * `useState` + `useEffect`, que es lo que el React Compiler rechaza
 * (`set-state-in-effect`).
 *
 * En el servidor devuelve `false` — el cliente corrige en el primer render. Por
 * eso sirve para elegir valores de animación, pero NO para decidir qué HTML se
 * renderiza (eso daría mismatch de hidratación).
 */
export function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    [query],
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}
