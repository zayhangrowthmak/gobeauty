/* ============================================================
   Ingredient encyclopedia data — pulled verbatim from the live
   /pages/longevity-biology and /pages/heritage-botanical pages.
   Images mapped to the live ordered assets.
   ============================================================ */

const S = 'https://www.thegobeauty.com/cdn/shop/files';

export type Ingredient = { name: string; desc: string; image?: string };
export type IngredientPageData = {
  slug: string;
  title: string;
  subtitle: string;
  intro: string;
  hero: string;
  items: Ingredient[];
};

export const longevityBiology: IngredientPageData = {
  slug: 'longevity-biology',
  title: 'The Longevity Biology',
  subtitle: 'Clinically Studied Ingredients, Backed by Science',
  intro:
    'Every GŌ Beauty formula is built on a foundation of clinically validated biotech actives and ancient Mesopotamian botanicals — ingredients that work at the cellular level to support skin longevity from the inside out.',
  hero: `${S}/longevity-biology2_4f3c4af6-a7dc-4bdd-81c3-9b2971d911ad.jpg`,
  items: [
    { name: 'NMN (Nicotinamide Mononucleotide)', image: `${S}/nmn.jpg`, desc: 'Boosts NAD+ levels to support cellular energy production, activates sirtuins — proteins associated with longevity and DNA repair, supports mitochondrial function and skin cell renewal.' },
    { name: 'Resveratrol', image: `${S}/fruits_copy.jpg`, desc: 'Activates sirtuin pathways linked to cellular longevity, powerful antioxidant that neutralizes free radical damage, supports DNA repair and healthy inflammatory balance.' },
    { name: 'EGF, rh-Oligopeptide-1', image: `${S}/egf.jpg`, desc: 'Reduces the appearance of wrinkles and dark spots, helps to revitalize, hydrate, and brighten skin, helps soothe irritation, increases collagen and elastin.' },
    { name: 'sh-Polypeptide-7', image: `${S}/Oil_drops.jpg`, desc: 'Provides beautifully fresh and revived skin, anti-aging and collagen signaling, increases collagen and elastin production.' },
    { name: 'Palmitoyl Oligopeptide', image: `${S}/shutterstock_1542190922.jpg`, desc: 'May help reduce wrinkles and sagging skin, helps reduce redness and skin inflammation.' },
    { name: 'Lactobacillus Ferment Lysate Filtrate', image: `${S}/probiotics.jpg`, desc: 'Keeps the microbiome in balance while increasing skin tone and elasticity, minimizes wrinkles and provides deep hydration, helps reduce redness and irritation.' },
    { name: 'Niacinamide', image: `${S}/Niacinamide_2jpg.jpg`, desc: 'Boosts collagen production, improves skin texture, smoothness, fine lines and wrinkles, brightens and fades hyperpigmentation.' },
    { name: 'Triple Hydrolyzed Hyaluronic Acid', image: `${S}/ha2.jpg`, desc: 'Increases moisture and provides intense hydration, protection from environmental aggressors, provides instant plumping and firming effect, reduces the appearance of fine lines and wrinkles.' },
    { name: 'Sodium Hyaluronate', image: `${S}/Screen_Shot_2022-02-26_at_3.05.13_PM.png`, desc: 'Moisturizes the skin deeply, reduces dry skin and appearance of wrinkles and fine lines, soothes skin inflammation and heals wounds.' },
    { name: 'Sodium Acetylated Hyaluronate (Super Hyaluronic Acid)', image: `${S}/science_0fce4f95-739c-408b-9a24-64d368faf9f4.jpg`, desc: 'Adheres firmly to skin surface even after washing, provides long-lasting moisturizing and softening, keeps skin moisturized for 12 hours.' },
    { name: 'Panthenol', image: `${S}/Retinyl_Palmitate.jpg`, desc: 'Deeply hydrating with humectant and emollient properties, fortifies the skin barrier to retain moisture, anti-inflammatory for redness and irritated skin.' },
    { name: 'Hydrolyzed Collagen', image: `${S}/hydrolized_Collagen.jpg`, desc: 'Helps decrease the visibility of fine lines and wrinkles, assists structural bonds in the epidermis, collagen and elastin.' },
    { name: 'Vitamin C, Sodium Ascorbyl Phosphate', image: `${S}/SCIENCE1_b0e5b812-48db-4e6a-a844-4a301363ec39.jpg`, desc: 'Antioxidant brightening for dull skin tone, smooths wrinkles and visibly firms skin, reduces discolorations and hyperpigmentation.' },
    { name: 'Adenosine', image: `${S}/Adenosine.jpg`, desc: "Decreases the appearance of wrinkles and crow's feet, energizes the skin's surface and improves smoothness, promotes collagen synthesis for a more youthful complexion." },
    { name: 'Hyaluronic Acid', image: `${S}/hyaluronic-acid.jpg`, desc: "Deeply hydrates and helps restore skin's barrier, visibly plumps and firms, calming, soothing and reduces visible redness, reduces loss of elasticity and sagging skin." },
    { name: 'Q10 (Coenzyme Q10)', image: `${S}/COQ10_818f09f3-b5aa-4bd7-8f99-613b88b2d2f4.jpg`, desc: 'Superfood antioxidant that protects from environmental stressors, energizes the skin and helps retain moisture, helps even out skin tone and reduce dullness, tightens and firms skin.' },
  ],
};

