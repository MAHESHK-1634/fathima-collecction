import { useMemo } from 'react';
import { useCart } from '../../context/CartContext';
import { productService } from '../../services/productService';
import HeroSlider from '../../components/home/HeroSlider';
import TrustBar from '../../components/home/TrustBar';
import ShopByCategory from '../../components/home/ShopByCategory';
import FlashOffers from '../../components/home/FlashOffers';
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
  const trendingProducts = useMemo(() => productService.getTrendingProducts(), []);
  const bestSellers = useMemo(() => productService.getBestSellers(), []);
  const recommendedProducts = useMemo(() => productService.getRecommendedProducts(), []);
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

      {/* 4. Flash Offers */}
      <FlashOffers />

      {/* 5. New Arrivals (Signature Asymmetric Grid) */}
      <NewArrivalsSection products={newArrivals} />

      {/* 6. Trending Products */}
      <ProductCarousel
        eyebrow="Most Loved Right Now"
        title="Trending Styles"
        subtitle="Festive favourites and statement silhouettes our shoppers are adding to bag today."
        viewAllTo="/products?filter=trending"
        viewAllLabel="Explore Trending"
        products={trendingProducts}
        bgClass="bg-white/60 border-y border-[#EFE2D5]"
      />

      {/* 7. Best Sellers */}
      <ProductCarousel
        eyebrow="Customer Favourites"
        title="Best Sellers"
        subtitle="Handcrafted heritage sarees and signature Anarkalis with 4.8+ star ratings."
        viewAllTo="/products?sort=popular"
        viewAllLabel="Shop Best Sellers"
        products={bestSellers}
      />

      {/* 8. Promotional Banner + Social Proof */}
      <PromoBanner />

      {/* 9. Recommended Products */}
      <ProductCarousel
        eyebrow="Curated For You"
        title="Recommended Styles"
        subtitle="Handpicked pairings of sarees, co-ords, and festive dresses tailored to your taste."
        viewAllTo="/products"
        viewAllLabel="View Collection"
        products={recommendedProducts}
      />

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
