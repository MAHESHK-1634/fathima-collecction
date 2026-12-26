import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Star,
  Ruler,
  ShoppingBag,
  Zap,
  MessageCircle,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { BRAND_CONFIG } from '../../styles/designTokens';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { formatPrice } from '../../utils/formatPrice';
import Breadcrumbs from '../../components/common/Breadcrumbs';
import WishlistButton from '../../components/common/WishlistButton';
import QuantityStepper from '../../components/common/QuantityStepper';
import SizeGuideModal from '../../components/products/SizeGuideModal';
import ProductReviewsBlock from '../../components/products/ProductReviewsBlock';
import ProductCarousel from '../../components/home/ProductCarousel';
import EmptyState from '../../components/common/EmptyState';

export default function ProductDetailsPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addToCart, trackRecentlyViewed } = useCart();
  const { showToast } = useToast();

  const product = useMemo(() => PRODUCTS.find((p) => p.slug === slug) || null, [slug]);

  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [activeImage, setActiveImage] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxZoom, setLightboxZoom] = useState(1);
  const [mobileSlide, setMobileSlide] = useState(0);
  const [mobileSizeSheetOpen, setMobileSizeSheetOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const zoomScrollRef = useRef(null);
  const dragRef = useRef({ active: false, moved: false, startX: 0, startY: 0, sl: 0, st: 0 });

  useEffect(() => {
    if (!product) return;
    trackRecentlyViewed(product.id);
    const defaultColor = product.colors?.[0]?.name || 'Default';
    const firstAvailableSize =
      product.sizes.find((sz) => (product.variantStock?.[`${sz}-${defaultColor}`] ?? 1) > 0) ||
      product.sizes[0];
    setSelectedColor(defaultColor);
    setSelectedSize(firstAvailableSize);
    setActiveImage(product.colors?.[0]?.image || product.images[0]);
    setQuantity(1);
    setLightboxOpen(false);
    setLightboxZoom(1);
    setMobileSizeSheetOpen(false);
  }, [product]);

  const galleryImages = useMemo(() => {
    if (!product) return [];
    const colorImgs = product.colors?.map((c) => c.image).filter(Boolean) || [];
    return Array.from(new Set([...colorImgs, ...product.images]));
  }, [product]);

  useEffect(() => {
    if (!lightboxOpen || galleryImages.length === 0) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
        setLightboxZoom(1);
      } else if (e.key === 'ArrowRight') {
        setLightboxZoom(1);
        setActiveImage((curr) => {
          const idx = galleryImages.indexOf(curr);
          return galleryImages[(idx + 1) % galleryImages.length];
        });
      } else if (e.key === 'ArrowLeft') {
        setLightboxZoom(1);
        setActiveImage((curr) => {
          const idx = galleryImages.indexOf(curr);
          return galleryImages[(idx - 1 + galleryImages.length) % galleryImages.length];
        });
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxOpen, galleryImages]);

  if (!product) {
    return (
      <div className="py-16 px-4">
        <EmptyState
          icon={ShoppingBag}
          title="Style Not Found"
          description="This garment may have moved or sold out. Explore our current festive arrivals."
          actionLabel="Explore All Styles"
          actionTo="/products"
        />
      </div>
    );
  }

  const currentComboStock =
    product.variantStock?.[`${selectedSize}-${selectedColor}`] ?? (product.inStock ? 5 : 0);

  const handleSelectColor = (colorObj) => {
    setSelectedColor(colorObj.name);
    if (colorObj.image) setActiveImage(colorObj.image);
    // Ensure selected size is valid for the new colour
    if ((product.variantStock?.[`${selectedSize}-${colorObj.name}`] ?? 0) === 0) {
      const alt = product.sizes.find(
        (sz) => (product.variantStock?.[`${sz}-${colorObj.name}`] ?? 0) > 0
      );
      if (alt) setSelectedSize(alt);
    }
  };

  const handleAddToCart = () => {
    if (currentComboStock <= 0) {
      showToast('Selected size & colour combination is currently out of stock.', 'error');
      return;
    }
    addToCart(product, { size: selectedSize, color: selectedColor, quantity });
    showToast(`Added ${product.name} (${selectedSize}) to Bag`, 'success');
  };

  const handleBuyNow = () => {
    if (currentComboStock <= 0) {
      showToast('Selected size & colour combination is currently out of stock.', 'error');
      return;
    }
    addToCart(product, { size: selectedSize, color: selectedColor, quantity });
    navigate('/checkout');
  };

  const whatsappUrl = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hello Fathima Ladis Collection! I'd like to order "${product.name}" (SKU: ${product.sku}, Size: ${selectedSize}, Colour: ${selectedColor}, Price: ${formatPrice(
      product.price
    )}).`
  )}`;

  const sameCategory = PRODUCTS.filter(
    (p) => p.categorySlug === product.categorySlug && p.id !== product.id
  );
  const complementary = PRODUCTS.filter(
    (p) => p.categorySlug !== product.categorySlug && p.id !== product.id
  );
  const relatedProducts = [...sameCategory, ...complementary].slice(0, 8);

  return (
    <div className="pt-0 pb-24 sm:py-8 lg:pb-12">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-10">
        <div className="hidden sm:block">
          <Breadcrumbs
            items={[
              { label: product.category, to: `/category/${product.categorySlug}` },
              { label: product.name },
            ]}
          />
        </div>

        {/* Main 2-Column Product Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 sm:gap-6 lg:gap-8 items-start">
          {/* Left Gallery Section */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            {/* Mobile Edge-to-Edge Swipe Gallery */}
            <div className="sm:hidden relative -mx-4 bg-[#F6DCC6]">
              <div
                onScroll={(e) => {
                  const el = e.currentTarget;
                  if (el.clientWidth > 0) {
                    setMobileSlide(Math.round(el.scrollLeft / el.clientWidth));
                  }
                }}
                className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar"
              >
                {galleryImages.map((img, i) => (
                  <button
                    key={`${img}-${i}`}
                    type="button"
                    onClick={() => {
                      setActiveImage(img);
                      setLightboxOpen(true);
                    }}
                    aria-label={`View full size photo ${i + 1} of ${product.name}`}
                    className="snap-center shrink-0 w-full aspect-[3/4] overflow-hidden relative text-left"
                  >
                    <img
                      src={img}
                      alt={`${product.name} view ${i + 1}`}
                      className={`w-full h-full object-cover ${
                        img.includes('hero-') ? 'object-[74%_top]' : product.imagePosition || 'object-top'
                      }`}
                    />
                  </button>
                ))}
              </div>

              {galleryImages.length > 1 && (
                <div className="absolute bottom-3.5 inset-x-0 flex items-center justify-center gap-1.5 pointer-events-none">
                  {galleryImages.map((_, i) => (
                    <span
                      key={i}
                      className={`h-2 rounded-full transition-all ${
                        mobileSlide === i
                          ? 'w-4 bg-white shadow-sm'
                          : 'w-2 bg-white/50 border border-black/15'
                      }`}
                    />
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  setActiveImage(galleryImages[mobileSlide] || galleryImages[0]);
                  setLightboxOpen(true);
                }}
                aria-label="Open full size product photo"
                className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-black/35 backdrop-blur-xs text-white flex items-center justify-center"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>

            {/* Desktop Main Image (Click for Full Size) */}
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`Open full size image of ${product.name}`}
              className="hidden sm:block w-full relative aspect-[3/4] rounded-[24px] overflow-hidden bg-[#F6DCC6]/60 border border-[#EFE2D5] shadow-card cursor-zoom-in group text-left"
            >
              <img
                src={activeImage || product.images[0]}
                alt={product.name}
                className={`w-full h-full object-cover ${
                  (activeImage || product.images[0])?.includes('hero-')
                    ? 'object-[74%_top]'
                    : product.imagePosition || 'object-top'
                } transition-transform duration-500 group-hover:scale-105`}
              />
              <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/95 text-xs font-semibold text-[#1C1C1C] shadow-sm group-hover:bg-[#D2622A] group-hover:text-white transition-colors">
                <Maximize2 className="w-3.5 h-3.5" />
                <span>View Full Size</span>
              </span>
            </button>
          </div>

          {/* Right Purchase Details Section */}
          <div className="lg:col-span-6">
            <div className="bg-white -mx-4 px-4 py-5 border-b border-[#EFE2D5] sm:mx-0 sm:rounded-[24px] sm:border sm:p-7 sm:shadow-soft space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#D2622A]">
                    {product.brand} • {product.subcategory}
                  </span>
                  <h1 className="font-serif text-[26px] sm:text-[40px] text-[#1C1C1C] mt-1 leading-tight">
                    {product.name}
                  </h1>
                </div>
                <WishlistButton productId={product.id} productName={product.name} />
              </div>

              {/* Rating & SKU */}
              <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FDF3EA] border border-[#EFE2D5] font-semibold text-[#1C1C1C]">
                  <Star className="w-3.5 h-3.5 fill-[#E8A317] text-[#E8A317]" />
                  {product.rating.toFixed(1)}
                </span>
                <span className="text-[#7A4A22]">{product.reviewCount} Verified Reviews</span>
                <span className="text-[#7A4A22]/50">•</span>
                <span className="text-[#7A4A22]/80">SKU: {product.sku}</span>
              </div>

              {/* Pricing */}
              <div className="flex items-baseline flex-wrap gap-3 pb-4 border-b border-[#EFE2D5]">
                <span className="font-serif text-[32px] sm:text-[42px] font-semibold text-[#1C1C1C]">
                  {formatPrice(product.price)}
                </span>
                {product.mrp > product.price && (
                  <span className="text-base sm:text-lg text-[#7A4A22]/60 line-through">
                    {formatPrice(product.mrp)}
                  </span>
                )}
                {product.discountPercentage > 0 && (
                  <span className="px-3 py-1 rounded-full bg-[#F6DCC6] text-[#D2622A] text-xs sm:text-sm font-semibold">
                    {product.discountPercentage}% OFF
                  </span>
                )}
                <span className="w-full text-xs text-[#7A4A22]/75">
                  Inclusive of all taxes
                </span>
              </div>

              {/* Alternate Product Views inside Right Box */}
              {galleryImages.length > 1 && (
                <div className="hidden sm:block space-y-2.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#7A4A22] block">
                    Style Views ({galleryImages.length})
                  </span>
                  <div className="flex flex-wrap gap-2.5">
                    {galleryImages.map((img, idx) => {
                      const isSelected = (activeImage || product.images[0]) === img;
                      return (
                        <button
                          key={`${img}-${idx}`}
                          type="button"
                          onClick={() => setActiveImage(img)}
                          className={`w-16 aspect-[3/4] rounded-xl overflow-hidden border-2 transition-all bg-[#F6DCC6] shrink-0 ${
                            isSelected
                              ? 'border-[#D2622A] ring-2 ring-[#D2622A]/20'
                              : 'border-[#EFE2D5] opacity-75 hover:opacity-100 hover:border-[#7A4A22]/50'
                          }`}
                        >
                          <img
                            src={img}
                            alt={`${product.name} view ${idx + 1}`}
                            className={`w-full h-full object-cover ${
                              img.includes('hero-')
                                ? 'object-[74%_top]'
                                : product.imagePosition || 'object-top'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Colour Swatches */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold uppercase tracking-wider text-[#7A4A22]">
                    Colour: <span className="text-[#1C1C1C]">{selectedColor}</span>
                  </span>
                </div>
                <div className="flex flex-wrap gap-3">
                  {product.colors.map((color) => {
                    const active = selectedColor === color.name;
                    return (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => handleSelectColor(color)}
                        aria-label={`Select colour ${color.name}`}
                        aria-pressed={active}
                        className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full border-2 text-xs sm:text-sm font-medium transition-all min-h-[44px] ${
                          active
                            ? 'border-[#D2622A] bg-[#FDF3EA] text-[#1C1C1C] shadow-xs'
                            : 'border-[#EFE2D5] bg-white text-[#7A4A22] hover:border-[#7A4A22]'
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded-full border border-black/15"
                          style={{ backgroundColor: color.hex }}
                        />
                        <span>{color.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Size Selector */}
              <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#7A4A22]">
                    Select Size: <span className="text-[#D2622A]">{selectedSize}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setSizeGuideOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FDF3EA] border border-[#EFE2D5] hover:border-[#D2622A] text-xs font-semibold text-[#D2622A] transition-colors"
                  >
                    <Ruler className="w-3.5 h-3.5" /> Size Guide
                  </button>
                </div>

                <div className="grid grid-cols-4 sm:flex sm:flex-wrap gap-2.5 sm:gap-3">
                  {product.sizes.map((size) => {
                    const stock = product.variantStock?.[`${size}-${selectedColor}`] ?? 0;
                    const disabled = stock <= 0;
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        disabled={disabled}
                        onClick={() => setSelectedSize(size)}
                        className={`px-3 sm:px-5 py-3 rounded-xl sm:rounded-2xl text-sm sm:text-base font-bold border-2 transition-all sm:min-w-[74px] min-h-[50px] sm:min-h-[54px] flex flex-col items-center justify-center ${
                          disabled
                            ? 'border-[#EFE2D5] bg-[#FDF3EA]/50 text-[#7A4A22]/40 line-through cursor-not-allowed'
                            : active
                            ? 'bg-[#D2622A] text-white border-[#D2622A] ring-4 ring-[#D2622A]/20 shadow-sm'
                            : 'bg-[#FDF3EA]/60 text-[#1C1C1C] border-[#EFE2D5] hover:border-[#D2622A] hover:bg-[#FDF3EA]'
                        }`}
                      >
                        <span>{size}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Stock Status */}
                <p
                  className={`text-xs font-medium ${
                    currentComboStock > 0 ? 'text-[#2E9E5B]' : 'text-[#D64545]'
                  }`}
                >
                  {currentComboStock > 5
                    ? `In Stock — Ready to dispatch (${currentComboStock} pieces available)`
                    : currentComboStock > 0
                    ? `Hurry! Only ${currentComboStock} left in ${selectedSize} (${selectedColor})`
                    : 'Selected size & colour combination is currently sold out'}
                </p>
              </div>

              {/* Quantity & Primary Actions */}
              <div className="space-y-3 pt-1">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#7A4A22]">
                    Quantity
                  </span>
                  <QuantityStepper
                    value={quantity}
                    onChange={setQuantity}
                    max={Math.max(1, currentComboStock)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    disabled={currentComboStock <= 0}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#1C1C1C] hover:bg-[#D2622A] disabled:bg-[#1C1C1C]/40 text-white text-sm font-medium transition-colors min-h-[48px]"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleBuyNow}
                    disabled={currentComboStock <= 0}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#D2622A] hover:bg-[#B64F1D] disabled:bg-[#D2622A]/40 text-white text-sm font-medium transition-colors min-h-[48px]"
                  >
                    <Zap className="w-4 h-4" />
                    <span>Buy Now</span>
                  </button>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#25D366]/15 hover:bg-[#25D366] text-[#146C35] hover:text-white border border-[#25D366]/40 text-xs sm:text-sm font-semibold transition-colors min-h-[44px]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Order / Enquire via WhatsApp</span>
                </a>
              </div>

              {/* About This Product */}
              <div className="pt-4 border-t border-[#EFE2D5] space-y-4">
                <div>
                  <h2 className="font-serif text-xl sm:text-2xl text-[#1C1C1C] mb-1.5">
                    About This Product
                  </h2>
                  <p className="text-sm sm:text-base text-[#7A4A22] leading-relaxed">
                    {product.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-3 border-t border-[#EFE2D5]/70">
                  <div className="p-3 rounded-2xl bg-[#FDF3EA]/80 border border-[#EFE2D5]">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#D2622A]">
                      Fabric & Craft
                    </p>
                    <p className="text-sm sm:text-[15px] text-[#1C1C1C] mt-1">{product.fabric}</p>
                  </div>
                  <div className="p-3 rounded-2xl bg-[#FDF3EA]/80 border border-[#EFE2D5]">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#D2622A]">
                      Wash & Care
                    </p>
                    <p className="text-sm sm:text-[15px] text-[#1C1C1C] mt-1">{product.care}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Customer Reviews */}
        <ProductReviewsBlock product={product} />
      </div>

      {/* Matched Products (uses its own container padding) */}
      {relatedProducts.length > 0 && (
        <ProductCarousel
          eyebrow="Matched Styles"
          title="You May Also Like"
          viewAllTo={`/category/${product.categorySlug}`}
          products={relatedProducts}
          bgClass="pt-8 pb-4 sm:py-12"
        />
      )}

      {/* Sticky Mobile Add to Cart + Wishlist Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white/95 backdrop-blur-md border-t border-[#EFE2D5] px-4 py-3 flex items-center gap-3 shadow-[0_-6px_24px_rgba(28,28,28,0.08)]">
        <button
          type="button"
          onClick={() => setMobileSizeSheetOpen(true)}
          className="flex-1 h-12 rounded-xl bg-[#D2622A] hover:bg-[#B64F1D] text-white text-sm font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Add to Cart</span>
        </button>

        <WishlistButton
          productId={product.id}
          productName={product.name}
          className="!w-12 !h-12 !rounded-xl shrink-0 !border-[#EFE2D5]"
        />
      </div>

      {/* Mobile Select Size Bottom Sheet (triggered on Add to Cart tap) */}
      {mobileSizeSheetOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex flex-col justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Select Size and Options"
        >
          <div
            className="fixed inset-0 bg-[#1C1C1C]/60 backdrop-blur-xs"
            onClick={() => setMobileSizeSheetOpen(false)}
            aria-hidden="true"
          />

          <div className="relative z-10 bg-white rounded-t-[28px] border-t border-[#EFE2D5] px-5 pt-5 pb-6 shadow-elevated animate-fade-slide-up space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <h2 className="text-lg font-bold text-[#1C1C1C]">Select Size</h2>
                <div className="flex items-baseline flex-wrap gap-2">
                  {product.mrp > product.price && (
                    <span className="text-sm text-[#7A4A22]/60 line-through">
                      {formatPrice(product.mrp)}
                    </span>
                  )}
                  <span className="text-lg font-bold text-[#D2622A]">
                    {formatPrice(product.price)}
                  </span>
                  {product.discountPercentage > 0 && (
                    <span className="text-xs font-bold text-[#D64545]">
                      {product.discountPercentage}% OFF
                    </span>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setMobileSizeSheetOpen(false)}
                aria-label="Close size selector"
                className="w-9 h-9 rounded-full bg-[#FDF3EA] text-[#1C1C1C] flex items-center justify-center shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {product.colors.length > 1 && (
              <div className="space-y-2">
                <span className="text-xs font-semibold text-[#7A4A22] block">
                  Colour: <strong className="text-[#1C1C1C]">{selectedColor}</strong>
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => {
                    const active = selectedColor === color.name;
                    return (
                      <button
                        key={`ms-${color.name}`}
                        type="button"
                        onClick={() => handleSelectColor(color)}
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium ${
                          active
                            ? 'border-[#D2622A] bg-[#FDF3EA] text-[#1C1C1C]'
                            : 'border-[#EFE2D5] bg-white text-[#7A4A22]'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/15"
                          style={{ backgroundColor: color.hex }}
                        />
                        <span>{color.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="flex items-center justify-between pt-1">
              <span className="text-sm font-semibold text-[#1C1C1C]">Size:</span>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(true)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D2622A] underline"
              >
                <Ruler className="w-3.5 h-3.5" /> View Size Chart
              </button>
            </div>

            <div className="grid grid-cols-4 gap-2.5">
              {product.sizes.map((size) => {
                const stock = product.variantStock?.[`${size}-${selectedColor}`] ?? 0;
                const disabled = stock <= 0;
                const active = selectedSize === size;
                return (
                  <button
                    key={`sheet-${size}`}
                    type="button"
                    disabled={disabled}
                    onClick={() => setSelectedSize(size)}
                    className={`py-2.5 px-2 rounded-xl border-2 text-center transition-all flex flex-col items-center justify-center gap-0.5 min-h-[64px] ${
                      disabled
                        ? 'border-[#EFE2D5] bg-[#FDF3EA]/50 text-[#7A4A22]/40 line-through cursor-not-allowed'
                        : active
                        ? 'border-[#D2622A] bg-[#FDF3EA] text-[#D2622A] ring-2 ring-[#D2622A]/20'
                        : 'border-[#EFE2D5] bg-white text-[#1C1C1C]'
                    }`}
                  >
                    <span className="text-sm font-bold">{size}</span>
                    <span className="text-[10px] font-medium text-[#7A4A22]">
                      {disabled ? 'Out' : stock <= 5 ? `${stock} left` : '48 hrs'}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              disabled={currentComboStock <= 0}
              onClick={() => {
                handleAddToCart();
                setMobileSizeSheetOpen(false);
              }}
              className="w-full h-12 rounded-xl bg-[#D2622A] hover:bg-[#B64F1D] disabled:bg-[#D2622A]/45 text-white text-sm font-semibold uppercase tracking-wider transition-colors"
            >
              {currentComboStock > 0 ? 'Add to Cart' : 'Out of Stock'}
            </button>
          </div>
        </div>
      )}

      <SizeGuideModal isOpen={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />

      {/* Full-Size Product Image Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#1C1C1C]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 animate-fade-slide-up"
          role="dialog"
          aria-modal="true"
          aria-label={`Full size view of ${product.name}`}
          onClick={() => {
            setLightboxOpen(false);
            setLightboxZoom(1);
          }}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between gap-3 max-w-6xl w-full mx-auto text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="font-serif text-base sm:text-xl truncate text-white">{product.name}</p>
              <p className="text-xs text-[#F6DCC6]">
                View {Math.max(1, galleryImages.indexOf(activeImage || galleryImages[0]) + 1)} of{' '}
                {galleryImages.length} • Tap image to zoom
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div className="inline-flex items-center gap-1 bg-white/15 border border-white/25 rounded-full px-2 py-1">
                <button
                  type="button"
                  onClick={() => setLightboxZoom((z) => Math.max(1, Number((z - 0.5).toFixed(2))))}
                  disabled={lightboxZoom <= 1}
                  aria-label="Zoom out"
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white hover:bg-white/20 disabled:opacity-40"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="text-xs font-semibold px-1.5 min-w-[44px] text-center">
                  {Math.round(lightboxZoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxZoom((z) => Math.min(2.5, Number((z + 0.5).toFixed(2))))}
                  disabled={lightboxZoom >= 2.5}
                  aria-label="Zoom in"
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white hover:bg-white/20 disabled:opacity-40"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setLightboxOpen(false);
                  setLightboxZoom(1);
                }}
                aria-label="Close full size image"
                className="w-11 h-11 rounded-full bg-white text-[#1C1C1C] hover:bg-[#D2622A] hover:text-white shadow-elevated flex items-center justify-center transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Centered Full Image + Prev/Next */}
          <div
            className="relative flex-1 flex items-center justify-center max-w-6xl w-full mx-auto my-3 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            {galleryImages.length > 1 && (
              <button
                type="button"
                onClick={() => {
                  const idx = galleryImages.indexOf(activeImage || galleryImages[0]);
                  setActiveImage(
                    galleryImages[(idx - 1 + galleryImages.length) % galleryImages.length]
                  );
                  setLightboxZoom(1);
                }}
                aria-label="Previous image"
                className="absolute left-1 sm:left-3 z-20 w-11 h-11 rounded-full bg-white text-[#1C1C1C] hover:bg-[#D2622A] hover:text-white shadow-elevated flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <div
              ref={zoomScrollRef}
              onPointerDown={(e) => {
                if (lightboxZoom <= 1 || !zoomScrollRef.current) return;
                dragRef.current = {
                  active: true,
                  moved: false,
                  startX: e.clientX,
                  startY: e.clientY,
                  sl: zoomScrollRef.current.scrollLeft,
                  st: zoomScrollRef.current.scrollTop,
                };
              }}
              onPointerMove={(e) => {
                if (!dragRef.current.active || !zoomScrollRef.current) return;
                const dx = e.clientX - dragRef.current.startX;
                const dy = e.clientY - dragRef.current.startY;
                if (Math.abs(dx) > 4 || Math.abs(dy) > 4) dragRef.current.moved = true;
                zoomScrollRef.current.scrollLeft = dragRef.current.sl - dx;
                zoomScrollRef.current.scrollTop = dragRef.current.st - dy;
              }}
              onPointerUp={() => {
                dragRef.current.active = false;
              }}
              onPointerLeave={() => {
                dragRef.current.active = false;
              }}
              className="w-full h-full overflow-auto flex p-2 sm:p-4 select-none"
            >
              <img
                src={activeImage || product.images[0]}
                alt={product.name}
                draggable={false}
                onClick={() => {
                  if (dragRef.current.moved) {
                    dragRef.current.moved = false;
                    return;
                  }
                  setLightboxZoom((z) => (z === 1 ? 1.75 : z < 2.5 ? 2.5 : 1));
                }}
                style={
                  lightboxZoom > 1
                    ? {
                        height: `${Math.round(lightboxZoom * 72)}vh`,
                        width: 'auto',
                        maxWidth: 'none',
                        maxHeight: 'none',
                      }
                    : undefined
                }
                className={`m-auto rounded-2xl shadow-elevated transition-all duration-200 ${
                  lightboxZoom === 1
                    ? 'max-h-[72vh] max-w-full w-auto h-auto object-contain cursor-zoom-in'
                    : 'cursor-grab active:cursor-grabbing'
                }`}
              />
            </div>

            {galleryImages.length > 1 && (
              <button
                type="button"
                onClick={() => {
                  const idx = galleryImages.indexOf(activeImage || galleryImages[0]);
                  setActiveImage(galleryImages[(idx + 1) % galleryImages.length]);
                  setLightboxZoom(1);
                }}
                aria-label="Next image"
                className="absolute right-1 sm:right-3 z-20 w-11 h-11 rounded-full bg-white text-[#1C1C1C] hover:bg-[#D2622A] hover:text-white shadow-elevated flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Bottom Thumbnail Strip */}
          {galleryImages.length > 1 && (
            <div
              className="flex items-center justify-center gap-2.5 overflow-x-auto no-scrollbar py-1"
              onClick={(e) => e.stopPropagation()}
            >
              {galleryImages.map((img, idx) => {
                const isSelected = (activeImage || galleryImages[0]) === img;
                return (
                  <button
                    key={`lb-${img}-${idx}`}
                    type="button"
                    onClick={() => {
                      setActiveImage(img);
                      setLightboxZoom(1);
                    }}
                    className={`w-14 sm:w-16 aspect-[3/4] rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                      isSelected
                        ? 'border-[#D2622A] scale-105'
                        : 'border-white/30 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                      className={`w-full h-full object-cover ${
                        img.includes('hero-')
                          ? 'object-[74%_top]'
                          : product.imagePosition || 'object-top'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
