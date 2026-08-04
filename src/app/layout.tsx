import type { Metadata, Viewport } from "next";
import { Archivo, Archivo_Black } from "next/font/google";
import "./globals.css";
import { I18nProvider } from "@/lib/i18n";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CustomCursor } from "@/components/CustomCursor";
import { NewsletterProvider } from "@/components/NewsletterModal";
import { NoDrag } from "@/components/NoDrag";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
});

const archivoBlack = Archivo_Black({
  variable: "--font-archivo-black",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "C.R.O — Sitio oficial",
  description:
    "Shows, música y novedades de C.R.O, el artista de los 100 géneros. Maqueta demostrativa.",
  // ⚠️ NO SACAR mientras esto sea una maqueta.
  //
  // Es una demo NO OFICIAL de un artista real: si Google la indexa, puede
  // aparecer buscando "C.R.O" y confundirse con el sitio oficial. Va por dos vías
  // porque cubren cosas distintas: este meta tag le habla al robot que ya entró a
  // la página, y `app/robots.ts` (→ /robots.txt) le dice que no entre.
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false },
  },
};

/**
 * El sitio es oscuro siempre, no sigue la preferencia del sistema.
 *
 * `colorScheme: "dark"` avisa al navegador para que sus propios controles (menús
 * de <select>, scrollbars, inputs) se dibujen oscuros aunque el usuario tenga el
 * sistema en claro — el equivalente en CSS está en `globals.css` (`color-scheme`).
 * `themeColor` pinta la barra del navegador en mobile del negro del sitio, así no
 * queda una franja blanca arriba.
 */
export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${archivo.variable} ${archivoBlack.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-fg">
        <I18nProvider>
          <SmoothScroll />
          <CustomCursor />
          {/* Sin arrastrar imágenes ni links en ninguna parte. Va sin condicionar
              (ni por pointer ni por reduced-motion): tiene que valer siempre. */}
          <NoDrag />
          {/* Provider: la alerta se abre sola al cargar y el botón del nav la reabre. */}
          <NewsletterProvider>{children}</NewsletterProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
