export const VAT_RATE = 0.16;

export function formatKsh(amount) {
  return `KSh ${amount.toLocaleString('en-KE')}`;
}

export function addVat(amount) {
  return Math.round(amount * (1 + VAT_RATE));
}

function roundToShilling(x) {
  return Math.round(x);
}
