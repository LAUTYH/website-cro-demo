import type { PressItem } from "@/types";

/**
 * Prensa REAL, extraída de la página oficial (cro.tix.to/prensa) en el MISMO
 * orden que ahí (de lo más nuevo a lo más viejo, notas y entrevistas mezcladas).
 * Todas las URLs son verdaderas — nunca agregar un link sin verificarlo.
 *
 * `kind: "video"` = entrevistas en YouTube; `"articulo"` = prensa escrita/radio.
 */
export const press: PressItem[] = [
  { id: "p01", outlet: "Nuevo Día", title: "Nota — diciembre 2025", kind: "articulo", url: "https://www.eldiarionuevodia.com.ar/locales/c-r-o-cerro-la-tercera-noche-del-festival-de-rio-gallegos-ante-una-multitud-8430/" },
  { id: "p02", outlet: "Hispa", title: "Entrevista con Julio Leiva — julio 2025", kind: "video", url: "https://youtu.be/UNWkCIrcVdE" },
  { id: "p03", outlet: "TMH", title: "Entrevista — junio 2025", kind: "video", url: "https://youtu.be/SS6jRAzpNiE" },
  { id: "p04", outlet: "Página 12", title: "Nota — junio 2025", kind: "articulo", url: "https://www.pagina12.com.ar/834922-c-r-o-en-el-movistar-arena-la-fiesta-rockera-del-hijo-de-la-" },
  { id: "p05", outlet: "Billboard", title: "Nota — junio 2025", kind: "articulo", url: "https://billboard.ar/shows/c-r-o-se-prepara-para-su-consagratorio-show-en-el-movistar-arena/" },
  { id: "p06", outlet: "Infobae", title: "Nota — junio 2025", kind: "articulo", url: "https://www.infobae.com/inhouse/2025/06/06/de-las-plazas-al-movistar-arena-a-una-semana-del-show-mas-importante-de-cro/" },
  { id: "p07", outlet: "LM Neuquén", title: "Entrevista con Cecilia Rayén — mayo 2025", kind: "articulo", url: "https://www.lmneuquen.com/neuquen/cro-el-neuquino-que-mas-suena-el-mundo-regresa-estallar-el-ruca-che-n1191984" },
  { id: "p08", outlet: "Rolling Stone", title: "Entrevista con Ximena Zambrano — abril 2025", kind: "articulo", url: "https://es.rollingstone.com/c-r-o-un-digno-rockstar-contemporaneo/" },
  { id: "p09", outlet: "Qmúsica", title: "Nota — marzo 2025", kind: "articulo", url: "https://www.qmusica.tv/Noticia/cro-arras%C3%B3-en-m%C3%A9xico-mientras-se-prepara-para-su-gran-show-en-buenos-aires/6499" },
  { id: "p10", outlet: "Billboard", title: "Nota — marzo 2025", kind: "articulo", url: "https://billboard.ar/noticias/c-r-o-conquista-mexico-y-se-prepara-para-su-show-en-buenos-aires/" },
  { id: "p11", outlet: "Billboard", title: "Nota — marzo 2025", kind: "articulo", url: "https://billboard.ar/eventos/euforia-por-c-r-o-en-estados-unidos-en-el-inicio-de-su-gira-internacional/" },
  { id: "p12", outlet: "Clarín", title: "Nota — marzo 2025", kind: "articulo", url: "https://www.clarin.com/espectaculos/cro-arrasa-malos-cantores-world-tour-prepara-gran-show-buenos-aires_3_GB6UcodxVS.html" },
  { id: "p13", outlet: "Al Poniente", title: "Nota — Colombia, noviembre 2024", kind: "articulo", url: "https://alponiente.com/c-r-o-llegara-a-colombia-en-el-2025-con-su-malos-cantores-world-tour/" },
  { id: "p14", outlet: "Qmúsica", title: "Nota — noviembre 2024", kind: "articulo", url: "https://www.qmusica.tv/Noticia/cro-sorprende-con-la-segunda-parte-del-%C3%A1lbum-malos-cantores/6026" },
  { id: "p15", outlet: "Clarín", title: "Entrevista — agosto 2024", kind: "articulo", url: "https://www.clarin.com/espectaculos/raperos-patagonia-artistas-callejeros-hoy-llenan-estadios-mexico-cantaron-duki-river_0_y1khfgSa5N.html" },
  { id: "p16", outlet: "La Coope 102.7", title: "Lanzamiento «Metido en los verdes» — junio 2024", kind: "articulo", url: "https://www.lacoope.net/musica/cro-lanzo-su-nuevo-tema-metido-verdes-n17902" },
  { id: "p17", outlet: "Rolling Stone", title: "Entrevista con Facundo Díaz — octubre 2023", kind: "articulo", url: "https://es.rollingstone.com/arg-cro-el-trap-y-el-rock-son-muy-parecidos-nada-mas-que-uno-es-mas-nuevo-que-el-otro/" },
  { id: "p18", outlet: "Los 40", title: "Nota — septiembre 2023", kind: "articulo", url: "https://los40.com/2023/09/06/rusherking-y-cro-suben-la-temperatura-en-la-zona-caliente/" },
  { id: "p19", outlet: "CMTV", title: "Nota — mayo 2023", kind: "articulo", url: "https://www.cmtv.com.ar/noticias/noticia_completa.php?bnid=2675&nid=31670&artista=C.R.O" },
  { id: "p20", outlet: "TN", title: "Nota — marzo 2023", kind: "articulo", url: "https://tn.com.ar/musica/noticias/2023/03/30/duki-estreno-harakiri-junto-a-cro-ahora-estamos-en-subida-todos-nos-quieren-en-su-vida/" },
  { id: "p21", outlet: "TN", title: "Entrevista con Fernando Vigo — abril 2021", kind: "articulo", url: "https://tn.com.ar/musica/entrevistas/2021/04/03/cro-se-mueve-del-trap-y-lanza-mal-de-la-cabeza-quiero-traer-el-rock-de-vuelta-a-la-argentina/" },
];
