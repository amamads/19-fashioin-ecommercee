import Categories from '@/features/home/components/Categories';
import Hero from '@/features/home/components/Hero';
import DiscountProducts from '@/features/home/components/DiscountProducts';
import WhyUsSection from '@/features/home/components/WhyUsSection';
import Footer from '@/shared/components/Footer';
import LayoutContainer from '@/shared/components/LayoutContainer';
import Navbar from '@/shared/components/Navbar';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <LayoutContainer className="space-y-12 py-8 sm:space-y-16 lg:space-y-20 lg:py-12">
        {/* <Hero />
        <Categories />
        <DiscountProducts /> */}
        <WhyUsSection />
      </LayoutContainer>
      <Footer />
    </>
  );
}
