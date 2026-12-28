# Codes — GoCode Vault

Fast, mobile-friendly Pokémon GO promo code hub featuring an interactive Pokéball loading reveal animation, active reward codes, redemption guide, and FAQ.

## Features

- **Pokéball Reveal Animation** — Tap any reward drop (or the hero Pokéball) to trigger a lightweight catch animation before revealing the code, with a skip option.
- **One-Tap Copy & Direct Redemption** — Copy the exact code to clipboard and jump straight to the official Pokémon GO Web Store offer redemption page.
- **Filter & Search** — Browse promo codes by category (`All`, `Items`, `Research`, `Avatar`, `Energy`) or search rewards live.
- **Local Progress Tracking** — Tracks which codes you have revealed and marked as redeemed using `localStorage` (no account or login required).
- **Shareable Direct Links** — Share `?reveal=CODE` links to open the Pokéball reveal modal for a specific code directly.
- **Responsive Design** — Daylight sky canvas with floating Pokémon companions on desktop and a compact strip on mobile/tablet, plus reduced-motion support.

## Getting Started

**Prerequisites:** Node.js (v18+ recommended)

```bash
npm install
npm run dev
```

The dev server starts at `http://localhost:3000`.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run TypeScript type-checking (`tsc --noEmit`) |

## Updating Promo Codes

Edit the `PROMO_CODES` array in [`src/data/codes.ts`](src/data/codes.ts) to add, update, or remove promo codes. Each entry automatically gets the reveal animation, copy button, official redeem link, and shareable `?reveal=CODE` URL.

## Disclaimer

Independent fan-built code reveal page. Pokémon GO and character names are trademarks of Nintendo, Niantic, and The Pokémon Company.
