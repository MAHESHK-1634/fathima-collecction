import { useMemo } from 'react';
import { useCart } from '../../context/CartContext';
import { productService } from '../../services/productService';
import HeroSlider from '../../components/home/HeroSlider';
import TrustBar from '../../components/home/TrustBar';
import ShopByCategory from '../../components/home/ShopByCategory';
import SpecialOfferSection from '../../components/home/SpecialOfferSection';
import NewArrivalsSection from '../../components/home/NewArrivalsSection';
import ProductCarousel from '../../components/home/ProductCarousel';
import PromoBanner from '../../components/home/PromoBanner';
import CustomerReviewsSection from '../../components/home/CustomerReviewsSection';
import CustomerPhotoGallery from '../../components/home/CustomerPhotoGallery';
import InstagramGallery from '../../components/home/InstagramGallery';
import NewsletterAndWhatsApp from '../../components/home/NewsletterAndWhatsApp';

export default function HomePage() {
  const { recentlyViewedIds } = useCart();

  const newArrivals = useMemo(() => productService.getNewArrivals(), []);
  const bestSellers = useMemo(() => productService.getBestSellers(), []);
  const recentlyViewed = useMemo(
    () => productService.getProductsByIds(recentlyViewedIds),
    [recentlyViewedIds]
  );

  return (
    <div>
      {/* 1. Premium Hero Slider */}
      <HeroSlider />

      {/* 2. Trust Benefits Bar */}
      <TrustBar />

      {/* 3. Shop by Category */}
      <ShopByCategory />

      {/* 3.5 Special Offers (Under ₹799 & ₹999) */}
      <SpecialOfferSection />

      {/* 4. New Arrivals (Signature Asymmetric Grid) */}
      <NewArrivalsSection products={newArrivals} />

      {/* 6. Best Sellers */}
      <ProductCarousel
        eyebrow="Customer Favourites"
        title="Best Sellers"
        subtitle="Handcrafted heritage sarees and signature Anarkalis with 4.8+ star ratings."
        viewAllTo="/products?sort=popular"
        viewAllLabel="Shop Best Sellers"
        products={bestSellers}
        bgClass="bg-white/60 border-y border-[#EFE2D5]"
      />

      {/* 8. Promotional Banner + Social Proof */}
      <PromoBanner />

      {/* 10. Recently Viewed Products */}
      {recentlyViewed.length > 0 && (
        <ProductCarousel
          eyebrow="Continue Browsing"
          title="Recently Viewed"
          viewAllTo="/products"
          viewAllLabel="All Styles"
          products={recentlyViewed}
          bgClass="bg-[#FDF3EA]"
        />
      )}

      {/* 11. Customer Reviews */}
      <CustomerReviewsSection />

      {/* 12. Customer Photo Gallery */}
      <CustomerPhotoGallery />

      {/* 13. Instagram-Style Gallery */}
      <InstagramGallery />

      {/* 14 & 15. Newsletter Subscription & WhatsApp Support Banner */}
      <NewsletterAndWhatsApp />
    </div>
  );
}
