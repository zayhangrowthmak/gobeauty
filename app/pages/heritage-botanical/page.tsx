import type { Metadata } from 'next';
import IngredientPage from '@/components/ingredients/IngredientPage';
import { heritageBotanicals } from '@/lib/ingredients';

export const metadata: Metadata = {
  title: 'Heritage Botanicals — Ancient Wisdom, Modern Science | GŌ Beauty',
  description: heritageBotanicals.intro,
};

export default function HeritageBotanicalPage() {
  return <IngredientPage data={heritageBotanicals} />;
}
