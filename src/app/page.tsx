import Hero from '@/components/Hero';
import ProductsSection from '@/components/ProductsSection';
import NewsSection from '@/components/NewsSection';
import StatsSection from '@/components/StatsSection';
import PartnersSection from '@/components/PartnersSection';

export default function Home() {
  return (
    <>
      <Hero />
      <StatsSection />
      <ProductsSection />
      <PartnersSection />
      <NewsSection />
    </>
  );
}
