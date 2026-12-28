// 1. Rest parameters (must be last)
function total(...amounts) {
  return amounts.reduce((sum, amount) => sum + amount, 0);
}

function receipt(customer, ...items) {
  return `${customer}: ${items.join(", ")}`;
}

console.log("totals:", {
  one: total(450),
  many: total(450, 1200, 80),
  empty: total(),
});
console.log(receipt("Amina", "Sukuma", "Tomatoes"));

// 2. Rest in array destructuring
const [first, ...remaining] = ["Wanjiru", "Otieno", "Akinyi"];
console.log({ first, remaining });

// 3. Rest in object destructuring (omitting sensitive fields)
const user = {
  id: 7,
  name: "Chebet",
  email: "chebet@example.com",
  passwordHash: "x8f9a2b1",
};
const { passwordHash, ...publicUser } = user;
console.log("publicUser:", publicUser);

// 4. Safe max for large arrays (avoids argument-spread limits)
const sales = [450, 1200, 80, 3000];
const maxSale = sales.reduce(
  (max, value) => (value > max ? value : max),
  -Infinity,
);
console.log("maxSale:", maxSale);
