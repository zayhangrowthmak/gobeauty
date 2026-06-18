/* ============================================================
   Home page content — pulled from the live thegobeauty.com home.
   Section order and copy mirror the live site.
   ============================================================ */

const CDN = 'https://cdn.shopify.com/s/files/1/0558/7927/0490/files';
const STORE = 'https://www.thegobeauty.com/cdn/shop/files';

export const hero = {
  vimeoId: '1200628715',
  headline: 'Skin Longevity in Every Formula',
  cta: 'Discover the Full Line',
  ctaHref: '#line',
};

/* "Skin Longevity in Every Formula" — the three felt promises */
export const promise = {
  title: 'Not Anti-Aging. Pro-Living.',
  sub: 'Formulas that feel luxurious from the first touch, deliver visible results fast, and protect your skin’s health for years to come.',
  points: [
    {
      k: '1',
      t: 'Feels Luxurious\nInstantly',
      d: 'Elegant textures and deeply nourishing actives that feel as good as they perform — from the very first application.',
      icon: 'drop',
    },
    {
      k: '2',
      t: 'See It Work\nQuickly',
      d: 'Clinically proven actives that visibly address dryness, dullness, fine lines, and loss of firmness — results you can see and feel fast.',
      icon: 'trend',
    },
    {
      k: '3',
      t: 'Skin Health\nThat Lasts',
      d: 'Built on the science of Skin Longevity — strengthening your barrier, supporting cellular energy, and protecting skin health for years to come.',
      icon: 'shield',
    },
  ],
};

/* Real People. Real Results. — 5 study participants, each a drag-compare.
   Participant → image mapping read from the live results widget order. */
export const ritualLine = ['Modern Miracle', 'Eternal Beauty', 'Intense Restore'];

export const participants = [
  {
    n: 1,
    age: 40,
    claim: 'Skin Texture + Radiance',
    desc: 'Visible firming and a return to natural radiance. The NMN and multi-peptide complex worked together to support skin structure and smooth the appearance of fine lines over 60 days.',
    before: `${STORE}/sweenie-day0-_60-1_-Before.jpg`,
    after: `${STORE}/sweenie-day0-_60-1_-After.jpg`,
  },
  {
    n: 2,
    age: 42,
    claim: 'Eye Area + Fine Lines',
    desc: 'Fine lines around the eye area visibly softened. The EGF Complex and multi-peptide complex worked together to support cellular renewal and restore a smoother, more youthful appearance over 60 days.',
    before: `${STORE}/SHANI-day0-_60-1_-2-BEFORE.jpg`,
    after: `${STORE}/SHANI-day0-_60-1_-2-AFTER.jpg`,
  },
  {
    n: 3,
    age: 65,
    claim: 'Pores + Skin Texture',
    desc: 'Pore appearance visibly refined and skin texture dramatically smoothed. The combination of EGF Complex, ancient botanicals, and 4D Hyaluronic Acid worked in layers to resurface and renew over 60 days.',
    before: `${STORE}/Samra-day0-_60-1-BEFORE-1.jpg`,
    after: `${STORE}/Samra-day0-_60-1-AFTER-1.jpg`,
  },
  {
    n: 4,
    age: 68,
    claim: 'Loss of Firmness + Deep Lines',
    desc: 'Skin appeared denser and more resilient. Deep lines softened and firmness visibly improved. The NMN, Resveratrol, and multi-peptide complex delivered lasting structural support that built over 60 days.',
    before: `${STORE}/Susan-DAY-1-BEFORE.jpg`,
    after: `${STORE}/Susan-DAY-30-AFTER.jpg`,
  },
  {
    n: 5,
    age: 66,
    claim: 'Dark Spots + Skin Clarity',
    desc: 'Dark spots visibly faded and overall skin clarity dramatically improved. Niacinamide, EGF Complex, and ancient Mesopotamian botanicals worked together to brighten, protect, and renew over 60 days.',
    before: `${STORE}/ELLA-B_A-S-N2-BEFORE.jpg`,
    after: `${STORE}/ELLA-B_A-S-N2-AFTER.jpg`,
  },
];

export const resultsCopy = {
  eyebrow: 'Drag to compare',
  title: 'Real People. Real Results.',
  body: 'Each participant followed the same morning and night protocol for 60 consecutive days with no other skincare changes. Drag the slider to reveal the transformation.',
};

/* The 3-Step Ritual */
export const ritualSteps = [
  { step: 'PM', title: 'Modern Miracle', note: 'Cellular renewal, overnight', image: `${CDN}/Black_MGF_color_bkgd.jpg`, handle: 'modern-miracle-egf-multi-peptide-complex-active-probiotic-night-serum' },
  { step: 'AM', title: 'Eternal Beauty', note: 'Protection & refinement', image: `${CDN}/White_Niacinamide_color_bkgd.jpg`, handle: 'eternal-beauty-niacinamide-multi-peptide-complex-day-serum' },
  { step: 'AM + PM', title: 'Intense Restore', note: 'Barrier strength', image: `${CDN}/IntenseRestore-MAIN.jpg`, handle: 'intense-restore-nmn-resveratrol-ge-cream-skin-longevity', internal: '/products/intense-restore' },
];

/* The Science of Staying Vital — four pillars */
export const pillars = [
  { k: '01', t: 'Cellular Energy & Renewal', d: 'NMN, peptides and niacinamide fuel mitochondrial function and renewal.' },
  { k: '02', t: 'Barrier Strength & Hydration', d: 'Multi-weight hyaluronic acid and niacinamide reinforce a resilient barrier.' },
  { k: '03', t: 'Antioxidant Protection', d: 'Resveratrol, CoQ10, vitamin C and botanicals defend against oxidative stress.' },
  { k: '04', t: 'Inflammation Balance', d: 'Black seed, panthenol and dragon fruit calm and rebalance the skin.' },
];

