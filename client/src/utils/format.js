export function formatPrice(n) {
  if (n >= 10000000) return `Rs. ${Number((n / 10000000).toFixed(2))} crore`
  return `Rs. ${Number((n / 100000).toFixed(2))} lakh`
}

export const formatFullPrice = (n) => `Rs. ${n.toLocaleString('en-IN')}`