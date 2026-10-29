"use client";

import Image from "next/image";
import { useId, useState } from "react";
import styles from "./home-customization.module.css";

type DesignView = {
  key: "exterior" | "interior" | "cutaway";
  src: string;
  label: string;
  alt: string;
};

type CustomizationGalleryProps = {
  views: readonly DesignView[];
  selectionLabel: string;
};

export function CustomizationGallery({ views, selectionLabel }: CustomizationGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const previewId = useId();
  const selected = views[selectedIndex];

  return (
    <div className={styles.gallery}>
      <div id={previewId} className={styles.preview} aria-live="polite" aria-atomic="true">
        <Image
          key={selected.key}
          src={selected.src}
          alt={selected.alt}
          fill
          sizes="(min-width: 1280px) 640px, (min-width: 1024px) 55vw, (min-width: 720px) 640px, (min-width: 667px) 94vw, calc(100vw - 40px)"
          className={styles.image}
        />
      </div>
      <div className={styles.thumbnails} role="group" aria-label={selectionLabel}>
        {views.map((view, index) => (
          <button
            key={view.key}
            type="button"
            className={styles.thumbnail}
            aria-pressed={selectedIndex === index}
            aria-controls={previewId}
            onClick={() => setSelectedIndex(index)}
          >
            <span className={styles.thumbnailImage}>
              <Image src={view.src} alt="" fill sizes="144px" className={styles.image} />
            </span>
            <span>{view.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
