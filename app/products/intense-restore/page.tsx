import type { Metadata } from 'next';
import SiteNav from '@/components/chrome/SiteNav';
import Footer from '@/components/chrome/Footer';
import Gallery from '@/components/pdp/Gallery';
import BuyBox from '@/components/pdp/BuyBox';
import PressStrip from '@/components/pdp/PressStrip';
import BeforeAfter from '@/components/pdp/BeforeAfter';
import CompleteRitual from '@/components/pdp/CompleteRitual';
import Accordion from '@/components/pdp/Accordion';
import FounderNote from '@/components/pdp/FounderNote';
import ReviewsBlock from '@/components/pdp/ReviewsBlock';
import Reveal from '@/components/ui/Reveal';
import { intenseRestore as p, beforeAfter as ba } from '@/lib/product';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: `${p.title} — ${p.subtitle} | GŌ Beauty`,
  description: p.description[0],
};

export default function IntenseRestorePage() {
  return (
    <div className={styles.page}>
      <SiteNav />

      <main>
        {/* ── HERO ── */}
        <section className={`${styles.wrap} ${styles.hero}`}>
          <div className={styles.galleryCol}>
            <div className={styles.galleryInner}>
              <Gallery images={p.images} />
            </div>
          </div>
          <div className={styles.buyCol}>
            <BuyBox />
          </div>
        </section>

        {/* ── PRESS ── */}
        <PressStrip />

        {/* ── THE SCIENCE (remaining verbatim description) ── */}
        <section className={`${styles.wrap} ${styles.section}`}>
          <Reveal className={styles.science}>
            <p className={styles.scienceLead}>{p.description[1]}</p>
            <div className={styles.scienceBody}>
              <p>{p.description[2]}</p>
              <p>{p.description[3]}</p>
            </div>
          </Reveal>
        </section>

        {/* ── BENEFITS ── */}
        <section className={styles.sectionIvory}>
          <div className={`${styles.wrap} ${styles.section}`}>
            <Reveal className={styles.sectionHead}>
              <p className="eyebrow" style={{ color: 'var(--coral)' }}>
                What it does
              </p>
              <h2>Resilience you can see, built at the cellular level.</h2>
            </Reveal>
            <Reveal>
              <ul className={styles.benefits}>
                {p.benefits.map((b) => (
                  <li key={b} className={styles.benefit}>
                    <span className={styles.benefitMark} aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* ── BEFORE / AFTER (firming + fine lines) ── */}
        <section className={`${styles.wrap} ${styles.section}`}>
          <Reveal className={styles.ba}>
            <div>
              <BeforeAfter />
            </div>
            <div className={styles.baCopy}>
              <p className="eyebrow" style={{ color: 'var(--coral)' }}>
                The 60-day study
              </p>
              <h2>Proof, not promises.</h2>
              <p className={styles.baClaim}>{ba.claim}</p>
              <p className={styles.baText}>
                Worn morning and night as part of the three-step ritual, with no filters, no editing,
                and no other skincare changes. Drag to see the difference.
              </p>
              <dl className={styles.baStat}>
                <div>
                  <dt>60</dt>
                  <dd>Days</dd>
                </div>
                <div>
                  <dt>3</dt>
                  <dd>Step ritual</dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </section>

        {/* ── FEATURED INGREDIENTS ── */}
        <section className={styles.sectionIvory}>
          <div className={`${styles.wrap} ${styles.section}`}>
            <Reveal className={`${styles.sectionHead} ${styles.sectionHeadCenter}`}>
              <p className="eyebrow" style={{ color: 'var(--coral)' }}>
                Inside the formula
              </p>
              <h2>30+ actives. 7,000 years of botanical heritage.</h2>
            </Reveal>
            <Reveal className={styles.ingredients}>
              {p.featuredIngredients.map((ing, i) => (
                <div key={ing.name} className={styles.ingredient}>
                  <h3 className={styles.ingredientName}>
                    <span>{String(i + 1).padStart(2, '0')}</span>
                    {ing.name}
                  </h3>
                  <p className={styles.ingredientBody}>{ing.body}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        {/* ── COMPLETE THE RITUAL ── */}
        <section className={styles.sectionSand}>
          <div className={`${styles.wrap} ${styles.section}`}>
            <Reveal>
              <CompleteRitual />
            </Reveal>
          </div>
        </section>

        {/* ── HOW TO USE + FULL INCI ── */}
        <section className={`${styles.wrap} ${styles.narrow} ${styles.section}`}>
          <Reveal>
            <Accordion
              items={[
                { label: 'How to use', content: <p>{p.howToUse}</p> },
                {
                  label: 'Full ingredients',
                  content: <p style={{ fontSize: '0.86rem', lineHeight: 1.8 }}>{p.inci}</p>,
                },
                {
                  label: 'Size & format',
                  content: (
                    <p>
                      {p.size}. {p.badge}. Gel-cream texture, suitable morning and night.
                    </p>
                  ),
                },
              ]}
            />
          </Reveal>
        </section>

        {/* ── FOUNDER ── */}
        <Reveal>
          <FounderNote />
        </Reveal>

        {/* ── REVIEWS ── */}
        <section className={`${styles.wrap} ${styles.section}`}>
          <Reveal>
            <ReviewsBlock />
          </Reveal>
        </section>
      </main>

      <Footer />
    </div>
  );
}
