# Aureon — Sports Intelligence, Seen Differently

A cinematic front-end prototype for **Aureon**, an AI robot and sports video analytics agent. This is a design and UX prototype, not a production AI service: it has no backend, database, authentication, or live model connection.

The experience presents Aureon's layered **Aur1 / Aur2 / Aur3** intelligence system, multi-sport analysis, the **SIGNAL** studio podcast concept, prototype access plans, and a simulated conversational agent.

## Stack

- React 18 + TypeScript
- Vite 6
- Three.js particle core
- Framer Motion
- Lucide icons
- Syne, DM Sans, and IBM Plex Mono via Google Fonts

## Run locally

```bash
pnpm install
pnpm dev
```

The development server runs at `http://localhost:3000`.

Production build:

```bash
pnpm build
pnpm preview
```

The static output is written to `dist/`.

## Experience map

| Chapter | Route anchor | What it demonstrates |
| --- | --- | --- |
| Threshold | `#threshold` | Cinematic hero and WebGL Aureon Core |
| Presence | `#presence` | Robot/agent character, mission, principles, introduction film stage |
| Perception | `#perception` | Interactive footage-to-insight analysis chamber |
| Engines | `#engines` | Aur1, Aur2, and Aur3 layered engine explorer |
| Arenas | `#sports` | Six-sport intelligence selector and field visualization |
| Signal | `#signal` | Studio podcast concept, episode browser, and premiere dialog |
| Access | `#access` | Prototype plans, annual/monthly toggle, and comparison table |
| Closing | — | Final statement, contact actions, and footer |

Aureon chat is available from the floating launcher, header, and contextual "Ask Aureon" actions throughout the page.

## Project structure

```text
src/
  components/       Experience chapters, navigation, dialogs, chat, and visual systems
  data/content.ts   Engines, sports, episodes, plans, comparison rows, and scripted chat responses
  hooks/            Active-section and media-manifest hooks
  lib/              Chat event helpers
  styles/           Ordered design-system stylesheets
    base.css        Foundation, navigation, hero, and presence
    middle.css      Perception, engines, and arenas
    sections.css    Podcast, pricing, footer, dialogs, chat, and responsive rules
public/
  brand/            Processed Aureon logo, mark, favicon, and touch icon
  media/            Optional robot photo and introduction-video manifest
  manus-routes.json Route manifest
scripts/            Playwright visual and interaction QA scripts
```

## Add the official robot photos and introduction video

The presence chapter currently uses a finished brand-led fallback. To replace it with official media, add files under `public/media/` and update `public/media/manifest.json`:

```json
{
  "robot": "/media/aureon-robot.png",
  "introVideo": "/media/aureon-intro.mp4",
  "stills": [
    "/media/aureon-field-01.jpg",
    "/media/aureon-field-02.jpg"
  ]
}
```

- `robot` is rendered inside the presence media stage.
- `introVideo` is rendered in the "Meet Aureon" dialog with native controls.
- `stills` is reserved for future gallery use.

Use a transparent PNG or a clean cut-out for the robot image. Keep the intro video web-optimized (H.264 MP4 is the safest default).

## Prototype boundaries

- Pricing is illustrative and explicitly labeled as prototype commercial terms.
- Chat responses are scripted in `src/data/content.ts`; no AI request is made.
- Voice input is a simulated affordance, not microphone capture.
- The perception chamber and sports field are design demonstrations, not live computer vision.
- The SIGNAL player is a design preview; the YouTube channel is not connected.
- All CTAs open the simulated chat or scroll to the relevant chapter.

## Quality checks

With the development server running:

```bash
node scripts/interaction-check.mjs
node scripts/visual-check.mjs
```

The interaction suite covers chapter navigation, engine and sport switching, billing, dialogs, chat actions, voice simulation, mobile-menu focus trapping, responsive overflow, and reduced motion. The visual script writes screenshots to `/tmp/aureon-qa/`.

## Deployment

This is a static Vite site. Deploy `dist/` to any static host that supports SPA fallback to `index.html`. The route manifest is available at `/manus-routes.json`.

No environment variables, API keys, or server runtime are required.

## Brand

The supplied Aureon identity is preserved in `public/brand/`. Aureon Gold (`#D9B35B`) is the signature color; obsidian, bone, and muted mineral tones make up the rest of the system.

This prototype is provided for the Aureon project. Add an appropriate license before public redistribution.
