"use client";

import { useId, useState, type ReactNode } from "react";
import type { ModelCategory } from "@/data/catalogue";
import styles from "./catalogue.module.css";

type FilterCategory = "all" | Exclude<ModelCategory, "unconfirmed">;

export function CatalogueFilter({ cards, labels }: {
  cards: { id: number; category: ModelCategory; content: ReactNode }[];
  labels: {
    heading: string;
    filter: string;
    categories: Record<FilterCategory, string>;
    note: string;
    results: string;
    empty: string;
    reset: string;
  };
}) {
  const [selected, setSelected] = useState<FilterCategory>("all");
  const id = useId();
  const visible = cards.filter((card) => selected === "all" || card.category === selected);

  return (
    <section className={styles.catalogue} aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`} className="sr-only">{labels.heading}</h2>
      <div className={styles.filters} role="group" aria-label={labels.filter} aria-describedby={`${id}-note`}>
        <p className={styles.filterLabel}>{labels.filter}</p>
        <div className={styles.filterOptions}>
          {(["all", "trailer", "truck", "kiosk"] as const).map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={selected === category}
              aria-controls={`${id}-grid`}
              onClick={() => setSelected(category)}
              className={styles.filterButton}
            >
              {labels.categories[category]}
              {category === "all" && <span> ({cards.length})</span>}
            </button>
          ))}
        </div>
      </div>
      <p id={`${id}-note`} className={styles.filterNote}>{labels.note}</p>
      <p role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        {labels.categories[selected]}: {visible.length} {labels.results}
      </p>
      <ul id={`${id}-grid`} className={styles.grid}>
        {cards.map((card) => (
          <li key={card.id} hidden={selected !== "all" && card.category !== selected}>{card.content}</li>
        ))}
      </ul>
      {visible.length === 0 && (
        <div className={styles.empty}>
          <p>{labels.empty}</p>
          <button type="button" onClick={() => setSelected("all")} className={styles.reset}>{labels.reset}</button>
        </div>
      )}
    </section>
  );
}
