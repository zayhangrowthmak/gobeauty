'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import type { Ingredient } from '@/lib/ingredients';
import styles from './IngredientPage.module.css';

/** A single block in the editorial masonry — either the ingredient's image or
 *  its text. Each self-reveals on scroll (image rises + un-zooms, text fades up).
 *  `order` keeps the blocks in ingredient sequence when the columns collapse on
 *  mobile (the two columns use display:contents there). Frozen-renderer safe. */
export default function IngredientBlock({
  kind,
  item,
  index,
}: {
  kind: 'image' | 'text';
  item: Ingredient;
  index: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          setShown(true);
          io.unobserve(e.target);
        }
      }),
      { threshold: 0.18, rootMargin: '0px 0px -8% 0px' },
    );
    io.observe(el);
    const fallback = window.setTimeout(() => setShown(true), 1800);
    return () => {
      io.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  const order = index * 2 + (kind === 'text' ? 1 : 0);

  if (kind === 'image') {
    return (
      <div
        ref={ref}
        className={styles.imgBlock}
        data-in={shown}
        data-ratio={index % 3}
        style={{ order }}
      >
        {item.image ? (
          <div className={styles.imgFrame}>
            <Image src={item.image} alt={item.name} fill sizes="(max-width:820px) 100vw, 46vw" className={styles.imgEl} />
          </div>
        ) : (
          <div className={styles.imgFallback} aria-hidden="true">
            <span>{item.name.split(' ')[0]}</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div ref={ref} className={styles.txtBlock} data-in={shown} style={{ order }}>
      <span className={styles.num}>{String(index + 1).padStart(2, '0')}</span>
      <h2 className={styles.bname}>{item.name}</h2>
      <p className={styles.bdesc}>{item.desc}</p>
    </div>
  );
}
