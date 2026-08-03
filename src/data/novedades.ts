import type { Novedad } from "@/types";

/**
 * La INFO del evento es real y verificable: el anuncio del show de C.R.O en el
 * Estadio Malvinas Argentinas (30/10/2026), tras su "Otra Vez en Tus Ruinas
 * World Tour". Fuente en `source`.
 *
 * El VIDEO ahora existe (`videoUrl`): el componente reproduce el mp4 a sangre,
 * en loop y muteado, y esconde el botón de play. Si se borra `videoUrl`, vuelve
 * al póster de relleno con botón de play.
 */
export const novedad: Novedad = {
  eyebrow: "Próximo show",
  title: "Estadio Malvinas Argentinas",
  date: "30 de octubre de 2026",
  location: "Buenos Aires, Argentina",
  description:
    "Después del «Otra Vez en Tus Ruinas World Tour» —más de 30 fechas por el mundo—, C.R.O vuelve a Buenos Aires para su show más ambicioso: producción renovada, invitados y un repaso por toda su carrera.",
  // Recorte del original: los últimos ~4s eran un flyer vertical que en mobile
  // quedaba cortado a los costados. Se cortó con `-c copy` (sin recodificar), así
  // que la calidad es idéntica a la fuente.
  videoUrl: "/portada/novedades-loop.mp4",
  cta: { label: "Ver entradas", href: "https://www.allaccess.com.ar/event/cro" },
  source:
    "https://www.ciudad.com.ar/espectaculos/2026/06/24/cro-anuncia-un-show-en-el-estadio-malvinas-argentinas-cuando-es-y-como-comprar-entradas/",
};
