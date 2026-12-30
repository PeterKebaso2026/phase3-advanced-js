export const emptyCart = Object.freeze({
  items: Object.freeze([]),
  discountPercent: 0,
});

export const removeItem = (cart, id) => ({
  ...cart,
  items: cart.items.filter((item) => item.id !== id),
});

export const changeQty = (cart, id, qty) => {
  if (qty <= 0) return removeItem(cart, id);
  return {
    ...cart,
    items: cart.items.map((item) =>
      item.id === id ? { ...item, qty } : item
    ),
  };
};

export const addItem = (cart, product, qty = 1) => {
  const existing = cart.items.find((item) => item.id === product.id);
  if (existing) {
    return changeQty(cart, product.id, existing.qty + qty);
  }
  return {
    ...cart,
    items: [...cart.items, { ...product, qty }],
  };
};

export const applyDiscount = (cart, percent) => {
  const clamped = Math.min(50, Math.max(0, percent));
  return { ...cart, discountPercent: clamped };
};

export const itemCount = ({ items = [] }) =>
  items.reduce((sum, { qty = 0 }) => sum + qty, 0);

export const subtotal = ({ items = [] }) =>
  items.reduce((sum, { qty = 0, price = 0 }) => sum + qty * price, 0);

export const total = (cart) =>
  Math.round(subtotal(cart) * (1 - (cart.discountPercent ?? 0) / 100));

export const customerLabel = (order) =>
  order?.customer?.name ?? "Walk-in customer";

// --- Verification assertions ---
const unga = { id: 1, name: "Unga (2kg)", price: 210 };
const sugar = { id: 2, name: "Sugar (1kg)", price: 150 };

const c1 = addItem(emptyCart, unga);
const c2 = addItem(c1, sugar, 2);
const c3 = addItem(c2, unga); // unga again: qty becomes 2
const c4 = changeQty(c3, 2, 0); // removes sugar

console.assert(subtotal(c2) === 510, "subtotal of c2");
console.assert(c3.items.length === 2, "unga not duplicated");
console.assert(c3.items[0].qty === 2, "unga qty increased");
console.assert(c4.items.length === 1, "qty 0 removes item");
console.assert(c1.items[0].qty === 1, "c1 was not changed");
console.assert(emptyCart.items.length === 0, "emptyCart not changed");

const c5 = { ...c2, discountPercent: 10 };
console.assert(total(c5) === 459, "discount");

// Practice checks
const cDiscountHigh = applyDiscount(c2, 85);
const cDiscountLow = applyDiscount(c2, -10);
console.assert(cDiscountHigh.discountPercent === 50, "discount clamped to 50");
console.assert(cDiscountLow.discountPercent === 0, "discount clamped to 0");
console.assert(c2.discountPercent === 0, "c2 discount mutated");

console.assert(itemCount(emptyCart) === 0, "empty itemCount");
console.assert(itemCount(c2) === 3, "c2 itemCount");
console.assert(itemCount(c3) === 4, "c3 itemCount");

console.assert(
  customerLabel({ customer: null }) === "Walk-in customer",
  "null customer label"
);
console.assert(
  customerLabel({}) === "Walk-in customer",
  "missing customer label"
);
console.assert(
  customerLabel({ customer: { name: "Amina" } }) === "Amina",
  "named customer label"
);

console.log("All checks finished");
