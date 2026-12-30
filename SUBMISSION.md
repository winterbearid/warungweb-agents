# Devpost submission draft — WarungWeb Agents (English)

**Project name:** WarungWeb Agents

**Tagline:** A discoverable agent network for Indonesian micro-shops.

## What it does
WarungWeb Agents turns small Indonesian shops (warung) into a discoverable agent
network on ordinary web technology. A visitor — or another agentic website — can
ask "Which nearby warung has cooking oil under Rp20,000 and can prepare it for
pickup?" The front agent delegates to stock and price specialists, returns a cited
shortlist (shop, price, stock, hours, pickup, source profile), and can draft —
never send or pay — a pickup order message for human confirmation. All demo shop
data is fictional and labelled as such.

## How it follows the open agentic web specification
The site publishes `agent-manifest.json` (network name, front agent, router
metadata, closed peer policy) and `warungweb.network.json`, a resolved data-only
network definition in the Neuro SAN model with four agents, JSON-Schema
invocation parameters, grounding/safety instructions, and deny-by-default private
context. `runtime.js` validates the network in the browser before running it and
shows an agent trace. Site actions (`get_shop_state`, `search_stock`,
`draft_order`) are declared in `actions.json` with read/write effect classes; the
write action requires human confirmation. `links.json` and a closed peer policy
mean no peer site is contacted without explicit visitor consent. An optional
BYOK panel keeps any visitor key in their own browser; the demo runtime is
deterministic, free, and makes no model call.

## How we built it
Plain HTML/CSS/JavaScript, zero dependencies, static hosting. Fictional shop
profiles in `shops.js`; actions in `site-actions.js`; validation + delegation in
`runtime.js`; chat UI in `index.html`/`app.js`. Tests: `node tests/test_warungweb.mjs` (10/10).

## Challenges
Keeping every claim grounded: agents may only cite published shop profiles, must
label demo data fictional, and must refuse to send orders or take payment.

## What's next
Let each real warung publish its own network, then enable consent-based peer
federation so neighbourhoods of shops can answer together.

## Checklist before submitting (deadline 12 Jan 2027 00:00 WITA)
- [ ] Join hackathon on Devpost with account A (free) — PARENT live browser
- [ ] Push repo public @winterbearid + GitHub Pages live URL, verify manifest/network fetch 200 + CORS note
- [ ] Screenshot of the working site (≥1)
- [ ] Video <2 min on YouTube/Vimeo public: site running + entrant explaining in own voice (NOT AI-generated) — see VIDEO_SCRIPT.md
- [ ] Paste description above, site URL, repo URL, video URL, screenshot
- [ ] Submit before deadline; do not submit before the human-voice video exists

## Links (verified 31 Dec 2026)
- Repository: https://github.com/winterbearid/warungweb-agents (public, main f4fb4387c865779fdf31609c23b8a1e3646996ef, repo page HTTP 200)
- Live demo (GitHub Pages, enable Settings > Pages > main/root, then verify 200): https://winterbearid.github.io/warungweb-agents/
- Agent manifest: https://winterbearid.github.io/warungweb-agents/agent-manifest.json
- Agent network: https://winterbearid.github.io/warungweb-agents/warungweb.network.json
