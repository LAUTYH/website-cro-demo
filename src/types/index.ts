export type Dsp = "spotify" | "youtube" | "apple" | "amazon" | "tidal";

export type DspLinks = Partial<Record<Dsp, string>>;

export interface NavItem {
  /** Clave de traducción (nav.<key>); reemplaza al label fijo. */
  key: string;
  href: string;
}

export type SocialKey = "spotify" | "youtube" | "apple";

export interface Social {
  key: SocialKey;
  label: string;
  href: string;
}

export interface SiteConfig {
  artist: string;
  tagline: string;
  /** Retrato del hero. null = se dibuja la silueta de relleno. */
  heroImage: string | null;
  nav: NavItem[];
  cta: { href: string };
  socials: Social[];
  locales: string[];
  /** `line` es el texto en español; `lineEn` es su traducción (opcional: si falta,
   *  se muestra `line` en ambos idiomas). */
  credits: { line: string; lineEn?: string; href?: string }[];
}

export interface Milestone {
  stat: string;
  label: string;
}

export interface BioContent {
  heading: string;
  paragraphs: string[];
  milestones: Milestone[];
}

export type ShowStatus = "tickets" | "sold_out" | "past";

export interface Show {
  id: string;
  date: string; // ISO 8601
  city: string;
  countryFlag: string;
  venue: string;
  status: ShowStatus;
  url?: string;
}

/** Lanzamiento reciente para el coverflow de Música (arte horizontal 16:9). */
export interface Lanzamiento {
  id: string;
  title: string;
  cover: string;
  url: string;
}

export type ReleaseKind = "album" | "ep" | "single";

export interface Release {
  id: string;
  title: string;
  year: number;
  kind: ReleaseKind;
  /** Ruta a la portada en /public (ej. "/covers/mal-de-la-cabeza.jpg"). */
  cover: string;
  /** Link para escuchar (Spotify). */
  url: string;
  /** Artista/s con quien va el tema, si es colaboración. */
  feat?: string;
  featured?: boolean;
}

export interface Photo {
  id: string;
  alt: string;
  /** Ruta a la foto real en /public/fotos. */
  src: string;
  /** Dimensiones naturales (para next/image y conservar el ratio). */
  w: number;
  h: number;
}

export interface Novedad {
  eyebrow: string;
  title: string;
  date: string;
  location: string;
  description: string;
  cta: { label: string; href: string };
  /** El video real no existe en la maqueta: undefined => se muestra el póster con botón de play. */
  videoUrl?: string;
  /** URL de la nota real de donde salió la info del evento. */
  source?: string;
}

export type PressKind = "articulo" | "video";

export interface PressItem {
  id: string;
  outlet: string;
  title: string;
  /** Solo cuando la fecha está confirmada; no inventar. */
  date?: string;
  kind: PressKind;
  url: string;
}
