"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Retardo entre hijos directos. */
  stagger?: number;
  /** Desplazamiento vertical inicial, en px. */
  y?: number;
}

/**
 * Revela sus hijos directos al entrar en viewport.
 *
 * Usa gsap.from() a propósito: el contenido está visible en el HTML y GSAP lo
 * oculta al montar. Si el JS falla o no carga, la página se lee igual.
 * Con prefers-reduced-motion no se anima nada.
 */
export function Reveal({ children, className, stagger = 0.08, y = 32 }: RevealProps) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const targets = scope.current?.children;
        if (!targets?.length) return;

        gsap.from(targets, {
          opacity: 0,
          y,
          duration: 0.7,
          ease: "power3.out",
          stagger,
          scrollTrigger: {
            trigger: scope.current,
            start: "top 85%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope },
  );

  return (
    <div ref={scope} className={className}>
      {children}
    </div>
  );
}
