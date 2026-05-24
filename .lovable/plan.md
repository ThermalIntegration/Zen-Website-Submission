## Zen Group website — build plan

A single-page corporate site for Zen Group built in the selected "Architectural technical" direction: deep canvas (#09090b) with teal accent (#2dd4bf), Geist + Geist Mono, animated border-trace cards.

### Pages / routes
- `/` — Home (all sections on one scroll)
- `/branches/$slug` — light detail page per product (optional follow-up; not in this build unless requested)

For this build: single homepage only. Nav links scroll to in-page anchors.

### Sections (top to bottom)
1. **Sticky nav** — Zen logo, links (Branches, Infrastructure, Treasury, OTC), live "$15M total flow" pill, Enterprise Login button.
2. **Hero** — "THE NEW ZENITH OF LIQUIDITY." headline, supporting copy, two metric blocks ($15M current processing, 99.999% uptime), right-side visual panel with generated architectural crystal image + overlaid validator status card.
3. **Live ticker strip** — thin band under hero with scrolling metrics (volume routed, deals processed, validators, OTC daily flow).
4. **Product branch grid (6 cards)** — ZenWallet, ZenPays, ZenOTC, ZenPulse, CapitalX, Atlas Rails. Each card: status dot, title, one-line description, hover reveals "RISK_VECTOR" / "STATUS" metadata + arrow link. Animated teal border trace on hover (`.trace-anim`).
5. **Operational Core (Sprint highlights)** — 3-card subsection covering Sub-Second Rollout, Seedless Recovery, ZenOTC Engine (from the prototype).
6. **Treasury Reconciliation** — Bordered framed section: left = ZenPays pitch, right = 2x2 grid of metadata fields (Supplier_ID, Tax_Code, Jurisdiction, Recon_State).
7. **Numbers band** — $5M received / $10M daily OTC / $50M+ pipeline on dark surface with teal labels.
8. **Footer** — Zen mark, copyright, security/API/legal links.

### Design tokens (copied verbatim from chosen direction)
- `--background`: oklch equiv of #09090b (canvas)
- `--surface`: #121214
- `--accent` (border-glow): #2dd4bf
- `--muted`: #71717a
- Fonts: Geist (sans) + Geist Mono via Google Fonts in `__root.tsx`
- Custom keyframes: `border-trace` (clip-path rotation), `ticker` (horizontal scroll), `fade-up` for scroll-in

All tokens defined in `src/styles.css` using oklch where possible. Semantic classes only — no raw hex in components.

### Components to create
- `src/routes/index.tsx` — page assembly
- `src/components/zen/Nav.tsx`
- `src/components/zen/Hero.tsx`
- `src/components/zen/Ticker.tsx`
- `src/components/zen/BranchGrid.tsx` (6 cards with data array)
- `src/components/zen/OperationalCore.tsx`
- `src/components/zen/TreasurySection.tsx`
- `src/components/zen/NumbersBand.tsx`
- `src/components/zen/Footer.tsx`

### Assets
Generate one hero image (`src/assets/zen-crystal.jpg`) — minimalist 3D architectural crystal render in slate + teal lighting.

### SEO
Update `__root.tsx` and `index.tsx` `head()` with Zen-specific title, description, og tags. Single H1 on home.

### Out of scope (ask later)
- Login / auth flow
- Per-branch detail subpages
- Real backend / live ticker data (values are static for now)
- Multi-page nav (About, Contact, Compliance pages)

Ready to build on approval.