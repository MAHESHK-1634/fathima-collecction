import { PRODUCTS } from '../data/products';
import { CATEGORIES } from '../data/categories';
import { SAMPLE_ORDERS, SAMPLE_RETURNS } from '../data/orders';
import { REVIEWS } from '../data/reviews';
import { ADMIN_CUSTOMERS_SAMPLE, SALES_SERIES } from '../data/adminData';
import { apiClient } from './apiClient';

function readStoredList(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export const adminService = {
  getDashboardSnapshot(dateFactor = 1) {
    const liveOrders = readStoredList('flc_orders_v1', SAMPLE_ORDERS);
    const liveReturns = readStoredList('flc_returns_v1', SAMPLE_RETURNS);
    const liveReviews = readStoredList('flc_user_reviews_v1', REVIEWS);

    const baseRevenue = 329800;
    const extraOrderRevenue = liveOrders
      .filter((o) => !SAMPLE_ORDERS.some((s) => s.id === o.id))
      .reduce((sum, o) => sum + (o.total || 0), 0);

    const totalRevenue = Math.round(baseRevenue * dateFactor + extraOrderRevenue);
    const totalOrders = Math.max(
      liveOrders.length,
      Math.round(95 * dateFactor) + (liveOrders.length - SAMPLE_ORDERS.length)
    );
    const pendingOrders = liveOrders.filter(
      (o) => o.status === 'Processing' || o.status === 'Order Placed' || o.status === 'Shipped'
    ).length;
    const completedOrders = Math.max(
      liveOrders.filter((o) => o.status === 'Delivered').length,
      Math.round(78 * dateFactor)
    );
    const lowStockProducts = PRODUCTS.filter((p) => p.stockCount <= 8 || !p.inStock);

    const topSellingProducts = [...PRODUCTS]
      .sort((a, b) => b.reviewCount - a.reviewCount)
      .slice(0, 5);

    const bestSellingCategories = CATEGORIES.map((cat, idx) => ({
      ...cat,
      revenue: Math.round((145000 - idx * 18500) * dateFactor),
      ordersShare: Math.max(8, 28 - idx * 4),
    }));

    return {
      kpis: {
        totalRevenue,
        totalOrders,
        totalCustomers: Math.max(ADMIN_CUSTOMERS_SAMPLE.length, Math.round(248 * dateFactor)),
        totalProducts: PRODUCTS.length,
        pendingOrders,
        completedOrders,
        returnRequests: liveReturns.length,
        lowStockCount: lowStockProducts.length,
      },
      recentOrders: liveOrders.slice(0, 5),
      recentCustomers: ADMIN_CUSTOMERS_SAMPLE,
      lowStockProducts: lowStockProducts.slice(0, 5),
      pendingReturns: liveReturns,
      latestReviews: liveReviews.slice(0, 4),
      topSellingProducts,
      bestSellingCategories,
      salesSeries: SALES_SERIES,
    };
  },

  async fetchDashboard(dateFactor = 1) {
    return apiClient.resolveLocal(this.getDashboardSnapshot(dateFactor));
  },
};
