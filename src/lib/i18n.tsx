"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Locale = "es" | "en";

type Messages = Record<string, string>;

/**
 * i18n mínimo para la maqueta: un diccionario ES/EN y un contexto de cliente.
 *
 * El toggle cambia el idioma en vivo (estado en memoria, sin recargar). No se
 * traducen los nombres propios (títulos de discos, venues, la cita de Bardero$)
 * ni los datos reales (fechas ISO, links): sólo el "chrome" y las descripciones.
 */
const es: Messages = {
  // Nav
  "nav.home": "Inicio",
  "nav.novedades": "Novedades",
  "nav.shows": "Shows",
  "nav.musica": "Música",
  "nav.barderos": "Bardero$",
  "nav.prensa": "Prensa",
  "nav.tufoto": "Tu Foto",
  "nav.shop": "Tienda",
  "nav.cta": "Suscribirse",
  // Barra de aviso
  "ann.text": "Visitá la tienda oficial · 20% de descuento con el código",
  "ann.code": "MALVINAS",
  // Hero
  "hero.tagline": "Malos cantores",
  "hero.play": "Reproducir video",
  "hero.pause": "Pausar video",
  "hero.mute": "Silenciar",
  "hero.unmute": "Activar sonido",
  // Novedades (show)
  "nov.eyebrow": "Próximo show",
  "nov.dateLocation": "30 de octubre de 2026 · Buenos Aires, Argentina",
  "nov.description":
    "Después del «Otra Vez en Tus Ruinas World Tour» —más de 30 fechas por el mundo—, C.R.O vuelve a Buenos Aires para su show más ambicioso: producción renovada, invitados y un repaso por toda su carrera.",
  "nov.cta": "Ver entradas",
  // Shows
  "shows.title": "Shows",
  "shows.upcoming": "Próximas fechas",
  "shows.tour": "Gira «Otra Vez en Tus Ruinas»",
  "shows.tickets": "Tickets",
  "shows.soldout": "Agotado",
  "shows.past": "Finalizado",
  "shows.seeAll": "Ver toda la gira ({n} fechas)",
  // Cinemático
  // Partidas en dos para poder cortar la línea SOLO en mobile (ver CinematicRelease).
  "cine.introLine1a": "Lo nuevo",
  "cine.introLine1b": "de C.R.O",
  "cine.introLine2a": "ya está",
  "cine.introLine2b": "disponible.",
  "cine.kicker": "Nuevo lanzamiento",
  "cine.description":
    "Después de «Galáctico» y «Aquafina», C.R.O se junta con {feat} para su nuevo single. Ya disponible en todas las plataformas.",
  "cine.listen": "Escuchar ahora",
  // Música
  "music.latest": "Últimos lanzamientos",
  "music.listen": "Escuchar en Spotify",
  "music.discography": "Discografía",
  "music.kind.album": "Álbum",
  "music.kind.ep": "EP",
  "music.kind.single": "Single",
  // Bardero$
  "bard.releases": "Últimos lanzamientos ↗",
  "bard.cta": "Visitar tienda ↗",
  // Prensa
  "press.title": "Prensa",
  "press.interviews": "Entrevistas",
  "press.media": "En los medios",
  "press.video": "Video",
  "press.seeAll": "Ver todas ({n})",
  // Fotos
  "photos.title": "Fotos",
  "photos.download": "Descargar",
  "photos.close": "Cerrar",
  // Tu Foto
  "tf.eyebrow": "¿Estuviste en el recital?",
  "tf.title": "¿Te vimos?",
  "tf.desc": "Elegí la fecha del show al que fuiste, encontrate en las fotos y descargá la tuya.",
  "tf.select": "Elegí la fecha —",
  "tf.download": "Descargar ↓",
  "tf.photo": "Foto",
  "tf.demo": "Maqueta — acá van las fotos reales del público de cada fecha",
  // Shop
  "shop.eyebrow": "Tienda oficial",
  "shop.desc": "Estilo Cabron — merch oficial de C.R.O · Homer El Mero Mero · Bardero$",
  "shop.cta": "Ir a la tienda ↗",
  // Footer
  "footer.newsletter": "Sumate y enterate de los lanzamientos, shows, promos, contenido exclusivo antes que nadie.",
  "footer.email": "Email",
  "footer.subscribe": "Suscribirme",
  // Modal newsletter
  "nl.kicker": "No te pierdas nada",
  "nl.title": "Suscribite para recibir novedades",
  "nl.b1": "· Avisos de venta de entradas antes que nadie",
  "nl.b2": "· Promos y contenido exclusivo",
  "nl.b3": "· Lanzamientos y anuncios del artista",
  "nl.email": "Tu email",
  "nl.subscribe": "Suscribirme",
  "nl.doneTitle": "¡Listo!",
  "nl.doneMsg": "Te vas a enterar de todo antes que nadie.",
  "nl.close": "Cerrar",
};

