import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Star,
  Ruler,
  ShoppingBag,
  Zap,
  MessageCircle,
  Truck,
  ShieldCheck,
  RefreshCw,
  CheckCircle2,
  ZoomIn,
} from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { BRAND_CONFIG } from '../../styles/designTokens';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { formatPrice } from '../../utils/formatPrice';
import { isValidIndianPin } from '../../utils/validators';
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
  const { addToCart, trackRecentlyViewed, recentlyViewedIds } = useCart();
  const { showToast } = useToast();

  const product = useMemo(() => PRODUCTS.find((p) => p.slug === slug) || null, [slug]);

  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [activeImage, setActiveImage] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [zoomed, setZoomed] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [pinCode, setPinCode] = useState('');
  const [pinStatus, setPinStatus] = useState(null);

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
    setZoomed(false);
    setPinStatus(null);
  }, [product]);

  const galleryImages = useMemo(() => {
    if (!product) return [];
    const colorImgs = product.colors?.map((c) => c.image).filter(Boolean) || [];
    return Array.from(new Set([...colorImgs, ...product.images]));
  }, [product]);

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

  const handlePinCheck = (e) => {
    e.preventDefault();
    if (!isValidIndianPin(pinCode)) {
      setPinStatus({ ok: false, text: 'Please enter a valid 6-digit Indian PIN code.' });
      return;
    }
    setPinStatus({
      ok: true,
      text: `Delivery to ${pinCode} in 3–5 business days • Cash on Delivery available`,
    });
  };

  const whatsappUrl = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hello Fathima Ladis Collection! I'd like to order "${product.name}" (SKU: ${product.sku}, Size: ${selectedSize}, Colour: ${selectedColor}, Price: ${formatPrice(
      product.price
    )}).`
  )}`;

  const relatedProducts = PRODUCTS.filter(
    (p) => p.categorySlug === product.categorySlug && p.id !== product.id
  ).slice(0, 4);

  const completeTheLook = PRODUCTS.filter(
    (p) => p.categorySlug !== product.categorySlug && p.inStock
  ).slice(0, 4);

  const recentlyViewed = recentlyViewedIds
    .filter((id) => id !== product.id)
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean)
    .slice(0, 4);

  return (
    <div className="py-6 sm:py-10 pb-24 lg:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <Breadcrumbs
          items={[
            { label: product.category, to: `/category/${product.categorySlug}` },
            { label: product.name },
          ]}
        />

        {/* Main 2-Column Product Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Gallery Section */}
          <div className="lg:col-span-6 space-y-4">
            {/* Mobile Swipe Gallery */}
            <div className="sm:hidden flex gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar rounded-[24px]">
              {galleryImages.map((img, i) => (
                <div
                  key={`${img}-${i}`}
                  className="snap-center shrink-0 w-full aspect-[3/4] rounded-[24px] overflow-hidden bg-[#F6DCC6] border border-[#EFE2D5]"
                >
                  <img
                    src={img}
                    alt={`${product.name} view ${i + 1}`}
                    className={`w-full h-full object-cover ${product.imagePosition || 'object-top'}`}
                  />
                </div>
              ))}
            </div>

            {/* Desktop Main Image with Zoom */}
            <div
              onClick={() => setZoomed((z) => !z)}
              className="hidden sm:block relative aspect-[3/4] rounded-[24px] overflow-hidden bg-[#F6DCC6]/60 border border-[#EFE2D5] shadow-card cursor-zoom-in group"
            >
              <img
                src={activeImage || product.images[0]}
                alt={product.name}
                className={`w-full h-full object-cover ${
                  product.imagePosition || 'object-top'
                } transition-transform duration-500 ${
                  zoomed ? 'scale-150 cursor-zoom-out' : 'group-hover:scale-105'
                }`}
              />
              <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 text-xs font-medium text-[#1C1C1C] shadow-sm">
                <ZoomIn className="w-3.5 h-3.5 text-[#D2622A]" />
                {zoomed ? 'Click to Reset' : 'Click to Zoom'}
              </span>
            </div>

            {/* Thumbnails */}
            <div className="hidden sm:grid grid-cols-4 gap-3">
              {galleryImages.map((img, idx) => {
                const isSelected = (activeImage || product.images[0]) === img;
                return (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => {
                      setActiveImage(img);
                      setZoomed(false);
                    }}
                    className={`aspect-[3/4] rounded-2xl overflow-hidden border-2 transition-all bg-[#F6DCC6] ${
                      isSelected
                        ? 'border-[#D2622A] shadow-sm'
                        : 'border-[#EFE2D5] opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                      className={`w-full h-full object-cover ${
                        product.imagePosition || 'object-top'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Purchase Details Section */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white rounded-[24px] border border-[#EFE2D5] p-6 sm:p-8 shadow-soft space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D2622A]">
                    {product.brand} • {product.subcategory}
                  </span>
                  <h1 className="font-serif text-2xl sm:text-4xl text-[#1C1C1C] mt-1 leading-tight">
                    {product.name}
                  </h1>
                </div>
                <WishlistButton productId={product.id} productName={product.name} />
              </div>

              {/* Rating & SKU */}
              <div className="flex flex-wrap items-center gap-3 text-xs">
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
                <span className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1C1C]">
                  {formatPrice(product.price)}
                </span>
                {product.mrp > product.price && (
                  <span className="text-base text-[#7A4A22]/60 line-through">
                    {formatPrice(product.mrp)}
                  </span>
                )}
                {product.discountPercentage > 0 && (
                  <span className="px-3 py-1 rounded-full bg-[#F6DCC6] text-[#D2622A] text-xs font-semibold">
                    {product.discountPercentage}% OFF
                  </span>
                )}
                <span className="w-full text-[11px] text-[#7A4A22]/75">
                  Inclusive of all taxes
                </span>
              </div>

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
                        className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-xs font-medium transition-all min-h-[40px] ${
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
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#7A4A22]">
                    Select Size: <span className="text-[#1C1C1C]">{selectedSize}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setSizeGuideOpen(true)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D2622A] hover:underline"
                  >
                    <Ruler className="w-3.5 h-3.5" /> Size Guide
                  </button>
                </div>

                <div className="flex flex-wrap gap-2.5">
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
                        className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all min-w-[52px] min-h-[42px] ${
                          disabled
                            ? 'border-[#EFE2D5] bg-[#FDF3EA]/50 text-[#7A4A22]/40 line-through cursor-not-allowed'
                            : active
                            ? 'bg-[#1C1C1C] text-white border-[#1C1C1C] shadow-sm'
                            : 'bg-white text-[#1C1C1C] border-[#EFE2D5] hover:border-[#D2622A]'
                        }`}
                      >
                        {size}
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

              {/* PIN Code Checker */}
              <div className="pt-4 border-t border-[#EFE2D5] space-y-2.5">
                <label
                  htmlFor="pin-checker"
                  className="text-xs font-semibold uppercase tracking-wider text-[#7A4A22] block"
                >
                  Check Delivery & COD Availability
                </label>
                <form onSubmit={handlePinCheck} className="flex gap-2">
                  <input
                    id="pin-checker"
                    type="text"
                    maxLength={6}
                    value={pinCode}
                    onChange={(e) => setPinCode(e.target.value.replace(/\D/g, ''))}
                    placeholder="Enter 6-digit PIN (e.g., 682016)"
                    className="flex-1 h-11 px-4 rounded-full bg-[#FDF3EA] border border-[#EFE2D5] text-sm focus:outline-none focus:border-[#D2622A]"
                  />
                  <button
                    type="submit"
                    className="px-5 h-11 rounded-full bg-[#7A4A22] hover:bg-[#4D2C12] text-white text-xs font-semibold transition-colors"
                  >
                    Check
                  </button>
                </form>
                {pinStatus && (
                  <p
                    className={`text-xs flex items-center gap-1.5 ${
                      pinStatus.ok ? 'text-[#2E9E5B]' : 'text-[#D64545]'
                    }`}
                  >
                    {pinStatus.ok && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />}
                    <span>{pinStatus.text}</span>
                  </p>
                )}
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-2 pt-2 text-center">
                <div className="p-2.5 rounded-2xl bg-[#FDF3EA] text-[11px] text-[#7A4A22]">
                  <Truck className="w-4 h-4 mx-auto mb-1 text-[#D2622A]" />
                  Free Shipping ₹999+
                </div>
                <div className="p-2.5 rounded-2xl bg-[#FDF3EA] text-[11px] text-[#7A4A22]">
                  <RefreshCw className="w-4 h-4 mx-auto mb-1 text-[#D2622A]" />
                  7-Day Easy Returns
                </div>
                <div className="p-2.5 rounded-2xl bg-[#FDF3EA] text-[11px] text-[#7A4A22]">
                  <ShieldCheck className="w-4 h-4 mx-auto mb-1 text-[#D2622A]" />
                  COD Available
                </div>
              </div>
            </div>

            {/* Product Description, Fabric, Care & Specs */}
            <div className="bg-white rounded-[24px] border border-[#EFE2D5] p-6 sm:p-8 shadow-soft space-y-5">
              <div>
                <h2 className="font-serif text-xl text-[#1C1C1C] mb-2">About This Piece</h2>
                <p className="text-sm text-[#7A4A22] leading-relaxed">{product.description}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#EFE2D5]">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#D2622A]">
                    Fabric & Craft
                  </p>
                  <p className="text-sm text-[#1C1C1C] mt-1">{product.fabric}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#D2622A]">
                    Wash & Care
                  </p>
                  <p className="text-sm text-[#1C1C1C] mt-1">{product.care}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Customer Reviews */}
        <ProductReviewsBlock product={product} />

        {/* Related & Complete the Look */}
        {relatedProducts.length > 0 && (
          <ProductCarousel
            eyebrow="Similar Styles"
            title="You May Also Like"
            viewAllTo={`/category/${product.categorySlug}`}
            products={relatedProducts}
          />
        )}

        {completeTheLook.length > 0 && (
          <ProductCarousel
            eyebrow="Style Pairing"
            title="Complete the Look"
            viewAllTo="/products"
            products={completeTheLook}
          />
        )}

        {recentlyViewed.length > 0 && (
          <ProductCarousel
            eyebrow="Your History"
            title="Recently Viewed"
            viewAllTo="/products"
            products={recentlyViewed}
          />
        )}
      </div>

      {/* Sticky Mobile Add to Cart Bar */}
      <div className="fixed bottom-[57px] inset-x-0 z-30 lg:hidden bg-white/95 backdrop-blur-md border-t border-[#EFE2D5] px-3.5 py-2.5 flex items-center justify-between gap-2.5 shadow-elevated">
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-medium text-[#7A4A22] truncate">{product.name}</p>
          <p className="text-sm sm:text-base font-semibold text-[#1C1C1C]">
            {formatPrice(product.price)}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={currentComboStock <= 0}
            className="px-3.5 py-2.5 rounded-full bg-[#1C1C1C] text-white text-xs font-semibold min-h-[42px]"
          >
            Add to Bag
          </button>
          <button
            type="button"
            onClick={handleBuyNow}
            disabled={currentComboStock <= 0}
            className="px-3.5 py-2.5 rounded-full bg-[#D2622A] text-white text-xs font-semibold min-h-[42px]"
          >
            Buy Now
          </button>
        </div>
      </div>

      <SizeGuideModal isOpen={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />
    </div>
  );
}
