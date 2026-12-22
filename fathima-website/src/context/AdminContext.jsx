import { createContext, useContext, useEffect, useState } from 'react';
import {
  ADMIN_ACTIVITY_LOGS_INIT,
  ADMIN_CUSTOMERS_SAMPLE,
  ADMIN_NOTIFICATIONS_INIT,
  ADMIN_REVIEWS_SEED,
  ADMIN_ROLES,
  ADMIN_STOCK_MOVEMENTS_SEED,
  DEMO_ADMIN_USER,
} from '../data/adminData';
import { PRODUCTS } from '../data/products';
import { CATEGORIES } from '../data/categories';
import { COUPONS, SAMPLE_ORDERS, SAMPLE_RETURNS } from '../data/orders';
import { HERO_SLIDES } from '../data/banners';
import { REVIEWS } from '../data/reviews';
import { BRAND_CONFIG } from '../styles/designTokens';

const ADMIN_SESSION_KEY = 'flc_admin_session_v1';
const ADMIN_NOTIFS_KEY = 'flc_admin_notifs_v1';
const ADMIN_LOGS_KEY = 'flc_admin_logs_v1';
const ADMIN_PRODUCTS_KEY = 'flc_admin_products_v1';
const ADMIN_CATEGORIES_KEY = 'flc_admin_categories_v1';
const ADMIN_STOCK_LOGS_KEY = 'flc_admin_stock_logs_v1';
const ADMIN_COUPONS_KEY = 'flc_admin_coupons_v1';
const ADMIN_BANNERS_KEY = 'flc_admin_banners_v1';
const ADMIN_REVIEWS_KEY = 'flc_admin_reviews_v1';
const ADMIN_CUSTOMERS_KEY = 'flc_admin_customers_v1';
const ADMIN_STAFF_KEY = 'flc_admin_staff_v1';
const ADMIN_ROLES_KEY = 'flc_admin_roles_v1';
const ADMIN_SHIPPING_KEY = 'flc_admin_shipping_v1';
const ADMIN_SETTINGS_KEY = 'flc_admin_settings_v1';

const AdminContext = createContext(null);

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function mergeSeedById(key, seedItems) {
  const existing = readJson(key, null);
  if (!Array.isArray(existing) || existing.length === 0) return seedItems;
  const existingIds = new Set(existing.map((item) => item.id));
  const missing = seedItems.filter((item) => !existingIds.has(item.id));
  return missing.length > 0 ? [...existing, ...missing] : existing;
}

const INIT_CATEGORIES = CATEGORIES.map((c, idx) => ({
  ...c,
  displayOrder: idx + 1,
  active: true,
  subcategories:
    c.slug === 'sarees'
      ? ['Banarasi Silk', 'Kanjivaram & Wedding', 'Organza Sarees']
      : c.slug === 'dresses'
      ? ['Anarkali Gowns', 'Midi & Fusion Dresses']
      : c.slug === 'co-ords'
      ? ['Cape & Jacket Sets', 'Linen & Everyday Co-ords', 'Festive Co-ords']
      : c.slug === 'tops'
      ? ['Peplum & Tunic Tops', 'Short Kurtis']
      : c.slug === 'festive-wear'
      ? ['Lehenga & Skirt Sets', 'Festive Gowns']
      : ['Kurta & Dupatta Sets', 'Chikankari Suits', 'Banarasi Suit Sets'],
}));

