import {
  getCustomerName,
  getDeliveryFee,
  getFirstItemName,
  formatProductLabel,
  applyConfigDefaults,
} from "./reading.js";

const walkInOrder = { id: 1043, customer: null };
console.assert(
  getCustomerName(walkInOrder) === "Walk-in customer",
  "null customer fallback failed",
);
console.assert(
  getDeliveryFee(walkInOrder) === 0,
  "missing delivery fee failed",
);
console.assert(
  getFirstItemName(walkInOrder) === "No items",
  "missing items failed",
);

const zeroFeeOrder = {
  id: 1044,
  customer: { name: "Amina" },
  delivery: { fee: 0 },
  items: [{ name: "Unga (2kg)" }],
};
console.assert(
  getDeliveryFee(zeroFeeOrder) === 0,
  "0 delivery fee was replaced",
);
console.assert(
  getFirstItemName(zeroFeeOrder) === "Unga (2kg)",
  "first item failed",
);

console.assert(
  formatProductLabel({
    name: "Layer Mash",
    format: () => "Layer Mash (70kg)",
  }) === "Layer Mash (70kg)",
  "optional method call failed",
);
console.assert(
  formatProductLabel({ name: "Layer Mash" }) === "Layer Mash",
  "missing method fallback failed",
);

const settings = { pageSize: 0, title: "" };
const normalized = applyConfigDefaults(settings);
console.assert(normalized.currency === "KSh", "currency default failed");
console.assert(normalized.pageSize === 0, "??= overwrote 0 pageSize");
console.assert(normalized.title === "", "??= overwrote empty string title");
console.assert(!("currency" in settings), "applyConfigDefaults mutated input");

console.log("All Day 2 Chapter 4 reading assertions passed.");
