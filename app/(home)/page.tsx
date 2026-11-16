import Categories from '@/features/home/components/Catgories';
import Hero from '@/features/home/components/Hero';
import SaleProducts from '@/features/home/components/SaleProducts';
import WhyUsSection from '@/features/home/components/WhyUsSection';
import Footer from '@/shared/components/Footer';
import Navbar from '@/shared/components/Navbar';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <div className="py-8 space-y-16">
        <Hero />
        <Categories />
        <SaleProducts />
        <WhyUsSection />
        {/* <Comments /> */}
      </div>
      <Footer />
    </>
  );
}
