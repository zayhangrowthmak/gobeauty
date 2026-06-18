'use client';

import { useCallback, useRef, useState } from 'react';
import Image from 'next/image';
import { beforeAfter as ba } from '@/lib/product';
import styles from './BeforeAfter.module.css';

/** Hand-built drag-compare. Pointer-driven, keyboard-accessible, no slider lib.
 *  The BEFORE layer fills the full frame and is revealed with clip-path,
 *  so neither image ever distorts as the handle moves. */
export default function BeforeAfter() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = useState(52);
  const dragging = useRef(false);

  const setFromClientX = useCallback((clientX: number) => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(98, Math.max(2, pct)));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    dragging.current = true;
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    setFromClientX(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (dragging.current) setFromClientX(e.clientX);
  };
  const onPointerUp = () => {
    dragging.current = false;
  };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') setPos((p) => Math.max(2, p - 4));
    if (e.key === 'ArrowRight') setPos((p) => Math.min(98, p + 4));
  };

  return (
    <figure className={styles.fig}>
      <div
        ref={wrapRef}
        className={styles.wrap}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
      >
        {/* AFTER fills the frame */}
        <Image
          src={ba.after}
          alt="After 60 days of the ritual"
          fill
          sizes="(max-width:900px) 100vw, 50vw"
          className={styles.img}
        />
        <span className={`${styles.tag} ${styles.tagAfter}`}>Day 60</span>

        {/* BEFORE — full frame, revealed by clip-path */}
        <div className={styles.before} style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image
            src={ba.before}
            alt="Before, day 0"
            fill
            sizes="(max-width:900px) 100vw, 50vw"
            className={styles.img}
          />
          <span className={`${styles.tag} ${styles.tagBefore}`}>Day 0</span>
        </div>

        {/* handle */}
        <div className={styles.line} style={{ left: `${pos}%` }} aria-hidden="true" />
        <button
          type="button"
          className={styles.handle}
          style={{ left: `${pos}%` }}
          aria-label="Drag to compare before and after"
          aria-valuenow={Math.round(pos)}
          aria-valuemin={0}
          aria-valuemax={100}
          role="slider"
          onKeyDown={onKey}
        >
          <svg width="22" height="12" viewBox="0 0 22 12" fill="none" aria-hidden="true">
            <path
              d="M7 1L2 6l5 5M15 1l5 5-5 5"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
      <figcaption className={styles.cap}>{ba.caption}</figcaption>
    </figure>
  );
}
