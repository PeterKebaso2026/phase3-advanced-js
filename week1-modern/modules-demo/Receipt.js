export const RECEIPT_WIDTH = 40;

export default function createReceipt(order) {
  return `Order #${order.id}: ${order.total}`;
}
