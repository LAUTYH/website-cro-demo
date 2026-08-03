"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useI18n } from "@/lib/i18n";

/**
 * Alerta de suscripción.
 *
 * Se abre sola al entrar (pedido explícito: siempre, apenas carga) y además
 * puede abrirse a mano — el botón "Suscribirse" del nav usa `useNewsletter()`.
 * Por eso vive en un provider: el estado tiene que ser accesible desde el Nav.
 *
 * Maqueta: el submit no envía nada, muestra un estado de éxito.
 */
const NewsletterContext = createContext<{ open: () => void } | null>(null);

export function useNewsletter() {
  const ctx = useContext(NewsletterContext);
  if (!ctx) throw new Error("useNewsletter debe usarse dentro de <NewsletterProvider>");
  return ctx;
}

export function NewsletterProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Apenas inicia (un tick para no romper la hidratación).
    const t = setTimeout(() => setIsOpen(true), 150);
    return () => clearTimeout(t);
  }, []);

  return (
    <NewsletterContext.Provider value={{ open: () => setIsOpen(true) }}>
      {children}
      {isOpen && <NewsletterDialog onClose={() => setIsOpen(false)} />}
    </NewsletterContext.Provider>
  );
}

function NewsletterDialog({ onClose }: { onClose: () => void }) {
  const [sent, setSent] = useState(false);
  const { t } = useI18n();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center px-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="newsletter-modal-title"
    >
      {/* Fondo: clic para cerrar. */}
      <button
        type="button"
        aria-label={t("nl.close")}
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-bg/70 backdrop-blur-sm"
      />

      <div className="relative w-full max-w-md rounded-lg border border-line bg-surface p-8 shadow-2xl shadow-black/60">
        <button
          type="button"
          onClick={onClose}
          aria-label={t("nl.close")}
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-muted transition-colors hover:bg-line hover:text-fg"
        >
          ✕
        </button>

        {sent ? (
          <div className="py-6 text-center">
            <p className="font-display text-2xl uppercase">{t("nl.doneTitle")}</p>
            <p className="mt-3 text-sm text-muted">{t("nl.doneMsg")}</p>
          </div>
        ) : (
          <>
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-accent">
              {t("nl.kicker")}
            </p>
            <h2 id="newsletter-modal-title" className="mt-3 font-display text-3xl uppercase leading-none">
              {t("nl.title")}
            </h2>
            <ul className="mt-5 space-y-2 text-sm text-muted">
              <li>{t("nl.b1")}</li>
              <li>{t("nl.b2")}</li>
              <li>{t("nl.b3")}</li>
            </ul>

            {/* Maqueta: sin backend, sólo estado de éxito. */}
            <form
              className="mt-7 flex gap-3"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <input
                type="email"
                required
                placeholder={t("nl.email")}
                aria-label={t("nl.email")}
                className="min-w-0 flex-1 rounded-full bg-[#d9d9d9] px-5 py-3 text-sm text-black placeholder:text-neutral-600 focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <button
                type="submit"
                className="rounded-full bg-accent px-6 py-3 text-xs font-bold uppercase tracking-[0.1em] transition-opacity hover:opacity-85"
              >
                {t("nl.subscribe")}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
