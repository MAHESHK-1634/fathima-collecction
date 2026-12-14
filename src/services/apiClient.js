/**
 * API-ready client abstraction for future backend integration.
 * Currently serves curated local data cleanly without network dependencies.
 */
export const apiClient = {
  async resolveLocal(data, delayMs = 0) {
    if (delayMs > 0) {
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
    return data;
  },
};
