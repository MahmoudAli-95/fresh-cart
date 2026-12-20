import CategoriesSlider from "@/components/home/CategoriesSlider/CategoriesSlider";
import FeaturesStrip from "@/components/home/FeaturesStrip/FeaturesStrip";
import MainSlider from "@/components/home/MainSlider/MainSlider";
import NewsletterAndAppBanner from "@/components/home/NewsletterAndAppBanner/NewsletterAndAppBanner";
import Products from "@/components/home/Products/Products";
import PromoBanners from "@/components/home/PromoBanners/PromoBanners";

export default function Home() {
  return (
    <>
      {/* Main slider */}
      <MainSlider />
      {/* Features Strip */}
      <FeaturesStrip />
      {/* Categories slider */}
      <CategoriesSlider />
      {/* PromoBanners */}
      <PromoBanners />
      {/* Products */}
      <Products />
      {/* NewsletterAndAppBanner */}
      <NewsletterAndAppBanner />
      {/* Features Strip */}
      <FeaturesStrip />
    </>
  );
}
