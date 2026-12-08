# Chroma UI (`@chroma-ui/react`)

Custom React + TypeScript Design System combining dynamic HCT color generation, 5-level surface hierarchy, state layers, and accessible Radix UI primitives with a clean modern visual identity.

## Workspace Structure

- `packages/core` (`@chroma-ui/react`) — Installable React component library, HCT theme engine, and standalone scoped stylesheet (`@chroma-ui/react/styles.css`).
- `apps/showcase` (`@chroma-ui/showcase`) — Interactive Theme Studio, Color & Contrast Inspector, Component Playground, and Real-World Templates preview.

## Quick Start

```bash
pnpm install
pnpm build:lib
pnpm dev
```

## Using `@chroma-ui/react` in Your Projects

```tsx
import '@chroma-ui/react/styles.css';
import { ThemeProvider, ToastProvider, Button } from '@chroma-ui/react';

export function App() {
  return (
    <ThemeProvider
      defaultSeedColor="#4F46E5"
      defaultMode="light"
      defaultVariant="tonal"
      defaultRadiusScale="modern"
    >
      <ToastProvider>
        <Button variant="filled">Launch Workspace</Button>
      </ToastProvider>
    </ThemeProvider>
  );
}
```

## Verification Commands

```bash
pnpm lint
pnpm test
pnpm typecheck
pnpm build
```

## Cloud Deployment & Indexing (Vercel)

- Live production site: https://chroma-ui-theta.vercel.app
- Configured via [vercel.json](./vercel.json) (`pnpm build` -> `apps/showcase/dist`).
- Search-engine indexing enabled via [robots.txt](./apps/showcase/public/robots.txt), [sitemap.xml](./apps/showcase/public/sitemap.xml), and Open Graph / canonical tags in [index.html](./apps/showcase/index.html).

```bash
pnpm dlx vercel login
pnpm run deploy
```

## License

MIT — see [LICENSE](./LICENSE).
