import type { Release } from "@/types";

// Discografía REAL de C.R.O (álbumes y EPs), con portadas oficiales descargadas
// a /public/covers. Títulos, años y arte salen de su discografía pública
// (artista de Spotify 4puAp107dCehraE47QXVQX; datos calzados vía la API abierta
// de Deezer, que sirve el mismo arte oficial).
//
// Los links van a una búsqueda de Spotify por título — abren el álbum en la
// plataforma sin necesitar el ID interno de cada release.
const sp = (q: string) => `https://open.spotify.com/search/${encodeURIComponent(q)}`;

/** Último lanzamiento — lo destaca la sección cinemática "Nuevos lanzamientos". */
export const latestRelease: Release = {
  id: "la-nueva-ola",
  title: "La Nueva Ola",
  year: 2026,
  kind: "single",
  cover: "/covers/la-nueva-ola.jpg",
  url: sp("La Nueva Ola C.R.O Salastkbron"),
  feat: "Salastkbrón",
};

export const releases: Release[] = [
  { id: "otra-vez-en-tus-ruinas", title: "Otra Vez en Tus Ruinas", year: 2025, kind: "ep", cover: "/covers/otra-vez-en-tus-ruinas.jpg", url: sp("Otra Vez en Tus Ruinas C.R.O"), featured: true },
  { id: "malos-cantores", title: "Malos Cantores", year: 2024, kind: "album", cover: "/covers/malos-cantores.jpg", url: sp("Malos Cantores C.R.O") },
  { id: "ahora-es-religion", title: "Ahora es Religión", year: 2024, kind: "album", cover: "/covers/ahora-es-religion.jpg", url: sp("Ahora es Religión C.R.O") },
  { id: "capsula", title: "Cápsula", year: 2023, kind: "album", cover: "/covers/capsula.jpg", url: sp("Cápsula C.R.O") },
  { id: "temor", title: "Temor", year: 2023, kind: "album", cover: "/covers/temor.jpg", url: sp("Temor C.R.O") },
  { id: "v-anillos", title: "V Anillos", year: 2022, kind: "album", cover: "/covers/v-anillos.jpg", url: sp("V Anillos C.R.O") },
  { id: "leyendas-de-la-noche", title: "Leyendas de la Noche", year: 2021, kind: "album", cover: "/covers/leyendas-de-la-noche.jpg", url: sp("Leyendas de la Noche C.R.O") },
  { id: "muriendo-lento", title: "Muriendo Lento", year: 2021, kind: "album", cover: "/covers/muriendo-lento.jpg", url: sp("Muriendo Lento C.R.O") },
  { id: "mal-de-la-cabeza", title: "Mal de la Cabeza", year: 2021, kind: "album", cover: "/covers/mal-de-la-cabeza.jpg", url: sp("Mal de la Cabeza C.R.O") },
  { id: "la-fiesta-es-de-nosotros", title: "La Fiesta Es de Nosotros", year: 2020, kind: "album", cover: "/covers/la-fiesta-es-de-nosotros.jpg", url: sp("La Fiesta Es de Nosotros C.R.O") },
  { id: "cuervos", title: "Cuervos", year: 2019, kind: "ep", cover: "/covers/cuervos.jpg", url: sp("Cuervos C.R.O") },
  { id: "542", title: "542", year: 2018, kind: "album", cover: "/covers/542.jpg", url: sp("542 C.R.O") },
  // La era MDB (2018). Los tres comparten el mismo arte oficial (el logo MDB) —
  // así están publicados en las plataformas, no es un error de datos.
  { id: "cro-rock", title: "C.R.O - Rock", year: 2018, kind: "album", cover: "/covers/cro-rock.jpg", url: "https://open.spotify.com/album/6vOPEgatfAYa5TSq2PaCNu" },
  { id: "mdbcrew-vol2", title: "MDBCrew, Vol. 2", year: 2018, kind: "album", cover: "/covers/mdbcrew-vol2.jpg", url: sp("C.R.O MDBCrew Vol 2") },
  { id: "mdbcrew-vol1", title: "MDBCrew, Vol. 1", year: 2018, kind: "album", cover: "/covers/mdbcrew-vol1.jpg", url: sp("C.R.O MDBCrew Vol 1") },
];
