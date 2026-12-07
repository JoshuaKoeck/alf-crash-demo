import { createServer } from "node:http";
import { findOrder } from "./orders/store.js";
import { totalOf } from "./orders/total.js";

const port = Number(process.env.PORT) || 3000;

function send(res, status, body) {
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(body));
}

const server = createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  if (url.pathname === "/") return send(res, 200, { ok: true, see: "/orders/1001/total" });

  const match = url.pathname.match(/^\/orders\/(\w+)\/total$/);
  if (match) {
    const order = findOrder(match[1]);
    if (!order) return send(res, 404, { error: "no such order" });
    return send(res, 200, totalOf(order));
  }
  send(res, 404, { error: "not found" });
});

server.listen(port, () => console.log(`orders listening on ${port}`));
