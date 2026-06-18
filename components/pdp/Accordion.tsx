'use client';

import { useState, type ReactNode } from 'react';
import styles from './Accordion.module.css';

type Item = { label: string; content: ReactNode };

export default function Accordion({ items, defaultOpen = 0 }: { items: Item[]; defaultOpen?: number }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);

  return (
    <div className={styles.acc}>
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.label} className={styles.item} data-open={isOpen}>
            <button
              type="button"
              className={styles.trigger}
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              <span>{it.label}</span>
              <span className={styles.sign} aria-hidden="true" />
            </button>
            <div className={styles.panel} hidden={!isOpen}>
              <div className={styles.panelInner}>{it.content}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
