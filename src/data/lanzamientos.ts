import type { Lanzamiento } from "@/types";

// Lanzamientos recientes de C.R.O (todos los de su página oficial
// cro.tix.to/lanzamientos, en ese orden) + los dos singles más nuevos, que son
// posteriores a esa lista: «Aquafina» (may 2026) y «Galáctico» (abr 2026).
// «La Nueva Ola» no está acá porque tiene su propia sección cinemática.
//
// El arte es horizontal (16:9): la miniatura oficial del video de cada tema,
// descargada a /public/lanzamientos.
//
// Links: los de la lista del tix van al track/álbum exacto en Spotify. Los dos
// nuevos van a una búsqueda de Spotify por título — no se pudo scrapear su ID
// directo (song.link no los tenía indexados todavía).
const sp = (q: string) => `https://open.spotify.com/search/${encodeURIComponent(q)}`;

export const lanzamientos: Lanzamiento[] = [
  { id: "aquafina", title: "Aquafina", cover: "/lanzamientos/lanz-aquafina.jpg", url: sp("Aquafina C.R.O Salastkbron") },
  { id: "galactico", title: "Galáctico", cover: "/lanzamientos/lanz-galactico.jpg", url: sp("Galáctico C.R.O Ovi") },
  { id: "por-vos", title: "Por vos", cover: "/lanzamientos/lanz-01.jpg", url: "https://open.spotify.com/track/16snBQg6RkXdnEDlM6QscE" },
  { id: "cansado-de-perder", title: "Cansado de perder", cover: "/lanzamientos/lanz-02.jpg", url: "https://open.spotify.com/track/6opyuy76CaBnPYTVjXpQrn" },
  { id: "cuantas-veces", title: "Cuántas veces", cover: "/lanzamientos/lanz-03.jpg", url: "https://open.spotify.com/track/3MznYQPob11VT0AECBxcrX" },
  { id: "instante", title: "Instante", cover: "/lanzamientos/lanz-04.jpg", url: "https://open.spotify.com/track/2QrzWg90BSgvJnOUrxEZad" },
  { id: "tony-montana", title: "Tony Montana", cover: "/lanzamientos/lanz-05.jpg", url: "https://open.spotify.com/track/2QlBGi84n6EiW0MOTh62KY" },
  { id: "yo-ya-gane", title: "Yo ya gané", cover: "/lanzamientos/lanz-06.jpg", url: "https://open.spotify.com/track/6X4KpsJHLp3QqN850fS79d" },
  { id: "freestyle", title: "Freestyle", cover: "/lanzamientos/lanz-07.jpg", url: "https://open.spotify.com/album/3T3ASZMwh27Wu7WwDexPiA" },
  { id: "secretos", title: "Secretos", cover: "/lanzamientos/lanz-08.jpg", url: "https://open.spotify.com/track/1VyevYQGNiW1mb47p69Rof" },
  { id: "rock-and-roll", title: "Rock and Roll", cover: "/lanzamientos/lanz-09.jpg", url: "https://open.spotify.com/track/6In9qEDFomThwWbbCGV6aP" },
  { id: "metido-en-los-verdes", title: "Metido en los verdes", cover: "/lanzamientos/lanz-10.jpg", url: "https://open.spotify.com/track/3SzqJtmi1wZCbBIxHzqWeq" },
  { id: "hustlers", title: "Hustlers", cover: "/lanzamientos/lanz-11.jpg", url: "https://open.spotify.com/track/4p8eA3Vau250RQRdiPf83Y" },
  { id: "demenciales", title: "Demenciales", cover: "/lanzamientos/lanz-12.jpg", url: "https://open.spotify.com/track/0UJPAOOmj7KGoQgv1ytKuu" },
  { id: "ocaso", title: "Ocaso", cover: "/lanzamientos/lanz-13.jpg", url: "https://open.spotify.com/track/2KibbfI1tM4ofl4f3ojVBF" },
  { id: "sin-preguntar", title: "Sin Preguntar", cover: "/lanzamientos/lanz-14.jpg", url: "https://open.spotify.com/track/5DN4d9givN2HPRyl03emA0" },
  { id: "diamante-en-bruto", title: "Diamante en Bruto", cover: "/lanzamientos/lanz-15.jpg", url: "https://open.spotify.com/album/15qXNgOYFYITRFMAcKY9Ib" },
  { id: "temor-single", title: "Temor", cover: "/lanzamientos/lanz-16.jpg", url: "https://open.spotify.com/track/1SQQK8zekTm8xhwIcVcTPt" },
  { id: "harakiri", title: "hARAkiRi", cover: "/lanzamientos/lanz-17.jpg", url: "https://open.spotify.com/track/1RXWE7gtbRM7EvEjMWofSr" },
];
