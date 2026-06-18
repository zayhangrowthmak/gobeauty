'use client';

import { useState } from 'react';
import Compare from '../ui/Compare';
import { participants, resultsCopy, ritualLine } from '@/lib/home';
import styles from './RealResults.module.css';

export default function RealResults() {
  const [active, setActive] = useState(0);
  const p = participants[active];

  return (
    <section className={styles.section} id="results">
      <div className={styles.head}>
        <p className="eyebrow" style={{ color: 'var(--coral)' }}>
          {resultsCopy.eyebrow}
        </p>
        <h2 className={styles.title}>{resultsCopy.title}</h2>
        <p className={styles.body}>{resultsCopy.body}</p>
      </div>

      <div className={styles.tabs} role="tablist" aria-label="Study participants">
        {participants.map((pt, i) => (
          <button
            key={pt.n}
            type="button"
            role="tab"
            aria-selected={i === active}
            className={styles.tab}
            data-active={i === active}
            onClick={() => setActive(i)}
          >
            Participant {pt.n} <span className={styles.dot}>·</span> Age {pt.age}
          </button>
        ))}
      </div>

      <div className={styles.stage}>
        <div key={active} className={styles.stageInner}>
        <Compare
          before={p.before}
          after={p.after}
          ratio="3 / 2"
          showLabels={false}
          alt={`Participant ${p.n}, age ${p.age}`}
        />
        <div className={styles.detail}>
          <p className={styles.detailEyebrow}>
            Age {p.age} <span className={styles.sep}>·</span> 60-Day Ritual
          </p>
          <h3 className={styles.detailTitle}>{p.claim}</h3>
          <p className={styles.detailDesc}>{p.desc}</p>
          <p className={styles.detailRitual}>
            <span className={styles.ritualLabel}>Ritual:</span>{' '}
            {ritualLine.map((r, i) => (
              <span key={r}>
                <span className={styles.ritualName}>{r}</span>
                {i < ritualLine.length - 1 && <span className={styles.sep}> · </span>}
              </span>
            ))}
          </p>
        </div>
        </div>
      </div>
    </section>
  );
}
