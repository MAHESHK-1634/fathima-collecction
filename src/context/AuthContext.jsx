import { createContext, useContext, useEffect, useState } from 'react';
import {
  SAMPLE_ADDRESSES,
  SAMPLE_NOTIFICATIONS,
  SAMPLE_ORDERS,
  SAMPLE_RETURNS,
} from '../data/orders';
import { REVIEWS } from '../data/reviews';

const AUTH_STORAGE_KEY = 'flc_auth_user_v1';
const ADDRESSES_KEY = 'flc_addresses_v1';
const ORDERS_KEY = 'flc_orders_v1';
const RETURNS_KEY = 'flc_returns_v1';
const NOTIFS_KEY = 'flc_notifications_v1';
const USER_REVIEWS_KEY = 'flc_user_reviews_v1';

const AuthContext = createContext(null);

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readJson(AUTH_STORAGE_KEY, null));
  const [addresses, setAddresses] = useState(() => readJson(ADDRESSES_KEY, SAMPLE_ADDRESSES));
  const [orders, setOrders] = useState(() => readJson(ORDERS_KEY, SAMPLE_ORDERS));
  const [returns, setReturns] = useState(() => readJson(RETURNS_KEY, SAMPLE_RETURNS));
  const [notifications, setNotifications] = useState(() =>
    readJson(NOTIFS_KEY, SAMPLE_NOTIFICATIONS)
  );
  const [userReviews, setUserReviews] = useState(() =>
    readJson(USER_REVIEWS_KEY, REVIEWS.slice(0, 2))
  );

  useEffect(() => {
    if (user) localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    else localStorage.removeItem(AUTH_STORAGE_KEY);
  }, [user]);

  useEffect(() => {
    localStorage.setItem(ADDRESSES_KEY, JSON.stringify(addresses));
  }, [addresses]);

  useEffect(() => {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(RETURNS_KEY, JSON.stringify(returns));
  }, [returns]);

  useEffect(() => {
    localStorage.setItem(NOTIFS_KEY, JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem(USER_REVIEWS_KEY, JSON.stringify(userReviews));
  }, [userReviews]);

  const login = (userData = {}) => {
    setUser({
      name: userData.name || 'Amina Fathima',
      email: userData.email || 'amina.fathima@example.com',
      mobile: userData.mobile || '9876543210',
      photo: userData.photo || '/images/prod-cream-top.jpg',
      isAuthenticated: true,
    });
  };

  const updateProfile = (updates) => {
    setUser((prev) => (prev ? { ...prev, ...updates } : null));
  };

  const logout = () => setUser(null);

  // Address Management
  const saveAddress = (addr) => {
    setAddresses((prev) => {
      let nextList = [...prev];
      if (addr.isDefault) {
        nextList = nextList.map((a) => ({ ...a, isDefault: false }));
      }
      if (addr.id) {
        return nextList.map((a) => (a.id === addr.id ? { ...a, ...addr } : a));
      }
      const newAddr = {
        ...addr,
        id: `addr-${Date.now()}`,
        isDefault: nextList.length === 0 ? true : Boolean(addr.isDefault),
      };
      return [newAddr, ...nextList];
    });
  };

  const deleteAddress = (id) => {
    setAddresses((prev) => {
      const remaining = prev.filter((a) => a.id !== id);
      if (remaining.length > 0 && !remaining.some((a) => a.isDefault)) {
        remaining[0] = { ...remaining[0], isDefault: true };
      }
      return remaining;
    });
  };

  const setDefaultAddress = (id) => {
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
  };

  // Order Simulation
  const createOrder = (orderInput) => {
    const newOrder = {
      id: `FLC-2026-${Math.floor(1000 + Math.random() * 8999)}`,
      date: new Date().toISOString().slice(0, 10),
      status: 'Processing',
      trackingStep: 2,
      ...orderInput,
    };
    setOrders((prev) => [newOrder, ...prev]);
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title: `Order #${newOrder.id} Confirmed`,
        message: `Thank you! Your order of ${newOrder.items.length} item(s) is confirmed (demo).`,
        timestamp: 'Just now',
        type: 'order',
        read: false,
      },
      ...prev,
    ]);
    return newOrder;
  };

  const cancelOrder = (orderId) => {
    setOrders((prev) =>
      prev.map((ord) =>
        ord.id === orderId && (ord.status === 'Processing' || ord.status === 'Order Placed')
          ? { ...ord, status: 'Cancelled' }
          : ord
      )
    );
  };

  // Return / Exchange Simulation
  const submitReturnRequest = (req) => {
    const entry = {
      ...req,
      id: `RET-2026-${Math.floor(100 + Math.random() * 899)}`,
      status: 'Pending',
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setReturns((prev) => [entry, ...prev]);
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title: `${req.type} Request Submitted (${entry.id})`,
        message: `We received your ${req.type.toLowerCase()} request for ${req.productName}.`,
        timestamp: 'Just now',
        type: 'return',
        read: false,
      },
      ...prev,
    ]);
    return entry;
  };

  // Notifications
  const markNotificationRead = (id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const unreadNotificationCount = notifications.filter((n) => !n.read).length;

  // Reviews
  const addUserReview = (review) => {
    const newReview = {
      ...review,
      id: `urev-${Date.now()}`,
      date: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      verified: true,
    };
    setUserReviews((prev) => [newReview, ...prev]);
    return newReview;
  };

  const updateUserReview = (id, updates) => {
    setUserReviews((prev) => prev.map((r) => (r.id === id ? { ...r, ...updates } : r)));
  };

  const deleteUserReview = (id) => {
    setUserReviews((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        login,
        logout,
        updateProfile,
        addresses,
        saveAddress,
        deleteAddress,
        setDefaultAddress,
        orders,
        createOrder,
        cancelOrder,
        returns,
        submitReturnRequest,
        notifications,
        unreadNotificationCount,
        markNotificationRead,
        markAllNotificationsRead,
        userReviews,
        addUserReview,
        updateUserReview,
        deleteUserReview,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
