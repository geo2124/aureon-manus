# Aureon — Implementation & Design Plan

## Product intent

Aureon is a sports intelligence presence, not a conventional analytics dashboard. This project is a front-end design and UI/UX prototype for a cinematic product site: a persona-led introduction to Aureon, its Aur1/Aur2/Aur3 engines, multi-sport video intelligence, a YouTube-first podcast concept, pricing, and a simulated conversational concierge. There is no backend, database, authentication, payments, or real AI connection.

The approved blueprint is the product plan. This document records the implementation architecture and the design decisions used to execute it.

## Experience architecture

Single-page cinematic experience with anchored chapters, persistent navigation, and a conversational layer:

1. **Threshold** — hero with the AUREON wordmark, oversized promise, live WebGL "Aureon Core," system telemetry, and entry points.
2. **Presence** — Aureon as a character; official intro film and robot media placements, mission copy, operating principles.
3. **Perception** — interactive analysis lab showing footage → perception → tactical insight across three modes.
4. **Intelligence** — Aur engine explorer: Aur1 speed, Aur2 understanding, Aur3 foresight, with comparison profiles and use cases.
5. **Arena** — multi-sport selector with adaptive field visual and sport-specific intelligence outputs.
6. **Signal** — Aureon podcast universe: studio format, episode browser, guest concept, YouTube-first player treatment.
7. **Access** — pricing tiers with monthly/annual toggle, clear inclusions, and chat entry points.
8. **Conversation** — simulated Aureon chat with suggested prompts, typing states, voice-input affordance, and contextual navigation actions.
9. **Close** — final brand statement and footer.

## Technical approach

- React + TypeScript + Vite, static build, no server/database.
- `three` powers the signature Aureon Core: gold particle vortex, orbital rings, pointer parallax, reduced-motion fallback.
- `framer-motion` provides reveal choreography and accessible reduced-motion variants.
- `lucide-react` supplies restrained interface icons.
- Native CSS for layout, art direction, grain, gradients, and responsive behavior.
- No router: one route (`/`) with anchor navigation; a route manifest is included for the platform.
- Brand assets are local in `public/brand`; robot imagery and intro film are replaceable in `public/media`.
- Chat is entirely client-side, with a small intent-matching response engine and visible prototype labeling.
- Static output built with `pnpm install --frozen-lockfile && pnpm build` into `dist`.

## Project structure

```
aureon/
  plan.md                 Product and design decisions
  TODO.md                 Outcome-level delivery tracking
  app.config.ts           Project logo metadata
  index.html              Metadata, fonts, initial accessible shell
  public/
    brand/                Processed AUREON logo and mark
    media/                Reserved robot film and imagery
    manus-routes.json     Route manifest
  src/
    main.tsx              React entry
    App.tsx               Chapter composition and shared state
    data/content.ts       Engines, sports, episodes, plans, chat intents
    components/           Navigation, Hero, AureonCore, Presence, AnalysisLab,
                          EngineExplorer, Arena, Podcast, Pricing, ChatDock, Footer
    styles/global.css     Design system and responsive art direction
```

## Design direction

**Design Movement:** Cinematic Spatial Modernism — luxury aerospace interface language crossed with an editorial sports documentary.

**Core Principles**
- Aureon is a presence, not a product card: the intelligence is shown through motion, observation, and voice.
- Darkness is the stage; gold is the signal. Interface chrome recedes so the content and the core can breathe.
- Data behaves like choreography: overlays, tracks, and telemetry move with purpose rather than filling grids.
- Navigation stays quiet: the user always knows where they are without a heavy dashboard frame.

**Color Philosophy**
Obsidian (`#070706`) creates focus and premium restraint. Aureon Gold (`#D9B35B`) is the ownable signal color, referencing the logo's metallic spiral and the idea of value discovered in motion. Bone (`#F1EBDD`) keeps long-form copy warm and human. Oxidized bronze and cool graphite add depth without turning the site into a generic neon "AI" palette.

**Layout Paradigm**
An asymmetric orbital editorial: oversized type enters from the edges, media occupies wide cinematic fields, and chapter numbering lives on a fixed vertical rail. Sections alternate between full-bleed stage, split-screen evidence, and centered "instrument" moments. Avoid uniform card grids; repeated content is expressed as indexed lists, orbital selectors, or moving bands.

**Signature Elements**
- The Aureon Core: a slowly rotating gold particle vortex with fine orbital rings.
- Auric scan lines and calibration ticks: thin gold rules, reticles, and telemetry labels used sparingly.
- Chapter rail: a fixed left-hand index with number, label, and scroll progress.

**Interaction Philosophy**
Interactions should feel like tuning an instrument: hover reveals precision, clicks change the model of attention, scroll advances the mission. Every interaction has a visible state and a keyboard path. Nothing is hidden behind gratuitous complexity. Chat is always one action away.

**Animation**
- Hero entrance: staged opacity/translate over 900–1400 ms.
- Orbital motion: continuous, slow, low-amplitude; pauses for reduced motion.
- Section reveals: 600–900 ms with a custom ease (`cubic-bezier(.22,1,.36,1)`).
- Analysis mode changes: scanning sweep + overlay crossfade, not hard cuts.
- Cursor and pointer light: subtle 2–4 px parallax only on fine pointers.
- Reduced motion: no continuous rotation, no scroll-linked transforms, content remains fully legible.

**Typography System**
- Display: `Syne` 600–800, tight tracking, large clamp sizes; headlines feel architectural.
- Body: `DM Sans` 400–600, generous line height, maximum 62ch.
- Utility: `IBM Plex Mono` 400–500, uppercase, letter-spaced labels and telemetry.
- Hierarchy: mono kicker → display statement → short body → decisive action. Avoid long paragraphs in display contexts.

**Brand Essence**
Aureon is the seeing intelligence for sport — built for teams and creators who want to understand the game before it happens. Perceptive. Composed. Magnetic.

**Brand Voice**
Short, declarative, quietly confident. It observes rather than advertises.
- "The game has a new observer."
- "See the moment before it becomes one."

**Wordmark & Logo**
The supplied AUREON lockup is preserved as the primary brand signature. The gold spiral is extracted as a standalone mark for favicon, loading states, and the media frame; the full lockup anchors navigation and the closing frame. Do not redraw or substitute the wordmark.

**Signature Brand Color**
Aureon Gold — `#D9B35B`, with highlight `#F2D28A` and deep bronze `#8C6A2E`.

## Content assumptions

- Aur1: real-time perception, tagging, highlights, and fast clip retrieval.
- Aur2: tactical understanding, player/team performance, and coaching workflows.
- Aur3: multi-angle contextual and predictive intelligence for broadcast and elite operations.
- Sports covered: football, basketball, tennis, athletics, motorsport, cricket.
- Podcast working title: **SIGNAL**, a studio-produced Aureon conversation show with guests, published YouTube-first.
- Pricing is explicitly labeled as prototype/illustrative pricing and can be replaced with commercial terms.

## Media contract

`public/media/` is reserved for:
- `aureon-intro.mp4` (official introduction film)
- `aureon-robot.png` or `.webp` (hero/presence cutout, transparent preferred)
- `aureon-still-01.jpg` … (additional editorial stills)

Until those files arrive, the presence chapter uses a finished brand-led media stage rather than a broken image. The layout is designed for replacement without structural changes.
