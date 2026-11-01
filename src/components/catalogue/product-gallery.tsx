"use client";

import Image from "next/image";
import { useId, useState } from "react";
import type { CataloguePhotograph } from "@/data/catalogue";
import styles from "./product-detail.module.css";

type GalleryPhotograph = CataloguePhotograph & { alt: string; thumbnailLabel: string };

export function ProductGallery({ photographs, heading, caption }: {
  photographs: readonly GalleryPhotograph[];
  heading: string;
  caption: string;
}) {
  const [selected, setSelected] = useState(0);
  const id = useId();
  const photo = photographs[selected];
  if (!photo) return null;

  return (
    <section className={styles.gallery} aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`} className="sr-only">{heading}</h2>
      <figure>
        <div className={styles.mainPhoto} id={`${id}-image`}>
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 1440px) 760px, (min-width: 1024px) 57vw, calc(100vw - 40px)"
            loading="eager"
            className={styles.photo}
          />
        </div>
        <figcaption className={styles.photoCaption}>{caption}</figcaption>
      </figure>
      {photographs.length > 1 && (
        <>
          <ul className={styles.thumbnails} aria-label={heading}>
            {photographs.map((image, index) => (
              <li key={image.src}>
                <button
                  type="button"
                  aria-label={image.thumbnailLabel}
                  aria-pressed={selected === index}
                  aria-controls={`${id}-image`}
                  onClick={() => setSelected(index)}
                >
                  <Image src={image.src} alt="" fill sizes="100px" className={styles.photo} />
                </button>
              </li>
            ))}
          </ul>
          <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">{photo.alt}</p>
        </>
      )}
    </section>
  );
}
