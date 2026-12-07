// The shop's orders. In real life they'd come from Postgres; here they're kept in memory.
const orders = new Map([
  ["1001", { id: "1001", customer: "Mia", items: [{ name: "Speckled mug", price: 28, qty: 2 }, { name: "Small bowl", price: 22, qty: 1 }] }],
  ["1002", { id: "1002", customer: "Jonas", items: [{ name: "Vase, tall", price: 64, qty: 1 }] }],
  // Gift cards were added later: they have an amount, and no items.
  ["1003", { id: "1003", customer: "Lea", type: "gift_card", amount: 50 }],
]);

export function findOrder(id) {
  return orders.get(id);
}
