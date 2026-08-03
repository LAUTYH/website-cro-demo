import Image from "next/image";
import { site } from "@/data/site";

/**
 * Figura recortada de C.R.O. (PNG con fondo transparente), anclada a la derecha.
 *
 * El recorte es ajustado (639×850), así que va con `object-contain` para que se
 * vea entero de pie, no `object-cover` (que le cortaría cabeza o pies). El
 * contenedor que lo posiciona a la derecha vive en `Hero` (`.hero-figure`);
 * acá sólo se llena ese contenedor. Detrás, en el espacio transparente, se ven
 * los murciélagos.
 */
export function HeroPortrait() {
  if (!site.heroImage) return null;

  return (
    <Image
      src={site.heroImage}
      alt=""
      fill
      priority
      sizes="(max-width: 768px) 100vw, 58vw"
      // brightness bajo a propósito: la foto original es muy brillosa y "flota"
      // despegada del fondo negro; opacarla la integra a la página.
      className="object-contain object-bottom brightness-[0.78] contrast-[1.02]"
    />
  );
}
