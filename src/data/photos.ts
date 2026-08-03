import type { Photo } from "@/types";

// Las 27 fotos reales de C.R.O (en /public/fotos). `w`/`h` son las dimensiones
// naturales, para que next/image conserve el ratio (mezcla de verticales y
// apaisadas) sin recortar.
export const photos: Photo[] = [
  { id: "foto-01", alt: "C.R.O en vivo", src: "/fotos/foto-01.jpg", w: 1290, h: 1654 },
  { id: "foto-02", alt: "C.R.O en vivo", src: "/fotos/foto-02.jpg", w: 1080, h: 1382 },
  { id: "foto-03", alt: "C.R.O en vivo", src: "/fotos/foto-03.jpg", w: 1440, h: 1852 },
  { id: "foto-04", alt: "C.R.O en vivo", src: "/fotos/foto-04.jpg", w: 1440, h: 1852 },
  { id: "foto-05", alt: "C.R.O en vivo", src: "/fotos/foto-05.jpg", w: 1440, h: 1852 },
  { id: "foto-06", alt: "C.R.O en vivo", src: "/fotos/foto-06.jpg", w: 1440, h: 1920 },
  { id: "foto-07", alt: "C.R.O en vivo", src: "/fotos/foto-07.jpg", w: 1440, h: 1920 },
  { id: "foto-08", alt: "C.R.O en vivo", src: "/fotos/foto-08.jpg", w: 1440, h: 1920 },
  { id: "foto-09", alt: "C.R.O en vivo", src: "/fotos/foto-09.jpg", w: 1440, h: 1920 },
  { id: "foto-10", alt: "C.R.O en vivo", src: "/fotos/foto-10.jpg", w: 1413, h: 1884 },
  { id: "foto-11", alt: "C.R.O en vivo", src: "/fotos/foto-11.jpg", w: 1440, h: 1920 },
  { id: "foto-12", alt: "C.R.O en vivo", src: "/fotos/foto-12.jpg", w: 1440, h: 1920 },
  { id: "foto-13", alt: "C.R.O en vivo", src: "/fotos/foto-13.jpg", w: 1440, h: 1920 },
  { id: "foto-14", alt: "C.R.O en vivo", src: "/fotos/foto-14.jpg", w: 1440, h: 1440 },
  { id: "foto-15", alt: "C.R.O en vivo", src: "/fotos/foto-15.jpg", w: 3334, h: 2621 },
  { id: "foto-16", alt: "C.R.O en vivo", src: "/fotos/foto-16.jpg", w: 2105, h: 1655 },
  { id: "foto-17", alt: "C.R.O en vivo", src: "/fotos/foto-17.jpg", w: 3799, h: 2988 },
  { id: "foto-18", alt: "C.R.O en vivo", src: "/fotos/foto-18.jpg", w: 2783, h: 2188 },
  { id: "foto-19", alt: "C.R.O en vivo", src: "/fotos/foto-19.jpg", w: 2935, h: 2308 },
  { id: "foto-20", alt: "C.R.O en vivo", src: "/fotos/foto-20.jpg", w: 3799, h: 2988 },
  { id: "foto-21", alt: "C.R.O en vivo", src: "/fotos/foto-21.jpg", w: 1080, h: 849 },
  { id: "foto-22", alt: "C.R.O en vivo", src: "/fotos/foto-22.jpg", w: 3334, h: 2621 },
  { id: "foto-23", alt: "C.R.O en vivo", src: "/fotos/foto-23.jpg", w: 2109, h: 1659 },
  { id: "foto-24", alt: "C.R.O en vivo", src: "/fotos/foto-24.jpg", w: 3334, h: 2621 },
  { id: "foto-25", alt: "C.R.O en vivo", src: "/fotos/foto-25.jpg", w: 2422, h: 1904 },
  { id: "foto-26", alt: "C.R.O en vivo", src: "/fotos/foto-26.jpg", w: 3103, h: 2440 },
  { id: "foto-27", alt: "C.R.O en vivo", src: "/fotos/foto-27.jpg", w: 3799, h: 2988 },
];

/** Reparte las fotos en 3 columnas (round-robin) — mezcla verticales y
 *  apaisadas en cada columna para alturas parejas. */
export const photoColumns: Photo[][] = [[], [], []];
photos.forEach((p, i) => photoColumns[i % 3].push(p));
