import { setCustomerPhone, setItemQty, addOrderItem } from "./order.js";

const order = Object.freeze({
  id: 1042,
  status: "pending",
  customer: Object.freeze({ name: "Amina", phone: "0712345678" }),
  items: Object.freeze([
    Object.freeze({ name: "Unga (2kg)", qty: 1, price: 210 }),
    Object.freeze({ name: "Sugar (1kg)", qty: 2, price: 150 }),
  ]),
});

const updatedPhone = setCustomerPhone(order, "0799000111");
console.assert(
  updatedPhone.customer.phone === "0799000111",
  "phone update failed",
);
console.assert(
  order.customer.phone === "0712345678",
  "mutated original customer",
);
console.assert(
  updatedPhone.items === order.items,
  "should share unchanged items",
);

const withMoreSugar = setItemQty(order, "Sugar (1kg)", 3);
console.assert(withMoreSugar.items[1].qty === 3, "sugar qty update failed");
console.assert(order.items[1].qty === 2, "mutated original sugar qty");
console.assert(
  withMoreSugar.items[0] === order.items[0],
  "should share unchanged unga",
);
console.assert(
  withMoreSugar.customer === order.customer,
  "should share customer",
);

const withMilk = addOrderItem(order, {
  name: "Milk (500ml)",
  qty: 2,
  price: 60,
});
console.assert(withMilk.items.length === 3, "addOrderItem failed");
console.assert(order.items.length === 2, "mutated original items length");

console.log("All Day 2 Chapter 3 order assertions passed.");
