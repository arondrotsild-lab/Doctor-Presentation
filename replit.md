# Летние тревоги: гипергидроз и кольца Венеры

Презентация из 21 слайда о гипергидрозе и кольцах Венеры.

## Run & Operate

- `pnpm install --frozen-lockfile` — install workspace dependencies
- `pnpm --filter @workspace/letnie-trevogi run dev` — run the slide deck locally; the managed workflow supplies `PORT` and `BASE_PATH`
- `pnpm --filter @workspace/letnie-trevogi run typecheck` — typecheck the slide deck
- `pnpm --filter @workspace/letnie-trevogi run validate-slides` — validate the slide manifest and slide count
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages

The deck is served at `/letnie-trevogi/` in the Replit preview. Individual slides are available at `/letnie-trevogi/slide1` through `/letnie-trevogi/slide21`.

## Stack

- pnpm workspaces, Node.js 20, TypeScript 5.9
- Slides: React, Vite, Tailwind CSS, Wouter

## Where things live

- `artifacts/letnie-trevogi/src/App.tsx` — presentation shell and slide navigation
- `artifacts/letnie-trevogi/src/data/` — slide data and content
- `artifacts/letnie-trevogi/src/index.css` — deck-wide styling and theme
- `artifacts/letnie-trevogi/.replit-artifact/artifact.toml` — preview path and managed service configuration
- `attached_assets/` — source and generated image assets

## Architecture decisions

- The existing slides artifact and Vite setup are preserved rather than migrated or restructured.
- The managed artifact workflow supplies `PORT=25912` and `BASE_PATH=/letnie-trevogi/`.

## Product

The project currently provides a browsable 21-slide presentation.

## User preferences

No additional preferences recorded.

## Gotchas

- Run the deck through its managed workflow so the required `PORT` and `BASE_PATH` variables are present.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
