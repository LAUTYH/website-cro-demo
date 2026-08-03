import type { Show } from "@/types";

// Agenda REAL de C.R.O, extraída de su página oficial de tickets
// (https://cro.tix.to/tickets) — la gira "Otra Vez en Tus Ruinas" + los shows
// que vienen.
//
// ⚠️ Sobre los AÑOS: la página lista día y mes, sin año. Se infiere 2026 para
// todo: hoy es julio de 2026, las dos fechas que faltan (30 OCT y 28 NOV) son
// futuras, y la lista baja de forma continua hasta febrero sin corte de año.
// Coincide con el anuncio del show del Estadio Malvinas Argentinas (30/10/2026).
// Si en algún momento se confirma otro año para la gira, corregir acá.
//
// Orden: primero las próximas (ascendente), después las pasadas (descendente),
// igual que la página oficial. Las filas "Meet & Greet" también salen de ahí.
export const shows: Show[] = [
  // — Próximas —
  { id: "s1", date: "2026-10-30", city: "Buenos Aires", countryFlag: "🇦🇷", venue: "Estadio Malvinas Argentinas", status: "tickets", url: "https://cro.tix.to/tickets" },
  { id: "s2", date: "2026-11-28", city: "CDMX", countryFlag: "🇲🇽", venue: "Coca-Cola Flow Fest", status: "tickets", url: "https://cro.tix.to/tickets" },

  // — Gira "Otra Vez en Tus Ruinas" (pasadas) —
  { id: "s3", date: "2026-06-05", city: "Salta", countryFlag: "🇦🇷", venue: "La Rosa", status: "past" },
  { id: "s4", date: "2026-06-02", city: "Córdoba", countryFlag: "🇦🇷", venue: "Quality Espacio", status: "past" },
  { id: "s5", date: "2026-05-30", city: "Asunción", countryFlag: "🇵🇾", venue: "UMMA Multiespacio", status: "past" },
  { id: "s6", date: "2026-05-29", city: "Chile", countryFlag: "🇨🇱", venue: "Blondie Club", status: "past" },
  { id: "s7", date: "2026-05-24", city: "Lima", countryFlag: "🇵🇪", venue: "Meet & Greet · a confirmar", status: "past" },
  { id: "s8", date: "2026-05-23", city: "Lima", countryFlag: "🇵🇪", venue: "Centro de Convenciones Festiva", status: "past" },
  { id: "s9", date: "2026-05-22", city: "Montevideo", countryFlag: "🇺🇾", venue: "Sala del Museo del Carnaval", status: "past" },
  { id: "s10", date: "2026-05-09", city: "Quito", countryFlag: "🇪🇨", venue: "Centro de Exposiciones", status: "past" },
  { id: "s11", date: "2026-05-08", city: "Bogotá", countryFlag: "🇨🇴", venue: "Centro Eventos Mundo Aventura", status: "past" },
  { id: "s12", date: "2026-04-26", city: "Costa Rica", countryFlag: "🇨🇷", venue: "Mercadito La California", status: "past" },
  { id: "s13", date: "2026-04-24", city: "El Salvador", countryFlag: "🇸🇻", venue: "Museo Marte", status: "past" },
  { id: "s14", date: "2026-04-22", city: "Guatemala", countryFlag: "🇬🇹", venue: "Salón 10, Parque de la Industria", status: "past" },
  { id: "s15", date: "2026-04-20", city: "CDMX", countryFlag: "🇲🇽", venue: "Meet & Greet · Mg Sports Polanco", status: "past" },
  { id: "s16", date: "2026-04-19", city: "CDMX", countryFlag: "🇲🇽", venue: "Pepsi Center WTC", status: "past" },
  { id: "s17", date: "2026-04-18", city: "Puebla", countryFlag: "🇲🇽", venue: "Auditorio Metropolitano", status: "past" },
  { id: "s18", date: "2026-04-17", city: "Puebla", countryFlag: "🇲🇽", venue: "Meet & Greet · Presidente Intercontinental", status: "past" },
  { id: "s19", date: "2026-04-16", city: "Querétaro", countryFlag: "🇲🇽", venue: "Foro Arpa", status: "past" },
  { id: "s20", date: "2026-04-15", city: "Querétaro", countryFlag: "🇲🇽", venue: "Meet & Greet · a confirmar", status: "past" },
  { id: "s21", date: "2026-04-13", city: "Guadalajara", countryFlag: "🇲🇽", venue: "Meet & Greet · Innvictus", status: "past" },
  { id: "s22", date: "2026-04-12", city: "Guadalajara", countryFlag: "🇲🇽", venue: "Teatro Studio Cavaret", status: "past" },
  { id: "s23", date: "2026-04-11", city: "Monterrey", countryFlag: "🇲🇽", venue: "Showcenter Complex", status: "past" },
  { id: "s24", date: "2026-04-10", city: "Monterrey", countryFlag: "🇲🇽", venue: "Meet & Greet · Throne Kicks", status: "past" },
  { id: "s25", date: "2026-04-09", city: "Tijuana", countryFlag: "🇲🇽", venue: "El Foro Palacio Jai Alai", status: "past" },
  { id: "s26", date: "2026-04-08", city: "Tijuana", countryFlag: "🇲🇽", venue: "Meet & Greet · Psycodelia", status: "past" },
  { id: "s27", date: "2026-04-04", city: "La Paz", countryFlag: "🇧🇴", venue: "Alice Park", status: "past" },
  { id: "s28", date: "2026-04-03", city: "Cochabamba", countryFlag: "🇧🇴", venue: "Teatro al Aire Libre", status: "past" },
  { id: "s29", date: "2026-03-14", city: "Tokio", countryFlag: "🇯🇵", venue: "GT Live Tokio", status: "past" },
  { id: "s30", date: "2026-03-09", city: "Barcelona", countryFlag: "🇪🇸", venue: "La Nau", status: "past" },
  { id: "s31", date: "2026-03-07", city: "Barcelona", countryFlag: "🇪🇸", venue: "Meet & Greet · La Nau", status: "past" },
  { id: "s32", date: "2026-03-04", city: "Valencia", countryFlag: "🇪🇸", venue: "Sala Madison", status: "past" },
  { id: "s33", date: "2026-03-04", city: "Valencia", countryFlag: "🇪🇸", venue: "Meet & Greet · Hard Rock Café", status: "past" },
  { id: "s34", date: "2026-03-02", city: "Madrid", countryFlag: "🇪🇸", venue: "Sala But", status: "past" },
  { id: "s35", date: "2026-03-02", city: "Madrid", countryFlag: "🇪🇸", venue: "Meet & Greet · Casa Brava", status: "past" },
  { id: "s36", date: "2026-02-28", city: "New York", countryFlag: "🇺🇸", venue: "Damma Times Square", status: "past" },
  { id: "s37", date: "2026-02-27", city: "Miami", countryFlag: "🇺🇸", venue: "La Otra", status: "past" },
  { id: "s38", date: "2026-02-20", city: "Los Angeles", countryFlag: "🇺🇸", venue: "Giggles Night Club", status: "past" },
];
