// WarungWeb browser runtime: validates the published network definition and
// runs its agent graph deterministically in the visitor's browser.
// No key, no model call, no peer contact, no payment. An optional BYOK
// router/key can be saved by the visitor (localStorage only); this demo
// runtime never transmits it anywhere.
import { ACTIONS } from "./site-actions.js";
import { idr } from "./shops.js";

export function validateNetwork(net, manifest) {
  const errors = [];
  if (!net || !Array.isArray(net.tools) || !net.tools.length) errors.push("network has no agents");
  const names = new Set();
  for (const a of net?.tools || []) {
    if (!a.name) errors.push("agent without name");
    if (names.has(a.name)) errors.push(`duplicate agent ${a.name}`);
    names.add(a.name);
    if (!a.function?.description) errors.push(`agent ${a.name} has no function description`);
    if (!a.instructions) errors.push(`agent ${a.name} has no instructions`);
  }
  const front = manifest?.networks?.[0]?.front_man;
  if (!front || !names.has(front)) errors.push("manifest front_man is not an agent in the network");
  for (const a of net?.tools || []) for (const t of a.tools || []) {
    if (t.startsWith("website_")) { if (!ACTIONS[t.slice(8)]) errors.push(`${a.name} references unknown site action ${t}`); }
    else if (!names.has(t) && !/^https:\/\//.test(t)) errors.push(`${a.name} references unknown agent/tool ${t}`);
  }
  if ((manifest?.allowed_peers || []).length && manifest?.peer_policy?.mode !== "closed") errors.push("peers allowed without closed peer policy");
  return { ok: errors.length === 0, errors, agents: [...names], front_man: front || null };
}

const ITEMS = ["cooking oil", "minyak goreng", "rice", "beras", "eggs", "telur", "sugar", "gula", "noodles", "mie", "coffee", "kopi"];
export function runNetwork(net, manifest, request) {
  const v = validateNetwork(net, manifest);
  if (!v.ok) return { ok: false, trace: [], answer: "Network failed validation: " + v.errors.join("; ") };
  const text = String(request || "").trim();
  const low = text.toLowerCase();
  const trace = [{ agent: "warung_front", step: "received request, delegating" }];
  const maxMatch = low.match(/under\s*rp?\s*([\d.,]+)/) || low.match(/di bawah\s*rp?\s*([\d.,]+)/);
  const max = maxMatch ? parseInt(maxMatch[1].replace(/[.,]/g, ""), 10) : null;
  const found = ITEMS.filter(i => low.includes(i));

  if (/draft|order|pesan/.test(low) && found.length) {
    trace.push({ agent: "order_draft_agent", step: "drafting pickup order (human confirmation required)" });
    const items = found.slice(0, 3).map(i => ({ item: i, quantity: 1 }));
    // cheapest shop carrying the first item
    const search = ACTIONS.search_stock({ item: found[0] });
    const shopId = search.results[0]?.shop_id || "warung-sinar";
    const d = ACTIONS.draft_order({ shop_id: shopId, items });
    return { ok: d.ok, trace, answer: d.ok ? `${d.note}\n\n${d.draft}` : d.reason, draft: d };
  }
  if (/hour|open|close|buka|tutup/.test(low) && !found.length) {
    trace.push({ agent: "stock_agent", step: "reading published shop profiles" });
    const s = ACTIONS.get_shop_state();
    return { ok: true, trace, answer: "Fictional demo shops and hours:\n" + s.shops.map(x => `• ${x.name} — ${x.area}, ${x.open}–${x.close}, pickup ${x.pickup ? "yes" : "no"}`).join("\n") };
  }
  if (found.length) {
    trace.push({ agent: "stock_agent", step: `searching stock for ${found.join(", ")}` });
    trace.push({ agent: "price_agent", step: max ? `ranking prices under ${idr(max)}` : "ranking prices cheapest first" });
    const blocks = [];
    for (const item of found.slice(0, 3)) {
      const r = ACTIONS.search_stock({ item, max_price_idr: max ?? undefined });
      if (!r.results.length) { blocks.push(`No fictional demo shop lists ${item}${max ? ` under ${idr(max)}` : ""}.`); continue; }
      blocks.push(`${item}${max ? ` under ${idr(max)}` : ""} (fictional demo data, cheapest first):\n` +
        r.results.map(h => `• ${h.shop} — ${h.item} ${h.price}, stock ${h.stock}, ${h.hours}, pickup ${h.pickup ? "yes" : "no"} [source: ${h.source}]`).join("\n"));
    }
    return { ok: true, trace, answer: blocks.join("\n\n") };
  }
  trace.push({ agent: "stock_agent", step: "no item recognised, listing catalogue" });
  const s = ACTIONS.get_shop_state();
  return { ok: true, trace, answer: "I can answer stock, price, and opening-hours questions, and draft a pickup order for human confirmation. Try: \"Which nearby warung has cooking oil under Rp20,000?\"\n\nFictional demo shops:\n" + s.shops.map(x => `• ${x.name} — ${x.items.join(", ")}`).join("\n") };
}
