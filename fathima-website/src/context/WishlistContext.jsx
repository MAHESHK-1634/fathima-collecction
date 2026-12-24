import { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';

const WISHLIST_PREFIX = 'flc_wishlist_v1_';
const PENDING_WISHLIST_KEY = 'flc_pending_wishlist_v1';
const WishlistContext = createContext(null);

function readWishlistForKey(key) {
  if (!key || typeof localStorage === 'undefined') return [];
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function readPendingItem() {
  if (typeof sessionStorage === 'undefined') return null;
  try {
    const raw = sessionStorage.getItem(PENDING_WISHLIST_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function WishlistProvider({ children }) {
  const { user, isAuthenticated } = useAuth();
  const { showToast } = useToast();

  const customerKey = isAuthenticated
    ? String(user?.email || user?.mobile || 'member').toLowerCase().trim()
    : null;
  const storageKey = customerKey ? `${WISHLIST_PREFIX}${customerKey}` : null;

  const [wishlistIds, setWishlistIds] = useState(() => readWishlistForKey(storageKey));
  const [pendingItem, setPendingItem] = useState(() => readPendingItem());

  // Sync wishlist whenever customer session logs in, switches, or logs out
  useEffect(() => {
    if (!storageKey) {
      setWishlistIds([]);
      return;
    }

    const baseIds = readWishlistForKey(storageKey);

    if (pendingItem?.id) {
      const nextIds = baseIds.includes(pendingItem.id)
        ? baseIds
        : [...baseIds, pendingItem.id];
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(storageKey, JSON.stringify(nextIds));
      }
      if (typeof sessionStorage !== 'undefined') {
        sessionStorage.removeItem(PENDING_WISHLIST_KEY);
      }
      setWishlistIds(nextIds);
      setPendingItem(null);
      showToast(
        `Saved ${pendingItem.name || 'item'} to your Wishlist`,
        'success'
      );
      return;
    }

    setWishlistIds(baseIds);
  }, [storageKey, pendingItem, showToast]);

  const requestWishlistAuth = (productId, productName) => {
    const nextPending = { id: productId, name: productName || '' };
    setPendingItem(nextPending);
    if (typeof sessionStorage !== 'undefined') {
      try {
        sessionStorage.setItem(PENDING_WISHLIST_KEY, JSON.stringify(nextPending));
      } catch {
        // Ignore storage quota errors
      }
    }
  };

  const isWishlisted = (productId) => isAuthenticated && wishlistIds.includes(productId);

  const toggleWishlist = (productId) => {
    if (!storageKey) return false;
    let added = false;
    setWishlistIds((prev) => {
      const next = prev.includes(productId)
        ? ((added = false), prev.filter((id) => id !== productId))
        : ((added = true), [...prev, productId]);
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(storageKey, JSON.stringify(next));
      }
      return next;
    });
    return added;
  };

  const removeFromWishlist = (productId) => {
    if (!storageKey) return;
    setWishlistIds((prev) => {
      const next = prev.filter((id) => id !== productId);
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(storageKey, JSON.stringify(next));
      }
      return next;
    });
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlistIds,
        wishlistCount: isAuthenticated ? wishlistIds.length : 0,
        isWishlisted,
        toggleWishlist,
        removeFromWishlist,
        requestWishlistAuth,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used inside WishlistProvider');
  return ctx;
}
