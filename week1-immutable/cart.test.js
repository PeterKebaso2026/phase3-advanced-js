import {
  lineTotal,
  addItem,
  prependItem,
  insertItemAt,
  removeItem,
  updateQty,
  sortCartBy,
  cartTotal,
} from "./cart.js";

const initialCart = Object.freeze([
  Object.freeze({ name: "Unga", qty: 1, price: 210 }),
]);

console.assert(lineTotal(initialCart[0]) === 210, "lineTotal failed");

const withSugar = addItem(initialCart, { name: "Sugar", qty: 2, price: 160 });
console.assert(initialCart.length === 1, "addItem mutated initialCart");
console.assert(withSugar.length === 2, "addItem failed to append");

const withMilkFirst = prependItem(withSugar, { name: "Milk", qty: 1, price: 65 });
console.assert(withMilkFirst[0].name === "Milk", "prependItem failed");
console.assert(withSugar[0].name === "Sugar", "prependItem mutated withSugar");

const inserted = insertItemAt(withSugar, { name: "Tea", qty: 1, price: 90 }, 1);
console.assert(inserted[1].name === "Tea", "insertItemAt failed");
console.assert(withSugar.length === 2, "insertItemAt mutated withSugar");

const receiptSnapshot = initialCart;
const updatedCart = updateQty(initialCart, "Unga", 3);
console.assert(receiptSnapshot[0].qty === 1, "snapshot changed on updateQty");
console.assert(updatedCart[0].qty === 3, "updateQty failed");

const sortedByPriceAsc = sortCartBy(inserted, (a, b) => a.price - b.price);
console.assert(sortedByPriceAsc[0].name === "Tea", "sortCartBy failed");
console.assert(inserted[0].name === "Sugar", "sortCartBy mutated inserted");

const afterRemove = removeItem(withSugar, "Unga");
console.assert(
  afterRemove.length === 1 && afterRemove[0].name === "Sugar",
  "removeItem failed"
);

console.assert(cartTotal(updatedCart) === 630, "cartTotal failed");

console.log("All Day 2 cart assertions passed.");
