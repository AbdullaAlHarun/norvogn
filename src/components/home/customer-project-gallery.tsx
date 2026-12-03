"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Button } from "@/components/ui/button";
import type { CustomerProjectPhoto } from "@/data/customer-projects";
import styles from "./customer-project-showcase.module.css";

type GalleryProps = {
  photos: readonly (CustomerProjectPhoto & { alt: string; caption: string })[];
  title: string;
  labels: { open: string; close: string; previous: string; next: string; position: readonly string[] };
};

export function CustomerProjectGallery({ photos, title, labels }: GalleryProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const id = useId();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selected = photos[selectedIndex];

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    const previousPadding = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const padding = Number.parseFloat(window.getComputedStyle(document.body).paddingRight) || 0;
    if (scrollbarWidth > 0) document.body.style.paddingRight = `${padding + scrollbarWidth}px`;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPadding;
    };
  }, [isOpen]);

  function openGallery() {
    setSelectedIndex(0);
    dialogRef.current?.showModal();
    closeRef.current?.focus();
    setIsOpen(true);
  }

  function changePhoto(direction: number) {
    setSelectedIndex((current) => (current + direction + photos.length) % photos.length);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      changePhoto(event.key === "ArrowLeft" ? -1 : 1);
    } else if (event.key === "Tab") {
      const controls = event.currentTarget.querySelectorAll<HTMLButtonElement>("button:not(:disabled)");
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
  }

  return (
    <>
      <Button variant="text" arrow className={styles.galleryAction} aria-haspopup="dialog" aria-controls={id} aria-expanded={isOpen} onClick={(event) => { triggerRef.current = event.currentTarget; openGallery(); }}>
        {labels.open}
      </Button>
      <dialog ref={dialogRef} id={id} className={styles.dialog} aria-labelledby={`${id}-title`} onKeyDown={handleKeyDown} onClose={() => { setIsOpen(false); triggerRef.current?.focus({ preventScroll: true }); }}>
        <div className={styles.dialogLayout}>
          <div className={styles.dialogHeader}>
            <p id={`${id}-title`}>{title}</p>
            <button ref={closeRef} type="button" className={styles.closeButton} onClick={() => dialogRef.current?.close()}>{labels.close}<span aria-hidden="true">×</span></button>
          </div>
          <div className={styles.dialogImage}>
            {isOpen && selected && (
              <Image
                key={selected.id}
                src={selected.src}
                alt={selected.alt}
                fill
                sizes={selected.width < selected.height
                  ? "(min-aspect-ratio: 3/4) calc(75vh - 132px), calc(100vw - 40px)"
                  : "(min-aspect-ratio: 4/3) calc(134vh - 236px), calc(100vw - 40px)"}
                loading="eager"
              />
            )}
          </div>
          <div className={styles.dialogFooter}>
            <div className={styles.caption} aria-live="polite" aria-atomic="true">
              <p>{selected?.caption}</p>
              <p className={styles.position}>{labels.position[selectedIndex]}</p>
            </div>
            <div className={styles.galleryControls}>
              <button type="button" aria-label={labels.previous} onClick={() => changePhoto(-1)}><span aria-hidden="true">←</span></button>
              <button type="button" aria-label={labels.next} onClick={() => changePhoto(1)}><span aria-hidden="true">→</span></button>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
