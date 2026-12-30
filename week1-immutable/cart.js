export const lineTotal = ({ qty, price }) => qty * price;

export const addItem = (cart, item) => [...cart, item];

export const removeItem = (cart, name) =>
  cart.filter((item) => item.name !== name);

export const updateQty = (cart, name, qty) =>
  cart.map((item) => (item.name === name ? { ...item, qty } : item));

export const cartTotal = (cart) =>
  cart.reduce((sum, item) => sum + lineTotal(item), 0);
