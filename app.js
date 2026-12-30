import { runNetwork, validateNetwork } from "./runtime.js";
const log = document.getElementById("log"), q = document.getElementById("q");
let net = null, manifest = null;
const SAMPLES = ["Which nearby warung has cooking oil under Rp20,000 and can prepare it for pickup?", "Where can I buy rice and eggs?", "Draft an order for cooking oil and eggs at the cheapest open shop.", "What are the opening hours of each shop?"];
function add(cls, text) { const d = document.createElement("div"); d.className = "msg " + cls; d.textContent = text; log.appendChild(d); d.scrollIntoView({ block: "nearest" }); }
async function boot() {
  try {
    [manifest, net] = await Promise.all([fetch("./agent-manifest.json").then(r => r.json()), fetch("./warungweb.network.json").then(r => r.json())]);
    const v = validateNetwork(net, manifest);
    document.getElementById("net-status").textContent = v.ok ? `✓ valid — front agent ${v.front_man}, agents: ${v.agents.join(", ")}` : "✗ " + v.errors.join("; ");
    add("agent", "Hello! I am warung_front. My specialist agents can check stock, compare prices, and draft a pickup order. All demo shop data is fictional.");
  } catch (e) { document.getElementById("net-status").textContent = "failed to load network files: " + e.message; }
  const chips = document.getElementById("chips");
  for (const s of SAMPLES) { const b = document.createElement("button"); b.className = "chip"; b.textContent = s; b.onclick = () => { q.value = s; ask(); }; chips.appendChild(b); }
}
function ask() {
  const text = q.value.trim(); if (!text || !net) return;
  add("me", text); q.value = "";
  const r = runNetwork(net, manifest, text);
  add("agent", r.answer);
  const t = document.createElement("div"); t.className = "trace"; t.textContent = "Trace: " + r.trace.map(x => `${x.agent} → ${x.step}`).join(" · "); log.appendChild(t);
}
document.getElementById("send").onclick = ask;
q.addEventListener("keydown", e => { if (e.key === "Enter") ask(); });
const ks = document.getElementById("key-status");
document.getElementById("save-key").onclick = () => { localStorage.setItem("warungweb-byok", JSON.stringify({ router: document.getElementById("router").value, model: document.getElementById("model").value, key: document.getElementById("key").value })); ks.textContent = "Saved in this browser only."; };
document.getElementById("clear-key").onclick = () => { localStorage.removeItem("warungweb-byok"); document.getElementById("key").value = ""; ks.textContent = "Deleted."; };
boot();