export const heritageBotanicals: IngredientPageData = {
  slug: 'heritage-botanical',
  title: 'Heritage Botanicals',
  subtitle: 'Ancient Wisdom, Modern Science',
  intro:
    'Heritage botanicals drawn from thousands of years of ritual — ancient Mesopotamian and Mediterranean plants prized across cultures and centuries, now paired with modern science to nourish, soothe, and protect the skin.',
  hero: `${S}/Heritage_Botanicals.jpg`,
  items: [
    { name: 'Black Seed Oil', image: `${S}/black_seed.jpg`, desc: 'Black seed oil contains thymoquinone, which may support weight management, improve certain skin conditions, and help with wound healing.' },
    { name: 'Saffron Flower Extract', image: `${S}/Saffron_Flower_Extract.webp`, desc: 'Saffron has anti-inflammatory properties that can soothe irritated and reddened skin, making it useful for alleviating redness and skin inflammation.' },
    { name: 'Chamomilla Extract', image: `${S}/Chamomilla_Extract.jpg`, desc: "Chamomile's anti-inflammatory properties help reduce inflammation, calm irritated skin, and treat acne." },
    { name: 'Pomegranate Fruit', image: `${S}/pom.jpg`, desc: 'Pomegranates are a powerhouse of skin-loving nutrients rich in antioxidants like ellagic acid and vitamin C.' },
    { name: 'Saffron Flower', image: `${S}/saffron_flower.webp`, desc: "Derived from the delicate crocus flower, saffron is more than just a spice — it's a golden thread of luxury woven into culinary and medicinal traditions for centuries." },
    { name: 'Dragon Fruit', desc: 'A vibrant spectacle of fuchsia and green, the dragon fruit offers a wealth of nutritional benefits.' },
    { name: 'Rosa Canina (Rosehip) Fruit', image: `${S}/Rosa_Canina_Rosehip_Fruit.jpg`, desc: 'The humble rosehip is a treasure trove of natural goodness with a concentration of vitamin C surpassing even that of oranges.' },
    { name: 'Sunflower Seed', image: `${S}/sunflower_seeds.jpg`, desc: 'The sunflower yields more than just a cheerful bloom with seeds packed with healthy fats, vitamins, and minerals.' },
    { name: 'Babassu Seed', image: `${S}/Babassu_Seed.webp`, desc: 'Extracted from the seeds of the babassu palm fruit, babassu oil is a versatile ingredient prized for its moisturizing and soothing properties.' },
    { name: 'Portulaca Oleracea Extract', image: `${S}/shutterstock_705217384.jpg`, desc: 'One of the best kept skincare secrets, Portulaca Oleracea Extract provides a multitude of benefits to your complexion.' },
    { name: 'Rosemary Leaf', image: `${S}/rosemary-spirtual-meaning-properties.jpg`, desc: 'The fragrant leaves of the rosemary plant, rich in antioxidants and anti-inflammatory compounds, offer a range of health benefits.' },
    { name: 'Camellia Sinensis', image: `${S}/Camellia_Sinensis.png`, desc: "From the verdant hills of Asia, the leaves of the Camellia sinensis plant have been transformed into one of the world's most beloved beverages: tea." },
    { name: 'Centella Asiatica Leaf Extract', image: `${S}/Centenil.jpg`, desc: 'Centella Asiatica or Gotu Kola has been a staple ingredient in folk medicine for hundreds of years.' },
    { name: 'Aloe Barbadensis Leaf Juice', image: `${S}/Alovera.jpg`, desc: 'Aloe vera is full of vitamins, fatty acids, and amino acids making it packed with skin-saving nutrients.' },
    { name: 'Arbutin, Billberry Extract', image: `${S}/shutterstock_705340351.jpg`, desc: 'Arbutin is extracted from the bearberry plant and has a huge role in diminishing the appearance of hyperpigmentation.' },
    { name: 'Tremella Fuciformis (Mushrooms) Extract', image: `${S}/Tremella_Fuciformis.jpg`, desc: 'Tremella is a super hydrating skincare ingredient that can increase the amount of hyaluronic acid in the body.' },
    { name: 'Allantoin', image: `${S}/shutterstock_1966365286.jpg`, desc: 'Traditionally found in Asia and Europe, Allantoin has been used medicinally for centuries to heal minor rashes and wounds.' },
    { name: 'Snail Secretion Filtrate', image: `${S}/Snail.jpg`, desc: 'Snail Mucin is commonly used in K-Beauty for its highly hydrating properties.' },
    { name: 'Olea Europaea (Olive) Leaf Extract', image: `${S}/shutterstock_740115037.jpg`, desc: 'Olive Leaf extract is known for its anti-inflammatory and healing properties.' },
    { name: 'Argan Oil (Argania Spinosa)', image: `${S}/close-up-shot_430x_2f7e3e73-1d44-4db8-81c1-a804cafe3456.jpg`, desc: 'Extracted from the kernels of the Moroccan argan tree, argan oil has been used for centuries as a beauty secret across North Africa and the Middle East.' },
    { name: 'Grape Seed Oil (Vitis Vinifera)', image: `${S}/larger-graps-and-a-lot-of-seeds-and-oil-adn-grape-leaves_430x_1c7d7d99-e492-45ef-a324-4abf465ad6ac.jpg`, desc: 'A byproduct of winemaking, grape seed oil is a lightweight yet deeply nourishing oil packed with linoleic acid, vitamin E, and powerful antioxidants.' },
    { name: 'Lavender (Lavandula Angustifolia)', image: `${S}/close-up-lavender-lavandula-angustifolia_430x_0264c5f2-7707-461e-8e17-76f4028d3d52.jpg`, desc: 'One of the most beloved botanicals in history, lavender has been used across Mediterranean and Mesopotamian cultures for thousands of years.' },
    { name: 'Bergamot (Citrus Aurantium Bergamia)', image: `${S}/realistic-image-of-bergamot-citrus-aurantium-bergamia_430x_5b0f7174-d4ce-48dd-8719-8b61d4277f7d.jpg`, desc: 'Native to the Mediterranean and prized since ancient times, bergamot is a fragrant citrus fruit whose extract offers remarkable skin benefits.' },
    { name: 'Grapefruit (Citrus Paradisi)', image: `${S}/realistic-image-of-grapefruit-citrus-paradisi_430x_2a510899-e9bb-4572-b656-facdd6ef10e2.jpg`, desc: 'Bursting with vitamin C, antioxidants, and natural enzymes, grapefruit extract is a powerhouse ingredient for brightening and revitalizing the skin.' },
    { name: 'Orange Peel (Citrus Aurantium Dulcis)', image: `${S}/realistic-image-of-orange-peel-citrus-aurantium-dulcis_430x_f2483716-9d31-4a50-a74a-c4de9403ed42.jpg`, desc: 'Orange peel extract, derived from the outer skin of the sweet orange, is extraordinarily rich in vitamin C, flavonoids, and volatile aromatic compounds.' },
  ],
};
