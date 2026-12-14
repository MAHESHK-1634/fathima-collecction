import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { BRAND_CONFIG } from '../styles/designTokens';
import { COUPONS } from '../data/orders';

const CART_STORAGE_KEY = 'flc_cart_v1';
const SAVED_STORAGE_KEY = 'flc_saved_v1';
const RECENT_STORAGE_KEY = 'flc_recently_viewed_v1';
const LAST_ORDER_KEY = 'flc_last_order_v1';

const CartContext = createContext(null);

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => readJson(CART_STORAGE_KEY, []));
  const [savedForLater, setSavedForLater] = useState(() => readJson(SAVED_STORAGE_KEY, []));
  const [recentlyViewedIds, setRecentlyViewedIds] = useState(() =>
    readJson(RECENT_STORAGE_KEY, ['FLC-101', 'FLC-103', 'FLC-104', 'FLC-108'])
  );
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [lastOrder, setLastOrder] = useState(() => readJson(LAST_ORDER_KEY, null));

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedForLater));
  }, [savedForLater]);

  useEffect(() => {
    localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(recentlyViewedIds));
  }, [recentlyViewedIds]);

  useEffect(() => {
    if (lastOrder) {
      localStorage.setItem(LAST_ORDER_KEY, JSON.stringify(lastOrder));
    }
  }, [lastOrder]);

  const addToCart = (product, options = {}) => {
    const selectedSize = options.size || product.sizes?.[0] || 'M';
    const selectedColor = options.color || product.colors?.[0]?.name || 'Default';
    const quantity = options.quantity || 1;
    const matchedColor = product.colors?.find((c) => c.name === selectedColor);
    const itemImage = matchedColor?.image || product.images?.[0];

    setItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) =>
          item.id === product.id &&
          item.selectedSize === selectedSize &&
          item.selectedColor === selectedColor
      );

      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx] = {
          ...updated[existingIdx],
          quantity: Math.min(10, updated[existingIdx].quantity + quantity),
        };
        return updated;
      }

      return [
        ...prev,
        {
          id: product.id,
          slug: product.slug,
          name: product.name,
          price: product.price,
          mrp: product.mrp,
          image: itemImage,
          selectedSize,
          selectedColor,
          quantity,
        },
      ];
    });
  };

  const removeFromCart = (id, selectedSize, selectedColor) => {
    setItems((prev) =>
      prev.filter(
        (item) =>
          !(
            item.id === id &&
            item.selectedSize === selectedSize &&
            item.selectedColor === selectedColor
          )
      )
    );
  };

  const updateQuantity = (id, selectedSize, selectedColor, nextQty) => {
    if (nextQty <= 0) {
      removeFromCart(id, selectedSize, selectedColor);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.id === id &&
        item.selectedSize === selectedSize &&
        item.selectedColor === selectedColor
          ? { ...item, quantity: Math.min(10, nextQty) }
          : item
      )
    );
  };

  const saveItemForLater = (item) => {
    removeFromCart(item.id, item.selectedSize, item.selectedColor);
    setSavedForLater((prev) => {
      const exists = prev.some(
        (s) =>
          s.id === item.id &&
          s.selectedSize === item.selectedSize &&
          s.selectedColor === item.selectedColor
      );
      return exists ? prev : [...prev, item];
    });
  };

  const moveSavedToCart = (savedItem) => {
    setSavedForLater((prev) =>
      prev.filter(
        (s) =>
          !(
            s.id === savedItem.id &&
            s.selectedSize === savedItem.selectedSize &&
            s.selectedColor === savedItem.selectedColor
          )
      )
    );
    addToCart(
      {
        id: savedItem.id,
        slug: savedItem.slug,
        name: savedItem.name,
        price: savedItem.price,
        mrp: savedItem.mrp,
        images: [savedItem.image],
        sizes: [savedItem.selectedSize],
        colors: [{ name: savedItem.selectedColor, image: savedItem.image }],
      },
      {
        size: savedItem.selectedSize,
        color: savedItem.selectedColor,
        quantity: savedItem.quantity || 1,
      }
    );
  };

  const removeSavedItem = (savedItem) => {
    setSavedForLater((prev) =>
      prev.filter(
        (s) =>
          !(
            s.id === savedItem.id &&
            s.selectedSize === savedItem.selectedSize &&
            s.selectedColor === savedItem.selectedColor
          )
      )
    );
  };

  const clearCart = () => {
    setItems([]);
    setAppliedCoupon(null);
  };

  const trackRecentlyViewed = (productId) => {
    setRecentlyViewedIds((prev) => {
      const filtered = prev.filter((id) => id !== productId);
      return [productId, ...filtered].slice(0, 8);
    });
  };

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const mrpTotal = useMemo(
    () => items.reduce((sum, item) => sum + (item.mrp || item.price) * item.quantity, 0),
    [items]
  );

  const productSavings = Math.max(0, mrpTotal - subtotal);

  const applyCoupon = (code) => {
    const cleanCode = String(code || '').trim().toUpperCase();
    const match = COUPONS.find((c) => c.code === cleanCode);
    if (!match) {
      return {
        ok: false,
        message: 'Invalid coupon code. Try WELCOME10, FLAT200, or FESTIVE20.',
      };
    }
    if (subtotal < match.minOrder) {
      return {
        ok: false,
        message: `Add ₹${match.minOrder - subtotal} more to unlock ${match.code}.`,
      };
    }
    setAppliedCoupon(match);
    return { ok: true, message: `Coupon ${match.code} applied!` };
  };

  const removeCoupon = () => setAppliedCoupon(null);

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const discount = useMemo(() => {
    if (!appliedCoupon || subtotal < appliedCoupon.minOrder) return 0;
    if (appliedCoupon.type === 'percent') {
      return Math.round((subtotal * appliedCoupon.value) / 100);
    }
    return Math.min(subtotal, appliedCoupon.value);
  }, [appliedCoupon, subtotal]);

  const shippingCharge = useMemo(() => {
    if (subtotal === 0) return 0;
    return subtotal >= BRAND_CONFIG.freeShippingThreshold
      ? 0
      : BRAND_CONFIG.defaultShippingCharge;
  }, [subtotal]);

  const freeShippingRemaining = Math.max(0, BRAND_CONFIG.freeShippingThreshold - subtotal);
  const finalTotal = Math.max(0, subtotal - discount + shippingCharge);

  return (
    <CartContext.Provider
      value={{
        items,
        savedForLater,
        recentlyViewedIds,
        itemCount,
        mrpTotal,
        productSavings,
        subtotal,
        discount,
        shippingCharge,
        freeShippingRemaining,
        finalTotal,
        appliedCoupon,
        lastOrder,
        setLastOrder,
        addToCart,
        removeFromCart,
        updateQuantity,
        saveItemForLater,
        moveSavedToCart,
        removeSavedItem,
        clearCart,
        trackRecentlyViewed,
        applyCoupon,
        removeCoupon,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