const INIT_STAFF = [
  {
    id: 'STF-101',
    name: 'Fathima Nisha',
    email: 'admin@fathimaladis.example',
    mobile: '9876543210',
    roleId: 'super_admin',
    roleName: 'Super Admin',
    joinedAt: '2025-06-01',
    status: 'Active',
  },
  {
    id: 'STF-102',
    name: 'Zainab Rahman',
    email: 'zainab.orders@fathimaladis.example',
    mobile: '9845011223',
    roleId: 'order_manager',
    roleName: 'Order Manager',
    joinedAt: '2026-01-12',
    status: 'Active',
  },
  {
    id: 'STF-103',
    name: 'Divya Menon',
    email: 'divya.catalog@fathimaladis.example',
    mobile: '9895044556',
    roleId: 'product_manager',
    roleName: 'Product Manager',
    joinedAt: '2026-03-19',
    status: 'Active',
  },
  {
    id: 'STF-104',
    name: 'Neha Kapoor',
    email: 'neha.finance@fathimaladis.example',
    mobile: '9811077889',
    roleId: 'finance_manager',
    roleName: 'Finance Manager',
    joinedAt: '2026-05-08',
    status: 'Active',
  },
];

const INIT_COUPONS = COUPONS.map((c, idx) => ({
  id: `CPN-${idx + 1}`,
  name: c.label,
  code: c.code,
  discountType: c.type === 'percent' ? 'Percentage' : 'Fixed Amount',
  value: c.value,
  minOrder: c.minOrder,
  maxDiscount: c.type === 'percent' ? 1500 : c.value,
  startDate: '2026-11-01',
  expiryDate: '2027-03-31',
  usageLimit: 500,
  perCustomerLimit: 2,
  usedCount: 24 + idx * 9,
  categories: ['All'],
  active: true,
}));

const INIT_SHIPPING = {
  baseCharge: BRAND_CONFIG.defaultShippingCharge,
  freeShippingThreshold: BRAND_CONFIG.freeShippingThreshold,
  codFee: 0,
  codEnabled: true,
  estimatedDays: '3–5 business days',
  zones: [
    { id: 'z1', name: 'South India (KL, TN, KA, AP, TS)', fee: 59, days: '2–4 days' },
    { id: 'z2', name: 'Metro Cities (Mumbai, Delhi, Kolkata, Pune)', fee: 79, days: '3–5 days' },
    { id: 'z3', name: 'Rest of India', fee: 99, days: '4–7 days' },
  ],
};

const INIT_SETTINGS = {
  businessName: BRAND_CONFIG.name,
  websiteName: BRAND_CONFIG.name,
  websiteDescription:
    'Premium Indian women’s fashion, festive sarees, embroidered dresses, and co-ords.',
  currency: 'INR (₹)',
  timezone: 'Asia/Kolkata (IST)',
  language: 'English (Tamil & Malayalam Ready)',
  email: BRAND_CONFIG.supportEmail,
  mobile: '+91 00000 00000',
  whatsapp: BRAND_CONFIG.whatsappNumber,
  address: '123 Fashion Promenade, Heritage Square, Kochi, Kerala — 682001',
  announcementText: 'Complimentary Express Shipping Across India on Orders Above ₹999',
  codEnabled: true,
  onlinePayEnabled: true,
  notifyNewOrders: true,
  notifyLowStock: true,
  seoTitle: 'Fathima Ladis Collection | Premium Indian Women’s Fashion',
  seoDescription:
    'Shop Banarasi sarees, embroidered Anarkalis, festive sets, and co-ords across India.',
};

