export const lineTotal = ({ qty, price }) => qty * price;

export const addItem = (cart, item) => [...cart, item];

export const prependItem = (cart, item) => [item, ...cart];

export const insertItemAt = (cart, item, index) => [
  ...cart.slice(0, index),
  item,
  ...cart.slice(index),
];

export const removeItem = (cart, name) =>
  cart.filter((item) => item.name !== name);

export const updateQty = (cart, name, qty) =>
  cart.map((item) => (item.name === name ? { ...item, qty } : item));

export const sortCartBy = (cart, compareFn) => [...cart].sort(compareFn);

export const cartTotal = (cart) =>
  cart.reduce((sum, item) => sum + lineTotal(item), 0);
