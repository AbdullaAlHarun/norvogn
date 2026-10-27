import { Link } from "@/i18n/navigation";
import type { routing } from "@/i18n/routing";
import styles from "./header.module.css";

type HeaderNavigationProps = {
  label: string;
  items: ReadonlyArray<{
    href: keyof typeof routing.pathnames;
    label: string;
  }>;
  variant?: "desktop" | "mobile";
};

export function HeaderNavigation({
  label,
  items,
  variant = "desktop",
}: HeaderNavigationProps) {
  return (
    <nav aria-label={label}>
      <ul className={variant === "desktop" ? styles.desktopLinks : styles.mobileLinks}>
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} prefetch={false}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
