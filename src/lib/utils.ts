/** Une clases condicionales. Versión mínima (sin clsx/tailwind-merge): alcanza
 *  porque en este proyecto no mezclamos clases Tailwind en conflicto. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
