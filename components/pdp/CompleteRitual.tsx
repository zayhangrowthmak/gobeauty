'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ritual, regimenBundle, subscription } from '@/lib/product';
import styles from './CompleteRitual.module.css';

const money = (n: number) => `$${n.toFixed(n % 1 ? 2 : 0)}`;

export default function CompleteRitual() {
  // companions (non-current) default ON — the full ritual is the recommended path
  const [selected, setSelected] = useState<Record<string, boolean>>(
    Object.fromEntries(ritual.filter((r) => !r.isCurrent).map((r) => [r.handle, true])),
  );

  const toggle = (handle: string) =>
    setSelected((s) => ({ ...s, [handle]: !s[handle] }));

  const total = ritual.reduce(
    (sum, r) => (r.isCurrent || selected[r.handle] ? sum + r.price : sum),
    0,
  );
  const allIn = ritual.every((r) => r.isCurrent || selected[r.handle]);

  return (
    <div className={styles.block}>
      <div className={styles.head}>
        <p className="eyebrow" style={{ color: 'var(--coral)' }}>
          Complete the ritual
        </p>
        <h2 className={styles.title}>The three-step longevity ritual</h2>
        <p className={styles.intro}>
          Intense Restore is the barrier layer. It works hardest beside its morning and night
          partners — the exact regimen worn by every participant in the 60-day study.
        </p>
      </div>

      <ol className={styles.steps}>
        {ritual.map((r, i) => {
          const on = r.isCurrent || selected[r.handle];
          return (
            <li key={r.handle} className={styles.step} data-on={on}>
              <span className={styles.stepIndex}>{r.step}</span>
              <div className={styles.thumb}>
                <Image src={r.image} alt={r.title} fill sizes="120px" />
              </div>
              <div className={styles.stepBody}>
                <h3 className={styles.stepTitle}>{r.title}</h3>
                <p className={styles.stepNote}>{r.note}</p>
              </div>
              <div className={styles.stepRight}>
                <span className={styles.stepPrice}>{money(r.price)}</span>
                {r.isCurrent ? (
                  <span className={styles.inCart}>In your bag</span>
                ) : (
                  <button
                    type="button"
                    className={styles.addToggle}
                    data-on={on}
                    onClick={() => toggle(r.handle)}
                    aria-pressed={on}
                  >
                    {on ? 'Added' : 'Add'}
                  </button>
                )}
              </div>
              {i < ritual.length - 1 && <span className={styles.connector} aria-hidden="true" />}
            </li>
          );
        })}
      </ol>

      <div className={styles.summary}>
        <div>
          <p className={styles.summaryLabel}>{allIn ? 'Complete ritual' : 'Your selection'}</p>
          <p className={styles.summaryTotal}>{money(total)}</p>
          <p className={styles.summarySub}>
            Subscribe to the ritual and save {subscription.discountPct}% on every delivery.
          </p>
        </div>
        <button type="button" className={styles.cta}>
          {allIn ? 'Add the ritual to bag' : 'Add selection to bag'}
        </button>
      </div>

      {/* Secondary path — the existing serum bundle, with corrected pricing */}
      <div className={styles.bundle}>
        <div className={styles.bundleThumb}>
          <Image src={regimenBundle.image} alt={regimenBundle.title} fill sizes="96px" />
        </div>
        <div className={styles.bundleBody}>
          <p className={styles.bundleKicker}>Prefer to start with serums?</p>
          <h3 className={styles.bundleTitle}>{regimenBundle.title}</h3>
        </div>
        <div className={styles.bundlePrice}>
          <span className={styles.bundleWas}>{money(regimenBundle.compareAt)}</span>
          <span className={styles.bundleNow}>{money(regimenBundle.price)}</span>
          <span className={styles.bundleSave}>
            Save {money(regimenBundle.compareAt - regimenBundle.price)}
          </span>
        </div>
      </div>
    </div>
  );
}
