"use client";

import { Link, usePathname } from "@/i18n/navigation";
import type { routing } from "@/i18n/routing";
import styles from "./header.module.css";

type HeaderNavigationProps = {
  label: string;
  items: ReadonlyArray<{
    href: Exclude<keyof typeof routing.pathnames, "/matvogner/[slug]">;
    label: string;
  }>;
  variant?: "desktop" | "mobile";
};

export function HeaderNavigation({
  label,
  items,
  variant = "desktop",
}: HeaderNavigationProps) {
  const pathname = usePathname();

  return (
    <nav aria-label={label}>
      <ul className={variant === "desktop" ? styles.desktopLinks : styles.mobileLinks}>
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} prefetch={false} aria-current={pathname === item.href ? "page" : pathname === "/matvogner/[slug]" && item.href === "/matvogner" ? "location" : undefined}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