/* The full line — six formulas, one ritual. `hover` is the packaging shot
   that crossfades in on hover (image [1] from each live product). */
export const line = [
  { title: 'Intense Restore', sub: 'NMN + Resveratrol', price: 146, image: `${CDN}/IntenseRestore-MAIN.jpg`, hover: `${CDN}/INTENSE_RESTPRE_CREAM_BOX-square-light_94da34e9-d2cc-47c5-989f-d6dc6f2457ea.jpg`, href: '/products/intense-restore' },
  { title: 'Modern Miracle', sub: 'Multi-Growth Factor + Snail', price: 95, image: `${CDN}/Black_MGF_color_bkgd.jpg`, hover: `${CDN}/Black_MGF_bottle_packaging.jpg`, href: '/products/intense-restore' },
  { title: 'Eternal Beauty', sub: 'Niacinamide + Multi-Peptide', price: 87, image: `${CDN}/White_Niacinamide_color_bkgd.jpg`, hover: `${CDN}/White_Niacinamide_bottle_packaging.jpg`, href: '/products/intense-restore' },
  { title: 'Pure Vitality', sub: 'CoQ10 + Multi-Peptide', price: 65, image: `${CDN}/coq10_2.5.26.jpg`, hover: `${CDN}/COQ10_Bottle_Packaging.jpg`, href: '/products/intense-restore' },
  { title: 'Glowing Essence', sub: 'Vitamin C + Multi-Peptide', price: 65, image: `${CDN}/VitaminC_Bottle_color_bkgd.jpg`, hover: `${CDN}/VitaminC_Bottle_Packaging.jpg`, href: '/products/intense-restore' },
  { title: 'Hydro Reviving', sub: '4D Hyaluronic Acid', price: 65, image: `${CDN}/Hyualoronic_Acid_Bottle_color_bkgd.jpg`, hover: `${CDN}/Hyualoronic_Acid_Bottle_Packaging.jpg`, href: '/products/intense-restore' },
];

/* The Science of Staying Vital — brand-story split (verbatim live copy) */
export const science = {
  title: 'The Science of\nStaying Vital',
  body: 'GŌ Beauty is a high-performance skincare brand built on the science of Skin Longevity. Our formulas are powered by clinically proven actives that go beyond surface-level results, repairing skin, restoring radiance, and supporting long-term skin health from within. We believe the future of beauty is not about correcting what time takes. It is about protecting what time gradually weakens. This is modern skincare for those who want to stay vital — not just look younger.',
  cta: 'Explore the System',
  href: '#line',
  image: `${STORE}/ChatGPT_Image_Jun_5_2026_01_59_27_PM.png`,
};

/* Trust badges (live illustrated badge assets) */
export const badges = [
  { src: `${STORE}/icons-gluten_380x.jpg`, alt: 'Gluten free' },
  { src: `${STORE}/icons-vegan_380x.jpg`, alt: 'Vegan friendly' },
  { src: `${STORE}/icons-sustaiable_380x.jpg`, alt: 'Sustainable packaging' },
  { src: `${STORE}/icons-cruelty_380x.jpg`, alt: 'Cruelty free' },
  { src: `${STORE}/icons-toxin_380x.jpg`, alt: 'No toxic ingredients' },
  { src: `${STORE}/icons-dematologist_380x.jpg`, alt: 'Dermatologist tested' },
];

/* Closing callout — two auto-rotating slides (text left, editorial image right) */
export const callout = [
  {
    headline: 'Six Formulas.\nOne Ritual.',
    body: 'Six high-performance clinical formulas, each targeting a different pathway of skin aging, all built for Skin Longevity.',
    cta: 'Discover the Full Line',
    href: '#line',
    image: `${STORE}/Banner-2-6-Rituals-Newjpg.jpg`,
  },
  {
    headline: 'Not Anti-Aging.\nPro-Living.',
    body: 'Skin Longevity science. A cellular approach, not a surface fix. Results you see. Softness you feel.',
    cta: 'Start Your Ritual',
    href: '/products/intense-restore',
    image: `${STORE}/New_banner3.jpg`,
  },
];

/* @GŌBEAUTY feed strip — continuous marquee.
   NOTE: the live IG photos load from a client-side Instagram app and aren't in
   the page source, so these are GŌ's own editorial / product / texture assets.
   Swap for a real Instagram export when available. */
export const instagram = [
  `${STORE}/New_banner3.jpg`,
  `${STORE}/ChatGPT_Image_Jun_5_2026_01_59_27_PM.png`,
  `${CDN}/Black_MGF_crystals.jpg`,
  `${CDN}/VitaminC_crystals.jpg`,
  `${CDN}/COQ10_crystals.jpg`,
  `${CDN}/Hyualoronic_Acid_crystals.jpg`,
  `${CDN}/Black_MGF_bottle_packaging.jpg`,
  `${CDN}/VitaminC_Bottle_Packaging.jpg`,
  `${CDN}/IntenseRestore-MAIN.jpg`,
  `${STORE}/Brand_banner-flower-petal-nerrow.jpg`,
];

/* Primary nav (with the dropdowns the live header carries) */
export const nav = [
  { label: 'Shop', items: ['Shop All', 'Curated Sets', 'Shop by Skin Concern'] },
  { label: 'Skin Longevity', items: ['Real Results', 'What is Skin Longevity', 'FAQ', 'The System'] },
  { label: 'The Ingredients', items: ['Longevity Biology', 'Heritage Botanicals'] },
  { label: 'The Brand', items: ['Our Story', 'Our Founder', 'Product Promise', 'Blog'] },
  { label: 'GŌ SkinScore', items: [], href: '/skinscore' },
];
