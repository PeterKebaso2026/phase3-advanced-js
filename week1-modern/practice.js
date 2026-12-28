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
const member = {
  id: 3,
  name: "Akinyi Achieng",
  phone: "0733444555",
  county: "Kisumu",
};

// 1. Basic unpacking & renaming/defaults
const { name, phone } = member;
const { name: fullName, county: home = "Unknown", savings = 0 } = member;
console.log({ name, phone, fullName, home, savings });

// 2. Nested destructuring
const order = {
  id: 1042,
  customer: { name: "Brian Otieno", phone: "0722111222" },
  delivery: { area: "Kilimani", fee: 150 },
};
const {
  id,
  customer: { name: customerName },
  delivery: { fee },
} = order;
console.log({ id, customerName, fee });

// 3. Function parameters & options default
function memberLabel({ name: labelName, county = "Unknown" }) {
  return `${labelName} (${county})`;
}

function formatKsh(amount, { decimals = 0, prefix = "KSh " } = {}) {
  const options = { minimumFractionDigits: decimals };
  return prefix + amount.toLocaleString("en-KE", options);
}

console.log(memberLabel(member));
console.log(formatKsh(1500));
console.log(formatKsh(1500, { decimals: 2 }));

// 4. Array methods with destructuring
const members = [
  { name: "Wanjiru", paid: 3000 },
  { name: "Otieno", paid: 1500 },
];
const names = members.map(({ name: memberName }) => memberName);
const total = members.reduce((sum, { paid }) => sum + paid, 0);
console.log({ names, total });
