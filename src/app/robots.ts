import type { MetadataRoute } from "next";

/**
 * Genera /robots.txt bloqueando todo.
 *
 * Esto es una maqueta NO OFICIAL de un artista real: no tiene que aparecer en
 * buscadores. Va junto con `robots: { index: false }` en el metadata de
 * `layout.tsx` — el meta tag frena al robot que ya está leyendo la página, esto
 * le pide que no la visite.
 *
 * Cuando/si el sitio pase a ser oficial, se borra este archivo y se saca el
 * `robots` del metadata.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: "/" },
  };
}
