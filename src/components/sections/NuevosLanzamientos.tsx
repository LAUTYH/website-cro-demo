import { latestRelease } from "@/data/releases";
import { CinematicRelease } from "@/components/ui/CinematicRelease";

/**
 * "Nuevos lanzamientos": la experiencia cinemática pinneada del último single,
 * justo antes de Música (que muestra la discografía sola). Toda la coreografía
 * vive en `ui/CinematicRelease`; acá sólo se le pasa el lanzamiento.
 */
export function NuevosLanzamientos() {
  return <CinematicRelease release={latestRelease} />;
}
