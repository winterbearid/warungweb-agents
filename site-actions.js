import { SHOPS, idr } from "./shops.js";

// Site actions registered with the runtime. Reads are free; draft_order only
// produces text for human confirmation — it never sends or pays anything.
export function get_shop_state() {
  return { ok: true, fictional_data: true, shops: SHOPS.map(s => ({ id: s.id, name: s.name, area: s.area, open: s.open, close: s.close, pickup: s.pickup, items: s.catalogue.map(c => c.item) })) };
}
export function search_stock({ item, max_price_idr } = {}) {
  const q = String(item || "").toLowerCase().trim();
  if (!q) return { ok: false, reason: "Tell me which item to search for." };
  const hits = [];
  for (const s of SHOPS) for (const c of s.catalogue) {
    if (c.item.toLowerCase().includes(q) || c.aliases.some(a => q.includes(a) || a.includes(q))) {
      if (max_price_idr != null && c.price_idr > max_price_idr) continue;
      hits.push({ shop_id: s.id, shop: s.name, area: s.area, hours: `${s.open}–${s.close}`, pickup: s.pickup, item: c.item, price_idr: c.price_idr, price: idr(c.price_idr), stock: c.stock, source: `shop profile ${s.id}` });
    }
  }
  hits.sort((a, b) => a.price_idr - b.price_idr);
  return { ok: true, fictional_data: true, query: q, max_price_idr: max_price_idr ?? null, results: hits };
}
export function draft_order({ shop_id, items } = {}) {
  const shop = SHOPS.find(s => s.id === shop_id);
  if (!shop) return { ok: false, reason: `Unknown shop: ${shop_id}` };
  if (!Array.isArray(items) || !items.length) return { ok: false, reason: "Add at least one item." };
  const lines = []; let total = 0;
  for (const it of items) {
    const c = shop.catalogue.find(x => x.item.toLowerCase().includes(String(it.item).toLowerCase()) || x.aliases.some(a => String(it.item).toLowerCase().includes(a)));
    if (!c) return { ok: false, reason: `${shop.name} does not list "${it.item}" in this fictional demo.` };
    const qty = Math.max(1, Math.floor(it.quantity || 1));
    total += c.price_idr * qty;
    lines.push(`${qty} × ${c.item} @ ${idr(c.price_idr)} = ${idr(c.price_idr * qty)}`);
  }
  return { ok: true, fictional_data: true, sent: false, paid: false, shop: shop.name, total_idr: total,
    draft: `Hello ${shop.name}, I would like to pick up:\n${lines.join("\n")}\nTotal (fictional demo prices): ${idr(total)}\nPlease confirm availability. Thank you!`,
    note: "Draft only — nothing was sent and nothing was paid. A human must review and send it." };
}
export const ACTIONS = { get_shop_state, search_stock, draft_order };
