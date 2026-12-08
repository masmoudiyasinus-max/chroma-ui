# Adopted Open-Source Tools & Libraries

## 1. `@material/material-color-utilities`
- **Purpose:** Official perceptual HCT (Hue, Chroma, Tone) color engine for dynamic light/dark scheme generation, tonal palettes, and WCAG contrast computation.
- **When to use:** Inside `packages/core/src/theme/` for `generateThemeTokens()` and contrast checks. Never hand-roll perceptual color math.

## 2. `radix-ui` (Unified Package)
- **Purpose:** Silent, accessible headless UI primitives (Dialog, DropdownMenu, Select, Tabs, Switch, Tooltip) handling focus trapping, ARIA roles, portals, and keyboard navigation.
- **When to use:** For all interactive overlay, selection, tab, and toggle components in `packages/core/src/components/`.

## 3. `lucide-react`
- **Purpose:** Crisp, MIT-licensed SVG icon set for showcase previews and built-in component indicators (checkmarks, chevrons, close buttons, spinners).
- **When to use:** In `packages/core` internal indicators and `apps/showcase` UI.

## 4. `tsup` + `vite` + `vitest` + `biome`
- **Purpose:**
  - `tsup`: Bundle `@chroma-ui/react` to ESM + `.d.ts` declarations (`pnpm --filter @chroma-ui/react build`).
  - `vite`: Run and build the `apps/showcase` interactive studio (`pnpm --filter @chroma-ui/showcase dev|build`).
  - `vitest`: Run real invariant unit/component tests on the HCT color engine and React components (`pnpm test`).
  - `biome`: Sub-millisecond lint & format (`biome check --write .`).
- **When to use:** At every milestone boundary and before final verification.
