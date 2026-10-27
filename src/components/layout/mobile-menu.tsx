"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import styles from "./header.module.css";

type MobileMenuProps = {
  openLabel: string;
  closeLabel: string;
  menuLabel: string;
  logo: ReactNode;
  children: ReactNode;
};

export function MobileMenu({ openLabel, closeLabel, menuLabel, logo, children }: MobileMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const dialogId = useId();
  const pathname = usePathname();

  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 1200px)");
    const closeOnDesktop = () => {
      if (desktop.matches) dialogRef.current?.close();
    };
    desktop.addEventListener("change", closeOnDesktop);

    return () => {
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [isOpen]);

  function openMenu() {
    dialogRef.current?.showModal();
    closeRef.current?.focus();
    setIsOpen(true);
  }

  function containTabFocus(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== "Tab") return;

    const controls = event.currentTarget.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex="0"]',
    );
    const first = controls[0];
    const last = controls[controls.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  }

  return (
    <div className={styles.mobileMenu}>
      <button
        type="button"
        className={styles.menuButton}
        aria-label={openLabel}
        aria-haspopup="dialog"
        aria-controls={dialogId}
        aria-expanded={isOpen}
        onClick={openMenu}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M3 8H21M3 16H21" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>
      <dialog
        ref={dialogRef}
        id={dialogId}
        aria-label={menuLabel}
        className={styles.mobileDialog}
        onClose={() => setIsOpen(false)}
        onKeyDown={containTabFocus}
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest("a[href]")) {
            dialogRef.current?.close();
          }
        }}
      >
        <div className={styles.menuTop}>
          {logo}
          <button
            ref={closeRef}
            type="button"
            className={styles.menuButton}
            aria-label={closeLabel}
            onClick={() => dialogRef.current?.close()}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </div>
        <div className={styles.menuContent}>{children}</div>
      </dialog>
    </div>
  );
}
