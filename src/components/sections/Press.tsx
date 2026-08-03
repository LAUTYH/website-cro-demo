"use client";

import { useState } from "react";
import { press } from "@/data/press";
import { Reveal } from "@/components/Reveal";
import { useI18n } from "@/lib/i18n";
import type { PressItem } from "@/types";

const VISIBLE = 8;

function PressRow({ item }: { item: PressItem }) {
  const { t } = useI18n();
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-5 border border-line bg-surface/50 px-6 py-5 transition-colors hover:border-accent hover:bg-surface md:px-8"
    >
      <span className="flex-1">
        <span className="flex items-center gap-3">
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-accent">
            {item.outlet}
          </span>
          {item.kind === "video" && (
            <span className="rounded-full border border-line px-2 py-0.5 text-[9px] uppercase tracking-[0.14em] text-muted">
              {t("press.video")}
            </span>
          )}
        </span>
        <span className="mt-2 block text-pretty text-base leading-snug md:text-lg">{item.title}</span>
      </span>

      <span
        aria-hidden="true"
        className="shrink-0 text-xl text-muted transition-all group-hover:translate-x-1 group-hover:text-accent"
      >
        ↗
      </span>
    </a>
  );
}

export function Press() {
  const { t } = useI18n();
  const [expanded, setExpanded] = useState(false);
  // Orden EXACTO de cro.tix.to/prensa (más nuevo → más viejo), sin re-agrupar.
  const visible = expanded ? press : press.slice(0, VISIBLE);

  return (
    <section id="prensa" className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
      <h2 className="text-center font-display text-4xl uppercase md:text-6xl">{t("press.title")}</h2>

      <Reveal className="mx-auto mt-14 flex max-w-3xl flex-col gap-3">
        {visible.map((item) => (
          <PressRow key={item.id} item={item} />
        ))}
      </Reveal>

      {press.length > VISIBLE && !expanded && (
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="rounded-full border border-fg px-8 py-3 text-[11px] font-bold uppercase tracking-[0.14em] transition-colors hover:bg-fg hover:text-bg"
          >
            {t("press.seeAll", { n: press.length })}
          </button>
        </div>
      )}
    </section>
  );
}
