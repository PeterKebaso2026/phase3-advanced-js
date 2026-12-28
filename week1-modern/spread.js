// 1. Array spreading (non-mutating)
const greens = ["Sukuma", "Spinach"];
const fruit = ["Mangoes", "Avocados"];

const all = [...greens, ...fruit];
const copyGreens = [...greens];
const moreGreens = [...greens, "Kale"];
const firstGreens = ["Managu", ...greens];
console.log({ all, copyGreens, moreGreens, firstGreens });

// 2. Spreading into function arguments
const sales = [450, 1200, 80, 3000];
console.log("max(sales):", Math.max(sales)); // NaN
console.log("max(...sales):", Math.max(...sales)); // 3000

// 3. Object spreading & order matters
const product = { id: 3, name: "Sukuma", price: 20 };
const updated = { ...product, price: 25 };
const buggyOrder = { price: 999, ...product }; // overwritten back to 20
const withStock = { ...product, stockKg: 30 };
console.log({ updated, buggyOrder, withStock });

// 4. Merging defaults with saved settings
const defaults = { currency: "KSh", theme: "light", pageSize: 10 };
const saved = { theme: "dark" };
const settings = { ...defaults, ...saved };
console.log("settings:", settings);

// 5. Shallow copy trap demonstration
const order = { id: 1, items: ["Sukuma"] };
const shallowCopy = { ...order };
shallowCopy.items.push("Tomatoes");
console.log("Shared nested array:", {
  orderItems: order.items,
  copiedItems: shallowCopy.items,
});
