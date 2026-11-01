import Image from "next/image";
import type { catalogueModels } from "@/data/catalogue";
import styles from "./catalogue.module.css";

export function ProductImage({ model, pending, imageAlt }: {
  model: (typeof catalogueModels)[number];
  pending: string;
  imageAlt: string;
}) {
  return (
    <div className={styles.productMedia}>
      {model.image ? (
        <Image
          src={model.image.src}
          alt={imageAlt}
          width={model.image.width}
          height={model.image.height}
          sizes="(min-width: 1440px) 420px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
          className={styles.productImage}
        />
      ) : (
        <div className={styles.placeholder}>
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <rect x="5" y="7" width="30" height="26" rx="2" stroke="currentColor" />
            <circle cx="14" cy="15" r="3" stroke="currentColor" />
            <path d="m6 29 10-10 7 7 5-5 7 8" stroke="currentColor" />
          </svg>
          <p>{pending}</p>
        </div>
      )}
    </div>
  );
}
