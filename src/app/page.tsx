
import HeroSlider from "@/components/tempalte/HeroSlider";
import Navbar from "./../components/global/navbar/index";
import Features from "@/components/home/Features";
import ProductCategories from "@/components/home/ProductCategories";
import HotCupsBanner from "@/components/home/HotCupBanner";
import BestProductsSection from "@/components/home/BestProducts";
import SustainablePromises from "@/components/home/SustainablePromises";
import ProductOffer from "@/components/home/ProductOffer";
import RetailPresence from "@/components/home/RetailPresence";
import PalmLeafBanner from "@/components/home/PalmLeafBanner";
import CompostableProducts from "@/components/home/CompostableProducts";
import WhyEcoSoul from "@/components/home/WhyEcolveSection";
import Footer from "@/components/home/Footer";

export default function Home() {
  return (
    <>
      {/* <Navbar /> */}
      <HeroSlider />
      <Features />
      <ProductCategories />
      {/* <HotCupsBanner /> */}
      <BestProductsSection />
      <SustainablePromises />
      <ProductOffer />
      {/* <RetailPresence /> */}
      <PalmLeafBanner />
      <CompostableProducts />
      <WhyEcoSoul />
      {/* <Footer /> */}
    </>
  );
}
