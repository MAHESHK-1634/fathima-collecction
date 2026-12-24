/**
 * Returns true when an order has reached completion (Delivered / Completed)
 * and belongs in the Order History archive rather than active Orders.
 */
export function isCompletedOrder(order) {
  const status = order?.status || '';
  return status === 'Delivered' || status === 'Completed';
}
