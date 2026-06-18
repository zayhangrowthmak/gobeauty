'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import type { Ingredient } from '@/lib/ingredients';
import styles from './IngredientPage.module.css';

/** Self-revealing ingredient card — rises + scales in on scroll with a
 *  per-column stagger, hand-rolled (IntersectionObserver + safety fallback,
 *  no animation library). Frozen-renderer safe. */
export default function IngredientCard({ item, index }: { item: Ingredient; index: number }) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShown(true);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -10% 0px' },
    );
    io.observe(el);
    const fallback = window.setTimeout(() => setShown(true), 1800);
    return () => {
      io.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  return (
    <article
      ref={ref}
      className={styles.card}
      data-in={shown}
      data-noimg={!item.image}
      style={{ transitionDelay: shown ? `${(index % 3) * 110}ms` : '0ms' }}
    >
      {item.image ? (
        <div className={styles.media}>
          <Image src={item.image} alt={item.name} fill sizes="(max-width:700px) 100vw, 33vw" className={styles.mediaImg} />
        </div>
      ) : (
        <div className={styles.mediaText} aria-hidden="true">
          <span>{item.name.split(' ')[0]}</span>
        </div>
      )}
      <div className={styles.body}>
        <span className={styles.index}>{String(index + 1).padStart(2, '0')}</span>
        <h2 className={styles.name}>{item.name}</h2>
        <p className={styles.desc}>{item.desc}</p>
      </div>
    </article>
  );
}
