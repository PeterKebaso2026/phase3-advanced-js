export const setCustomerPhone = (order, phone) => ({
  ...order,
  customer: { ...order.customer, phone },
});

export const setItemQty = (order, itemName, qty) => ({
  ...order,
  items: order.items.map((item) =>
    item.name === itemName ? { ...item, qty } : item,
  ),
});

export const addOrderItem = (order, item) => ({
  ...order,
  items: [...order.items, item],
});
