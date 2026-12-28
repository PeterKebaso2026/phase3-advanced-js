const members = [
  { id: 1, name: "Wanjiru Kamau", payments: [1000, 1000, 1000] },
  { id: 2, name: "Otieno Odhiambo", payments: [1000, 500] },
  { id: 3, name: "Akinyi Achieng", payments: [3200] },
];

const totalPaid = ({ payments }) => payments.reduce((sum, p) => sum + p, 0);
const summary = (member) => `${member.name}: KSh ${totalPaid(member)}`;

const addPayment = (list, id, amount) =>
  list.map((m) =>
    m.id === id ? { ...m, payments: [...m.payments, amount] } : m,
  );

console.log(members.map(summary));

const updated = addPayment(members, 2, 500);
console.log("Original member 2 total:", totalPaid(members[1]));
console.log("Updated member 2 total:", totalPaid(updated[1]));

const [top] = [...members].sort((a, b) => totalPaid(b) - totalPaid(a));
console.log("Top member:", summary(top));

const describe = ({ name, county = "Nairobi" }) => `${name} (${county})`;
console.log(describe({ name: "Amina" }));
console.log(describe({ name: "Amina", county: "Kisii" }));

const average = (...numbers) =>
  numbers.length === 0
    ? 0
    : numbers.reduce((sum, n) => sum + n, 0) / numbers.length;
console.log("average:", average(), average(10, 20, 30));

const user = { id: 1, name: "Kibet", pin: "1234", email: "k@example.com" };
const { pin, ...safeUser } = user;
console.log("safeUser:", safeUser);
