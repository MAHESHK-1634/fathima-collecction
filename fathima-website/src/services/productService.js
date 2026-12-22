import { PRODUCTS } from '../data/products';
import { CATEGORIES } from '../data/categories';
import { apiClient } from './apiClient';

export const productService = {
  getAllProducts: () => apiClient.resolveLocal(PRODUCTS),
  getCategories: () => apiClient.resolveLocal(CATEGORIES),
  getNewArrivals: () => PRODUCTS.filter((p) => p.isNew),
  getTrendingProducts: () => PRODUCTS.filter((p) => p.isTrending),
  getBestSellers: () => PRODUCTS.filter((p) => p.isBestSeller),
  getRecommendedProducts: () => PRODUCTS.filter((p) => p.isRecommended),
  getProductBySlug: (slug) => PRODUCTS.find((p) => p.slug === slug) || null,
  getProductsByIds: (ids = []) =>
    ids.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean),
};
