import { SAMPLE_ORDERS } from '../data/orders';
import { apiClient } from './apiClient';

export const orderService = {
  getOrders: () => apiClient.resolveLocal(SAMPLE_ORDERS),
};
