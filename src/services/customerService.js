import { REVIEWS } from '../data/reviews';
import { apiClient } from './apiClient';

export const customerService = {
  getFeaturedReviews: () => apiClient.resolveLocal(REVIEWS),
};
