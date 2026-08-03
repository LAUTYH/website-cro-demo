"use client";

import { useEffect, useRef } from "react";

/**
 * Cursor custom, al estilo C.R.O: un punto rojo en la posición exacta del puntero
 * y un anillo de acento con glow que lo persigue con un leve delay (rAF lerp).
 * Sobre elementos interactivos el anillo se agranda y se rellena un poco.
 *
 * Sólo en desktop (`pointer: fine`); en touch no se renderiza y el cursor nativo
 * queda intacto. Cuando está activo, oculta el cursor nativo (ver globals.css).
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let shown = false;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      // El punto va exacto, sin interpolar.
      dot.style.transform = `translate(${mx}px, ${my}px)`;
      if (!shown) {
        shown = true;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
      }
    };

    const loop = () => {
      // El anillo persigue al punto con un leve delay.
      rx += (mx - rx) * 0.2;
      ry += (my - ry) * 0.2;
      ring.style.transform = `translate(${rx}px, ${ry}px)`;
      raf = requestAnimationFrame(loop);
    };

    const interactive = "a, button, select, input, textarea, label, [role='button']";
    const onOver = (e: MouseEvent) => {
      if ((e.target as Element)?.closest?.(interactive)) ring.classList.add("cursor-ring--active");
    };
    const onOut = (e: MouseEvent) => {
      if ((e.target as Element)?.closest?.(interactive)) ring.classList.remove("cursor-ring--active");
    };
    const onLeave = () => {
      dot.style.opacity = "0";
      ring.style.opacity = "0";
      shown = false;
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);
    document.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf);
      root.classList.remove("has-custom-cursor");
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
