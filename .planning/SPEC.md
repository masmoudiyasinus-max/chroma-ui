# Chroma UI (`@chroma-ui/react`) — Technical Specification

## Vision & Identity
A clean, modern, custom React + TypeScript Design System for personal websites, interactive dashboards, AI tools, and landing pages. Inspired by Material Design 3's token architecture (HCT dynamic color generation, 5-level surface hierarchy, semantic on-color contrast pairs, state layers, and structured motion) with a sharper, contemporary, non-bloated visual identity.

## Architectural Decisions (Locked via User Interview)
- **Audience:** Private/personal design system package used across multiple personal web projects (`@chroma-ui/react`) + interactive Theme Studio & Component Showcase (`apps/showcase`).
- **Target Sites:** Interactive web apps/dashboards, AI/productivity tools, and landing/content pages.
- **Language / Direction (V1):** English (LTR), structured with CSS logical properties (`padding-inline`, `margin-inline`, `inset-inline`, etc.) for clean future RTL expansion.
- **Color Engine:** Single seed hex color -> full light & dark schemes via `@material/material-color-utilities` (`Hct`, `SchemeTonalSpot`, `SchemeVibrant`, `SchemeMonochrome`, `SchemeContent`, `MaterialDynamicColors`, `Contrast`), plus harmonized `success` and `warning` semantic palettes and runtime `contrastLevel` + `radiusScale`.
- **Accessibility & Behavior:** Powered by unified `radix-ui` primitives for Switch, Tabs, Dialog, DropdownMenu, Select, and Tooltip.
- **Styling Delivery:** Zero-Tailwind-required scoped CSS (`@chroma-ui/react/styles.css`) driven by `--cu-*` CSS custom properties.

## Core Deliverables (V1)
1. **Theme & Color Engine (`packages/core/src/theme`)**
   - `generateTheme(options)` returning light & dark token maps, contrast metrics, and CSS variable serializer.
   - `<ThemeProvider>` and `useTheme()` with live runtime switching of `seedColor`, `mode` (`light` | `dark` | `system`), `variant` (`tonal` | `vibrant` | `monochrome` | `content`), `contrastLevel` (`0` | `0.5` | `1`), and `radiusScale` (`sharp` | `modern` | `soft`).
2. **Core UI Components (`packages/core/src/components`)**
   - `Button`, `IconButton`, `Card` (+ subcomponents), `Badge`, `Chip`, `TextField`, `TextArea`, `Switch`, `Tabs`, `Dialog`, `DropdownMenu`, `Select`, `Tooltip`, `Alert`, `ToastProvider`/`useToast`.
3. **Interactive Preview & Theme Studio (`apps/showcase`)**
   - Live seed color picker, curated brand presets, mode/variant/contrast/radius controls, one-click CSS variable export, live token & WCAG contrast inspector, interactive component playground, and realistic Dashboard/AI + Landing previews.