const en: Messages = {
  // Nav
  "nav.home": "Home",
  "nav.novedades": "News",
  "nav.shows": "Shows",
  "nav.musica": "Music",
  "nav.barderos": "Bardero$",
  "nav.prensa": "Press",
  "nav.tufoto": "Your Photo",
  "nav.shop": "Shop",
  "nav.cta": "Subscribe",
  // Barra de aviso
  "ann.text": "Visit the official store · 20% off with code",
  "ann.code": "MALVINAS",
  // Hero
  "hero.tagline": "Malos cantores",
  "hero.play": "Play video",
  "hero.pause": "Pause video",
  "hero.mute": "Mute",
  "hero.unmute": "Unmute",
  // Novedades (show)
  "nov.eyebrow": "Next show",
  "nov.dateLocation": "October 30, 2026 · Buenos Aires, Argentina",
  "nov.description":
    "After the «Otra Vez en Tus Ruinas» World Tour —30+ dates around the world— C.R.O returns to Buenos Aires for his most ambitious show yet: a renewed production, guests and a run through his whole career.",
  "nov.cta": "Get tickets",
  // Shows
  "shows.title": "Shows",
  "shows.upcoming": "Upcoming dates",
  "shows.tour": "«Otra Vez en Tus Ruinas» tour",
  "shows.tickets": "Tickets",
  "shows.soldout": "Sold out",
  "shows.past": "Ended",
  "shows.seeAll": "See the full tour ({n} dates)",
  // Cinemático
  "cine.introLine1a": "The new",
  "cine.introLine1b": "C.R.O",
  "cine.introLine2a": "is out",
  "cine.introLine2b": "now.",
  "cine.kicker": "New release",
  "cine.description":
    "After «Galáctico» and «Aquafina», C.R.O teams up with {feat} for his new single. Out now on every platform.",
  "cine.listen": "Listen now",
  // Música
  "music.latest": "Latest releases",
  "music.listen": "Listen on Spotify",
  "music.discography": "Discography",
  "music.kind.album": "Album",
  "music.kind.ep": "EP",
  "music.kind.single": "Single",
  // Bardero$
  "bard.releases": "Latest releases ↗",
  "bard.cta": "Visit shop ↗",
  // Prensa
  "press.title": "Press",
  "press.interviews": "Interviews",
  "press.media": "In the media",
  "press.video": "Video",
  "press.seeAll": "See all ({n})",
  // Fotos
  "photos.title": "Photos",
  "photos.download": "Download",
  "photos.close": "Close",
  // Tu Foto
  "tf.eyebrow": "Were you at the show?",
  "tf.title": "Did we see you?",
  "tf.desc": "Pick the date of the show you went to, find yourself in the photos and download yours.",
  "tf.select": "Pick the date —",
  "tf.download": "Download ↓",
  "tf.photo": "Photo",
  "tf.demo": "Mockup — real crowd photos for each date go here",
  // Shop
  "shop.eyebrow": "Official shop",
  "shop.desc": "Estilo Cabron — official merch for C.R.O · Homer El Mero Mero · Bardero$",
  "shop.cta": "Go to the shop ↗",
  // Footer
  "footer.newsletter": "Join us and find out about releases, shows, promotions, and exclusive content before anyone else.",
  "footer.email": "Email",
  "footer.subscribe": "Subscribe",
  // Modal newsletter
  "nl.kicker": "Don't miss a thing",
  "nl.title": "Subscribe for news",
  "nl.b1": "· Ticket-sale alerts before anyone else",
  "nl.b2": "· Deals and exclusive content",
  "nl.b3": "· Releases and artist announcements",
  "nl.email": "Your email",
  "nl.subscribe": "Subscribe",
  "nl.doneTitle": "Done!",
  "nl.doneMsg": "You'll hear about everything first.",
  "nl.close": "Close",
};

const dict: Record<Locale, Messages> = { es, en };

/** Abreviaturas de meses por idioma, para formatear fechas de shows. */
export const MONTHS: Record<Locale, string[]> = {
  es: ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"],
  en: ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"],
};

interface I18nCtx {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
}

const I18nContext = createContext<I18nCtx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("es");

  // Sólo refleja el idioma en <html lang>; no setea estado de React en el efecto.
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const t = (key: string, vars?: Record<string, string | number>) => {
    let s = dict[locale][key] ?? dict.es[key] ?? key;
    if (vars) {
      for (const k in vars) s = s.replace(`{${k}}`, String(vars[k]));
    }
    return s;
  };

  return <I18nContext.Provider value={{ locale, setLocale, t }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n debe usarse dentro de <I18nProvider>");
  return ctx;
}
