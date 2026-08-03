import type { SiteConfig } from "@/types";

export const site: SiteConfig = {
  artist: "C.R.O",
  tagline: "Malos cantores",
  // Portada: figura recortada de C.R.O. sobre fondo TRANSPARENTE (PNG, 639×850,
  // recorte ajustado). Se ancla a la derecha con object-contain y detrás se ve el
  // enjambre de murciélagos WebGL. Si la reemplazás por una con fondo, se rompe el
  // encuadre (mirá HeroPortrait y HeroCanvas).
  heroImage: "/portada/cro-png-sin-fondo.png",
  nav: [
    { key: "home", href: "#home" },
    { key: "novedades", href: "#novedades" },
    { key: "shows", href: "#shows" },
    { key: "musica", href: "#musica" },
    { key: "barderos", href: "#barderos" },
    { key: "prensa", href: "#prensa" },
    { key: "tufoto", href: "#tu-foto" },
    { key: "shop", href: "#shop" },
  ],
  cta: { href: "#registro" },
  // Perfiles oficiales del artista (links reales, verificados).
  socials: [
    { key: "spotify", label: "Spotify", href: "https://open.spotify.com/artist/4puAp107dCehraE47QXVQX" },
    { key: "youtube", label: "YouTube", href: "https://www.youtube.com/@C.R.O" },
    { key: "apple", label: "Apple Music", href: "https://music.apple.com/es/artist/c-r-o/1399146439" },
  ],
  locales: ["ES", "EN"],
  credits: [
    { line: "Maqueta demostrativa — No es un sitio oficial", lineEn: "Demo mockup — Not an official site" },
    { line: "Proyecto realizado por Lautaro Olmos", lineEn: "Project by Lautaro Olmos" },
  ],
};
