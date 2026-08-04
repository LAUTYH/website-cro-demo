"use client";

import { useEffect } from "react";

/**
 * Bloquea el arrastre nativo en toda la página.
 *
 * Por defecto el navegador deja agarrar cualquier `<img>` o `<a>` y arrastrarlo:
 * aparece el "fantasma" semitransparente y se puede soltar en otra pestaña o en el
 * escritorio. En un sitio de artista eso rompe la sensación de producto y regala
 * los assets de un tirón.
 *
 * Se ataca por dos vías porque **ninguna sola alcanza**:
 *  - CSS `-webkit-user-drag: none` (en globals.css) — cubre Chrome/Safari, pero es
 *    propietaria de WebKit: Firefox la ignora por completo.
 *  - Este listener de `dragstart` — es el que cubre Firefox y, de paso, cualquier
 *    elemento futuro sin depender de que alguien se acuerde de ponerle una clase.
 *
 * Va en captura y sobre `document` para que ningún handler intermedio lo esquive.
 * El sitio no usa drag & drop nativo en ninguna parte, así que cancelarlo entero es
 * seguro; los sliders (volumen del hero) y el swipe del carrusel usan pointer
 * events, que no pasan por acá.
 */
export function NoDrag() {
  useEffect(() => {
    const onDragStart = (e: DragEvent) => e.preventDefault();
    document.addEventListener("dragstart", onDragStart, { capture: true });
    return () => document.removeEventListener("dragstart", onDragStart, { capture: true });
  }, []);

  return null;
}
