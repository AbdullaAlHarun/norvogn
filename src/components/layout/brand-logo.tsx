import Image from "next/image";
import { Link } from "@/i18n/navigation";
import styles from "./header.module.css";

type BrandLogoProps = {
  label: string;
  variant?: "dark" | "light";
};

export function BrandLogo({ label, variant = "dark" }: BrandLogoProps) {
  return (
    <Link href="/" aria-label={label} className={styles.brand} prefetch={false}>
      <Image
        src={`/brand/norvogn-${variant}.svg`}
        alt="Norvogn"
        width={720}
        height={234}
        className={styles.logo}
        unoptimized
        loading="eager"
      />
    </Link>
  );
}