export function AdminProvider({ children }) {
  const [adminUser, setAdminUser] = useState(() => readJson(ADMIN_SESSION_KEY, null));
  const [sessionExpired, setSessionExpired] = useState(false);
  const [notifications, setNotifications] = useState(() =>
    mergeSeedById(ADMIN_NOTIFS_KEY, ADMIN_NOTIFICATIONS_INIT)
  );
  const [activityLogs, setActivityLogs] = useState(() =>
    mergeSeedById(ADMIN_LOGS_KEY, ADMIN_ACTIVITY_LOGS_INIT)
  );

  // Full Admin Store CRUD States
  const [adminProducts, setAdminProducts] = useState(() =>
    readJson(
      ADMIN_PRODUCTS_KEY,
      PRODUCTS.map((p) => ({
        ...p,
        status: 'Published',
        costPrice: Math.round(p.price * 0.58),
        createdAt: '2026-11-12',
      }))
    )
  );
  const [adminCategories, setAdminCategories] = useState(() =>
    readJson(ADMIN_CATEGORIES_KEY, INIT_CATEGORIES)
  );
  const [stockMovements, setStockMovements] = useState(() =>
    mergeSeedById(ADMIN_STOCK_LOGS_KEY, ADMIN_STOCK_MOVEMENTS_SEED)
  );
  const [adminOrders, setAdminOrders] = useState(() =>
    mergeSeedById('flc_orders_v1', SAMPLE_ORDERS).map((o) => ({
      ...o,
      paymentStatus:
        o.paymentStatus ||
        (o.paymentMethod?.includes('Online') || o.status === 'Delivered' ? 'Paid' : 'Pending'),
      codStatus:
        o.codStatus ||
        (o.paymentMethod === 'Cash on Delivery'
          ? o.status === 'Delivered'
            ? 'Collected'
            : o.status === 'Cancelled'
            ? 'Cancelled'
            : 'Pending Collection'
          : 'N/A'),
      courier: o.courier || 'BlueDart Express (Demo)',
      trackingId: o.trackingId || `BD${String(o.id).slice(-4)}992IN`,
      expectedDelivery: o.expectedDelivery || '2026-12-24',
      notes: o.notes || '',
    }))
  );
  const [adminReturns, setAdminReturns] = useState(() =>
    mergeSeedById('flc_returns_v1', SAMPLE_RETURNS)
  );
  const [adminCustomers, setAdminCustomers] = useState(() =>
    mergeSeedById(ADMIN_CUSTOMERS_KEY, ADMIN_CUSTOMERS_SAMPLE)
  );
  const [adminCoupons, setAdminCoupons] = useState(() =>
    readJson(ADMIN_COUPONS_KEY, INIT_COUPONS)
  );
  const [adminBanners, setAdminBanners] = useState(() =>
    readJson(
      ADMIN_BANNERS_KEY,
      HERO_SLIDES.map((b, idx) => ({ ...b, displayOrder: idx + 1, active: true }))
    )
  );
  const [adminReviews, setAdminReviews] = useState(() =>
    mergeSeedById(ADMIN_REVIEWS_KEY, [
      ...REVIEWS.map((r) => ({ ...r, status: 'Approved', moderationNote: '' })),
      ...ADMIN_REVIEWS_SEED,
    ])
  );
  const [staffList, setStaffList] = useState(() => readJson(ADMIN_STAFF_KEY, INIT_STAFF));
  const [rolesList, setRolesList] = useState(() => readJson(ADMIN_ROLES_KEY, ADMIN_ROLES));
  const [shippingConfig, setShippingConfig] = useState(() =>
    readJson(ADMIN_SHIPPING_KEY, INIT_SHIPPING)
  );
  const [websiteSettings, setWebsiteSettings] = useState(() =>
    readJson(ADMIN_SETTINGS_KEY, INIT_SETTINGS)
  );

  // Persist slices
  useEffect(() => {
    if (adminUser) localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(adminUser));
    else localStorage.removeItem(ADMIN_SESSION_KEY);
  }, [adminUser]);
  useEffect(() => localStorage.setItem(ADMIN_NOTIFS_KEY, JSON.stringify(notifications)), [notifications]);
  useEffect(() => localStorage.setItem(ADMIN_LOGS_KEY, JSON.stringify(activityLogs)), [activityLogs]);
  useEffect(() => localStorage.setItem(ADMIN_PRODUCTS_KEY, JSON.stringify(adminProducts)), [adminProducts]);
  useEffect(() => localStorage.setItem(ADMIN_CATEGORIES_KEY, JSON.stringify(adminCategories)), [adminCategories]);
  useEffect(() => localStorage.setItem(ADMIN_STOCK_LOGS_KEY, JSON.stringify(stockMovements)), [stockMovements]);
  useEffect(() => localStorage.setItem('flc_orders_v1', JSON.stringify(adminOrders)), [adminOrders]);
  useEffect(() => localStorage.setItem('flc_returns_v1', JSON.stringify(adminReturns)), [adminReturns]);
  useEffect(() => localStorage.setItem(ADMIN_CUSTOMERS_KEY, JSON.stringify(adminCustomers)), [adminCustomers]);
  useEffect(() => localStorage.setItem(ADMIN_COUPONS_KEY, JSON.stringify(adminCoupons)), [adminCoupons]);
  useEffect(() => localStorage.setItem(ADMIN_BANNERS_KEY, JSON.stringify(adminBanners)), [adminBanners]);
  useEffect(() => localStorage.setItem(ADMIN_REVIEWS_KEY, JSON.stringify(adminReviews)), [adminReviews]);
  useEffect(() => localStorage.setItem(ADMIN_STAFF_KEY, JSON.stringify(staffList)), [staffList]);
  useEffect(() => localStorage.setItem(ADMIN_ROLES_KEY, JSON.stringify(rolesList)), [rolesList]);
  useEffect(() => localStorage.setItem(ADMIN_SHIPPING_KEY, JSON.stringify(shippingConfig)), [shippingConfig]);
  useEffect(() => localStorage.setItem(ADMIN_SETTINGS_KEY, JSON.stringify(websiteSettings)), [websiteSettings]);

  const logActivity = (action, module, record, actorName) => {
    const entry = {
      id: `LOG-${Math.floor(600 + Math.random() * 399)}`,
      adminName: actorName || adminUser?.name || 'Admin',
      action,
      module,
      record,
      timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
    };
    setActivityLogs((prev) => [entry, ...prev].slice(0, 40));
  };

  const loginAdmin = (credentials = {}) => {
    const role = rolesList.find((r) => r.id === credentials.roleId) || rolesList[0];
    const nextAdmin = {
      ...DEMO_ADMIN_USER,
      name: credentials.name || DEMO_ADMIN_USER.name,
      email: credentials.email || DEMO_ADMIN_USER.email,
      roleId: role.id,
      roleLabel: role.name,
      rememberMe: Boolean(credentials.rememberMe),
      signedInAt: new Date().toISOString(),
    };
    setAdminUser(nextAdmin);
    setSessionExpired(false);
    logActivity('Signed in to Admin Portal (Demo)', 'Authentication', nextAdmin.email, nextAdmin.name);
    return nextAdmin;
  };

  const logoutAdmin = (expired = false) => {
    setAdminUser(null);
    setSessionExpired(Boolean(expired));
  };

  const switchDemoRole = (roleId) => {
    const role = rolesList.find((r) => r.id === roleId);
    if (!role || !adminUser) return;
    setAdminUser((prev) => ({ ...prev, roleId: role.id, roleLabel: role.name }));
    logActivity(`Switched preview role to ${role.name}`, 'Roles', role.name);
  };

  const hasPermission = (moduleKey) => {
    if (!adminUser) return false;
    const role = rolesList.find((r) => r.id === adminUser.roleId);
    if (!role) return false;
    if (role.permissions.includes('*')) return true;
    return role.permissions.includes(moduleKey);
  };

  // Product Actions
  const saveProduct = (prodData) => {
    const discountPercentage =
      prodData.mrp > prodData.price
        ? Math.round(((prodData.mrp - prodData.price) / prodData.mrp) * 100)
        : 0;
    if (prodData.id && adminProducts.some((p) => p.id === prodData.id)) {
      setAdminProducts((prev) =>
        prev.map((p) =>
          p.id === prodData.id ? { ...p, ...prodData, discountPercentage } : p
        )
      );
      logActivity('Updated product', 'Products', prodData.name);
    } else {
      const newId = `FLC-${Math.floor(200 + Math.random() * 799)}`;
      const nextProd = {
        ...prodData,
        id: newId,
        discountPercentage,
        rating: prodData.rating || 4.8,
        reviewCount: prodData.reviewCount || 0,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      setAdminProducts((prev) => [nextProd, ...prev]);
      logActivity('Created product', 'Products', nextProd.name);
    }
  };

  const deleteProduct = (id) => {
    const target = adminProducts.find((p) => p.id === id);
    setAdminProducts((prev) => prev.filter((p) => p.id !== id));
    if (target) logActivity('Deleted product', 'Products', target.name);
  };

  const duplicateProduct = (prod) => {
    const copy = {
      ...prod,
      id: `FLC-${Math.floor(200 + Math.random() * 799)}`,
      sku: `${prod.sku}-COPY`,
      name: `${prod.name} (Copy)`,
      slug: `${prod.slug}-copy-${Date.now().toString().slice(-4)}`,
      status: 'Draft',
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setAdminProducts((prev) => [copy, ...prev]);
    logActivity('Duplicated product', 'Products', copy.name);
  };

  const adjustVariantStock = (productId, variantKey, delta, reason = 'Manual adjustment') => {
    setAdminProducts((prev) =>
      prev.map((p) => {
        if (p.id !== productId) return p;
        const nextMap = { ...(p.variantStock || {}) };
        const current = Number(nextMap[variantKey] ?? 0);
        const updated = Math.max(0, current + Number(delta));
        nextMap[variantKey] = updated;
        const total = Object.values(nextMap).reduce((s, v) => s + Number(v || 0), 0);
        return { ...p, variantStock: nextMap, stockCount: total, inStock: total > 0 };
      })
    );
    const prod = adminProducts.find((p) => p.id === productId);
    setStockMovements((prev) => [
      {
        id: `MOV-${Date.now().toString().slice(-4)}`,
        sku: prod?.sku || productId,
        productName: prod?.name || productId,
        variant: variantKey.replace('-', ' / '),
        delta: delta > 0 ? `+${delta}` : String(delta),
        reason,
        date: new Date().toISOString().slice(0, 16).replace('T', ' '),
      },
      ...prev,
    ]);
    logActivity(`Adjusted stock (${delta > 0 ? `+${delta}` : delta})`, 'Inventory', `${prod?.sku} ${variantKey}`);
  };

  // Orders & Returns Actions
  const updateOrder = (orderId, updates) => {
    setAdminOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, ...updates } : o))
    );
    logActivity(
      `Updated order ${updates.status ? `to ${updates.status}` : 'details'}`,
      'Orders',
      `#${orderId}`
    );
  };

  const updateReturn = (returnId, updates) => {
    setAdminReturns((prev) =>
      prev.map((r) => (r.id === returnId ? { ...r, ...updates } : r))
    );
    logActivity(`Updated return to ${updates.status || 'reviewed'}`, 'Returns', returnId);
  };

  const markNotificationRead = (id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };
  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <AdminContext.Provider
      value={{
        adminUser,
        isAdminAuthenticated: Boolean(adminUser),
        sessionExpired,
        setSessionExpired,
        loginAdmin,
        logoutAdmin,
        switchDemoRole,
        hasPermission,
        notifications,
        unreadCount,
        markNotificationRead,
        markAllNotificationsRead,
        activityLogs,
        logActivity,
        // Catalog
        adminProducts,
        setAdminProducts,
        saveProduct,
        deleteProduct,
        duplicateProduct,
        adjustVariantStock,
        stockMovements,
        adminCategories,
        setAdminCategories,
        // Sales
        adminOrders,
        updateOrder,
        adminReturns,
        updateReturn,
        adminCustomers,
        setAdminCustomers,
        // Marketing & Finance
        adminCoupons,
        setAdminCoupons,
        adminBanners,
        setAdminBanners,
        adminReviews,
        setAdminReviews,
        shippingConfig,
        setShippingConfig,
        // Management & Settings
        staffList,
        setStaffList,
        rolesList,
        setRolesList,
        websiteSettings,
        setWebsiteSettings,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error('useAdmin must be used inside AdminProvider');
  return ctx;
}
