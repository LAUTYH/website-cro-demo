import type { Metadata } from "next";
import { Archivo, Archivo_Black } from "next/font/google";
import "./globals.css";
import { I18nProvider } from "@/lib/i18n";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CustomCursor } from "@/components/CustomCursor";
import { NewsletterProvider } from "@/components/NewsletterModal";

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
          {/* Provider: la alerta se abre sola al cargar y el botón del nav la reabre. */}
          <NewsletterProvider>{children}</NewsletterProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
