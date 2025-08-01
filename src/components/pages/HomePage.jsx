import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroCarousel from '@/components/ui/HeroCarousel';
import CategorySection from '@/components/sections/CategorySection';
import NewArrivalsSection from '@/components/sections/NewArrivalsSection';
import SummerCollectionSection from '@/components/sections/SummerCollectionSection';
import BestsellersSection from '@/components/sections/BestsellersSection';
import InstagramFeedSection from '@/components/sections/InstagramFeedSection';
import WhatsAppButton from '@/components/ui/WhatsAppButton';
import { instagramFeed } from '@/constants/data';

const HomePage = ({ heroSlides, categories, summerCollection, newArrivals }) => {
  return (
    <main className="min-h-screen">
      <Header />
      <section className="pt-16">
        {heroSlides?.length > 0 && <HeroCarousel slides={heroSlides} />}
      </section>
      {categories?.length > 0 && <CategorySection categories={categories} />}
      <NewArrivalsSection products={newArrivals} />
      {summerCollection && <SummerCollectionSection collection={summerCollection} />}
      <BestsellersSection />
      <InstagramFeedSection data={instagramFeed} />
      <Footer />
      <WhatsAppButton />
    </main>
  );
};

export default HomePage;