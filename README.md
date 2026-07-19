# OpsDeck

OpsDeck is a dark-only operations dashboard built as a small pnpm workspace
monorepo.

## Getting started

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

The app is available at [http://localhost:3000](http://localhost:3000).

## Environment variables

- `NEXT_PUBLIC_MAPBOX_TOKEN` — optional Mapbox public token. Without it, the
  Live Ops map displays a setup placeholder.

Useful workspace commands:

```bash
pnpm lint
pnpm typecheck
pnpm build
```
