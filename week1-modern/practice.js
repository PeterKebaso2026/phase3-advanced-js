// 1. Positional unpacking
const topSales = [3000, 1200, 950];
const [first, second, third] = topSales;
console.log("Top sales:", first, second, third);

// 2. Skipping slots, defaults, and rest
const [gold, , bronze] = topSales;
const [a = 0, b = 0, c = 0, d = 0] = [500, 200];
const [winner, ...others] = topSales;
console.log({ gold, bronze, a, b, c, d, winner, others });

// 3. Swapping variables
let left = "Sukuma";
let right = "Tomatoes";
[left, right] = [right, left];
console.log("Swapped:", left, right);

// 4. Returning multiple values from a function
function minMax(numbers) {
  return [Math.min(...numbers), Math.max(...numbers)];
}
const [lowest, highest] = minMax([450, 1200, 80]);
console.log("Range:", { lowest, highest });

// 5. Destructuring Object.entries in loops
const prices = { tomatoes: 120, onions: 80, sukuma: 20 };
for (const [name, price] of Object.entries(prices)) {
  console.log(`${name}: KSh ${price}`);
}
