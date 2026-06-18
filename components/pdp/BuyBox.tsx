'use client';

import { useState } from 'react';
import Link from 'next/link';
import Stars from '../ui/Stars';
import { intenseRestore as p, subscription, socialProof } from '@/lib/product';
import styles from './BuyBox.module.css';

const money = (n: number) => `$${n.toFixed(2)}`;

export default function BuyBox() {
  const [mode, setMode] = useState<'one-time' | 'subscribe'>('subscribe');
  const [cadence, setCadence] = useState(subscription.cadences[0].id);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const subPrice = p.price * (1 - subscription.discountPct / 100);
  const unit = mode === 'subscribe' ? subPrice : p.price;

  const addToCart = () => {
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1900);
  };

  return (
    <div className={styles.box}>
      <p className={`eyebrow ${styles.kicker}`}>{p.eyebrow}</p>

      <h1 className={styles.title}>{p.title}</h1>
      <p className={styles.subtitle}>{p.subtitle}</p>

      {/* Social proof surfaced at the top — links down to the full wall */}
      <a href="#reviews" className={styles.rating}>
        <Stars value={p.rating} size={15} />
        <span>
          {socialProof.totalReviews}+ verified reviews
        </span>
      </a>

      <p className={styles.lead}>{p.description[0]}</p>

      {/* ── Subscribe & Save ─────────────────────────────── */}
      <div className={styles.purchase} role="radiogroup" aria-label="Purchase option">
        <button
          type="button"
          role="radio"
          aria-checked={mode === 'one-time'}
          className={styles.option}
          data-active={mode === 'one-time'}
          onClick={() => setMode('one-time')}
        >
          <span className={styles.optionMark} aria-hidden="true" />
          <span className={styles.optionLabel}>One-time purchase</span>
          <span className={styles.optionPrice}>{money(p.price)}</span>
        </button>

        <button
          type="button"
          role="radio"
          aria-checked={mode === 'subscribe'}
          className={styles.option}
          data-active={mode === 'subscribe'}
          onClick={() => setMode('subscribe')}
        >
          <span className={styles.optionMark} aria-hidden="true" />
          <span className={styles.optionLabel}>
            Subscribe &amp; Save
            <em className={styles.save}>−{subscription.discountPct}%</em>
          </span>
          <span className={styles.optionPrice}>{money(subPrice)}</span>
        </button>

        {/* cadence selector — sibling of the options (never nested in a button) */}
        {mode === 'subscribe' && (
          <div className={styles.cadence}>
            <span className={styles.cadenceLabel}>Delivers</span>
            {subscription.cadences.map((c) => (
              <button
                key={c.id}
                type="button"
                className={styles.chip}
                data-active={cadence === c.id}
                onClick={() => setCadence(c.id)}
              >
                {c.label}
              </button>
            ))}
            <span className={styles.cadenceNote}>Pause, skip, or cancel anytime.</span>
          </div>
        )}
      </div>

      {/* ── Quantity + Add ───────────────────────────────── */}
      <div className={styles.actionRow}>
        <div className={styles.qty} aria-label="Quantity">
          <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
            –
          </button>
          <span aria-live="polite">{qty}</span>
          <button type="button" onClick={() => setQty((q) => q + 1)} aria-label="Increase quantity">
            +
          </button>
        </div>

        <button type="button" className={styles.add} data-added={added} onClick={addToCart}>
          <span className={styles.addText}>
            {added ? 'Added to bag' : 'Add to bag'}
          </span>
          <span className={styles.addPrice}>{money(unit * qty)}</span>
        </button>
      </div>

      {mode === 'subscribe' && (
        <p className={styles.subnote}>
          Billed {money(subPrice)} {cadence === 'monthly' ? 'monthly' : 'every 2 months'} · always{' '}
          {subscription.discountPct}% off retail.
        </p>
      )}

      {/* trust microrow */}
      <ul className={styles.trust}>
        <li>{p.size}</li>
        <li>Cruelty-free</li>
        <li>Clean formulation</li>
      </ul>

      {/* ── SKINSCORE PDP entry-point (quiet) ────────────── */}
      <Link href="/skinscore" className={styles.skinscore}>
        <span className={styles.skinscoreDot} aria-hidden="true" />
        <span>
          <strong>Not sure if this is right for you?</strong> Take the GŌ SKINSCORE — a free
          60-second skin analysis.
        </span>
        <span className={styles.skinscoreArrow} aria-hidden="true">→</span>
      </Link>
    </div>
  );
}
