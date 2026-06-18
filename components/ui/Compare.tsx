'use client';

import { useCallback, useRef, useState } from 'react';
import Image from 'next/image';
import styles from './Compare.module.css';

/** Reusable drag-compare. Pointer-driven, keyboard-accessible, no library.
 *  BEFORE fills the frame and is revealed via clip-path — no distortion. */
export default function Compare({
  before,
  after,
  beforeLabel = 'Day 0',
  afterLabel = 'Day 60',
  ratio = '1 / 1',
  alt = 'Before and after comparison',
  showLabels = true,
}: {
  before: string;
  after: string;
  beforeLabel?: string;
  afterLabel?: string;
  ratio?: string;
  alt?: string;
  showLabels?: boolean;
}) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = useState(50);
  const dragging = useRef(false);

  const setFromClientX = useCallback((clientX: number) => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPos(Math.min(99, Math.max(1, ((clientX - rect.left) / rect.width) * 100)));
  }, []);

  const down = (e: React.PointerEvent) => {
    dragging.current = true;
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    setFromClientX(e.clientX);
  };
  const move = (e: React.PointerEvent) => dragging.current && setFromClientX(e.clientX);
  const up = () => (dragging.current = false);
  const key = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') setPos((p) => Math.max(1, p - 4));
    if (e.key === 'ArrowRight') setPos((p) => Math.min(99, p + 4));
  };

  return (
    <div
      ref={wrapRef}
      className={styles.wrap}
      style={{ aspectRatio: ratio }}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerLeave={up}
    >
      <Image src={after} alt={`${alt} — after`} fill sizes="(max-width:900px) 100vw, 60vw" className={styles.img} priority />
      {showLabels && <span className={`${styles.tag} ${styles.tagR}`}>{afterLabel}</span>}

      <div className={styles.before} style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={before} alt={`${alt} — before`} fill sizes="(max-width:900px) 100vw, 60vw" className={styles.img} />
        {showLabels && <span className={`${styles.tag} ${styles.tagL}`}>{beforeLabel}</span>}
      </div>

      <div className={styles.line} style={{ left: `${pos}%` }} aria-hidden="true" />
      <button
        type="button"
        className={styles.handle}
        style={{ left: `${pos}%` }}
        role="slider"
        aria-label="Drag to compare"
        aria-valuenow={Math.round(pos)}
        aria-valuemin={0}
        aria-valuemax={100}
        onKeyDown={key}
      >
        <svg width="22" height="12" viewBox="0 0 22 12" fill="none" aria-hidden="true">
          <path d="M7 1L2 6l5 5M15 1l5 5-5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}
