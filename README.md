# WarungWeb Agents

A discoverable agent network for Indonesian micro-shops (*warung*), built for the
Cognizant Open Agentic Web Challenge (deadline 12 Jan 2027 00:00 WITA).

**All shop data is fictional demo data.** Nothing on this site sends an order or
takes payment.

## How it follows the Open Agentic Web specification (MVP Profile 0.3)

| Spec requirement | This site |
|---|---|
| Public conforming `.json` describing an agent network | `warungweb.network.json` — Neuro SAN-style data model: metadata, `llm_config`, `commondefs.replacement_strings`, and a `tools` array of 4 agents (`warung_front`, `stock_agent`, `price_agent`, `order_draft_agent`), each with a function description, JSON-Schema parameters, instructions, and callable tools |
| Manifest indexing the network | `agent-manifest.json` — network name, `front_man`, network file location, LLM router metadata, closed peer policy, linking exports, deployment and action metadata |
| Runtime that runs the network in the browser | `runtime.js` — validates the network (duplicate/missing agents, front agent, unknown tool references) before running, delegates front → specialists, and shows an execution trace |
| Interface for users/agents | `index.html` + `app.js` — chat UI with sample queries; the same files are machine-readable for other agents |
| Site actions | `actions.json` + `site-actions.js` — `get_shop_state` (read), `search_stock` (read), `draft_order` (write, requires human confirmation, never sends/pays) |
| Peer links / policy | `links.json` (no imports yet), `peer_policy.mode: "closed"`, `allowed_peers: []` — no peer is contacted without explicit visitor consent naming the origin |
| Optional LLM/BYOK configuration | Settings panel stores a visitor router/model/key in their own browser only; the demo runtime is deterministic, needs no key, and makes no model call |
| MCP metadata | `agent-mcp.json` — honestly declares no public MCP facade on this static bundle |

Grounding rules in the network definition force agents to cite the shop profile
behind every price/stock claim, label demo data as fictional, and never invent
prices, stock, or hours. Private context is deny-by-default.

## Run locally

```bash
python3 -m http.server 8080 --directory .
# open http://127.0.0.1:8080/
node tests/test_warungweb.mjs   # 10/10 PASS
```

No dependencies, no build step, no API key. Deploy the folder as-is to any
static HTTPS host (e.g. GitHub Pages).

## Try it

- "Which nearby warung has cooking oil under Rp20,000 and can prepare it for pickup?"
- "Where can I buy rice and eggs?"
- "Draft an order for cooking oil and eggs at the cheapest open shop."
- "What are the opening hours of each shop?"

## Honest limits

- Shop profiles are fictional; a production version would let each warung publish
  its own network and be discovered/called by other agentic websites after consent.
- The runtime is deterministic (no LLM call) so the demo is free and reproducible;
  the network definition carries `llm_config` and BYOK settings for a model-backed runtime.
- No peer federation is enabled yet (`allowed_peers` is empty, policy closed).
