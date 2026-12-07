// What an order comes to, in euros, with shipping.

const SHIPPING = 6.9;
const FREE_SHIPPING_FROM = 80;

function shippingFor(subtotal) {
  return subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING;
}

function round(n) {
  return Math.round(n * 100) / 100;
}

export function totalOf(order) {
  // Each line is its price times how many.
  const subtotal = order.items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = shippingFor(subtotal);
  return { subtotal: round(subtotal), shipping, total: round(subtotal + shipping) };
}
