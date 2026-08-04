"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

gsap.registerPlugin(useGSAP);

/** Evento que avisa que la apertura terminó (lo escucha el modal de suscripción). */
export const INTRO_DONE = "cro:intro-done";

/**
 * Apertura del sitio: un simple fade in desde negro.
 *
 * Hubo una intro más elaborada (logo + resplandor + zoom) y se descartó: sólo el
 * fundido. No la reintroduzcas.
 *
 * Al terminar dispara `INTRO_DONE` en window, que es lo que espera la alerta de
 * suscripción para no aparecer encima.
 */
export function HeroIntro() {
  const reduced = usePrefersReducedMotion();
  const scope = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useGSAP(
    () => {
      const finish = () => {
        setDone(true);
        window.dispatchEvent(new Event(INTRO_DONE));
      };

      if (reduced) {
        finish();
        return;
      }

      // Red de seguridad: en una pestaña en segundo plano el navegador congela los
      // frames y la animación no avanza — sin esto el telón negro taparía el sitio.
      const bail = window.setTimeout(finish, 4000);

      // Un instante de negro antes de abrir, y después un fundido largo: es lo que
      // hace que se sienta una apertura y no un parpadeo.
      const tw = gsap.to(".intro-veil", {
        autoAlpha: 0,
        duration: 1.8,
        delay: 0.45,
        ease: "power2.inOut",
        onComplete: () => {
          clearTimeout(bail);
          finish();
        },
      });

      return () => {
        clearTimeout(bail);
        tw.kill();
      };
    },
    { scope, dependencies: [reduced] },
  );

  if (done) return null;

  return (
    <div ref={scope} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[98]">
      <div className="intro-veil absolute inset-0 bg-bg" />
    </div>
  );
}
