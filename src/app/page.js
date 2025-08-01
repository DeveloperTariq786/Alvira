import HomePage from '@/components/pages/HomePage';
import { fetchPromotions, fetchCategories, fetchSummerCollection, fetchNewArrivalsProducts } from '@/utils/api';

export default async function Home() {
  const [heroSlides, categories, summerCollection, newArrivals] = await Promise.all([
    fetchPromotions(),
    fetchCategories(),
    fetchSummerCollection(),
    fetchNewArrivalsProducts(),
  ]);

  return <HomePage heroSlides={heroSlides} categories={categories} summerCollection={summerCollection} newArrivals={newArrivals} />;
}
