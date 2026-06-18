import type { Metadata } from 'next';
import IngredientPage from '@/components/ingredients/IngredientPage';
import { longevityBiology } from '@/lib/ingredients';

export const metadata: Metadata = {
  title: 'The Longevity Biology — Clinically Studied Ingredients | GŌ Beauty',
  description: longevityBiology.intro,
};

export default function LongevityBiologyPage() {
  return <IngredientPage data={longevityBiology} />;
}
