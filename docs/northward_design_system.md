---
name: "NORTHWARD — Design System"
description: "Editorial monochromatic streetwear and footwear storefront built for browsing, 10-item cart reservation, and pay-in-store pickup."
---

## Overview

NORTHWARD is a local urban apparel and footwear store designed around a reserve-online, pay-at-pickup experience. The aesthetic pairs high-contrast editorial typography with warm off-white gallery surfaces and stark ink-black accents, letting product photography (sneakers, denim, outerwear, and jerseys) carry the visual warmth.

- **Style:** Minimalist Editorial — generous whitespace, sharp black-on-cream contrast, pill-shaped CTAs, and crisp tabular figures.
- **Audience:** Local shoppers browsing curated streetwear, footwear, and seasonal outerwear to reserve in advance and collect in person.

## Colors

The palette uses an ink-black primary (`#000000`) against warm gallery surfaces (`#FDF8F7` and `#F1EDEC`) in light mode, with a deep charcoal surface (`#141313`) in dark mode. Semantic status colors are reserved strictly for stock availability, the 10-item reservation cap, and pickup code confirmation.

```yaml
colors:
  success: "#1B6B3A"
  on-success: "#FFFFFF"
  warning: "#9A5B13"
  on-warning: "#FFFFFF"
  light:
    primary: "#000000"
    on-primary: "#FFFFFF"
    primary-container: "#1C1B19"
    on-primary-container: "#E6E2DE"
    secondary: "#605E5C"
    on-secondary: "#FFFFFF"
    secondary-container: "#E6E2DF"
    on-secondary-container: "#31302F"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    surface: "#FDF8F7"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F7F3F2"
    surface-container: "#F1EDEC"
    surface-container-high: "#EBE7E6"
    surface-container-highest: "#E6E2E1"
    on-surface: "#1C1B1B"
    on-surface-variant: "#494740"
    outline: "#7A776F"
    outline-variant: "#CBC6BD"
    inverse-surface: "#313030"
    inverse-on-surface: "#F4F0EF"
  dark:
    primary: "#CAC6C2"
    on-primary: "#32302E"
    primary-container: "#1A1917"
    on-primary-container: "#E6E2DE"
    secondary: "#C9C6C4"
    on-secondary: "#31302F"
    secondary-container: "#4D4B4A"
    on-secondary-container: "#E6E2E1"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    surface: "#141313"
    surface-container-lowest: "#0F0E0E"
    surface-container-low: "#1C1B1B"
    surface-container: "#201F1F"
    surface-container-high: "#2B2A29"
    surface-container-highest: "#363434"
    on-surface: "#E6E2E1"
    on-surface-variant: "#CBC6BD"
    outline: "#949088"
    outline-variant: "#494740"
    inverse-surface: "#E6E2E1"
    inverse-on-surface: "#313030"
```

## Typography

**Wix Madefor Display** anchors oversized editorial headlines and collection titles. **Instrument Sans** handles product names, descriptions, and navigation. **Spline Sans Mono** renders prices, item counters (`3 / 10`), and unique in-store pickup codes with strict tabular alignment.

```yaml
typography:
  display-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 72px
    fontWeight: 800
    lineHeight: 76px
    letterSpacing: -2px
  display-lg-mobile:
    fontFamily: "Wix Madefor Display"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 36px
    letterSpacing: -1px
  headline-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.75px
  headline-lg-mobile:
    fontFamily: "Wix Madefor Display"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Wix Madefor Display"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.4px
  mono-md:
    fontFamily: "Spline Sans Mono"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.5px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.4px
```

## Layout & Spacing

Desktop layouts use a 12-column grid within a `1280px` max-width container and `32px` page margins. Product grids run 3 or 4 columns with `24px` gutters. Mobile layouts collapse to 1–2 columns with `16px` margins. A strict `4px` / `8px` base rhythm governs all internal padding and section spacing.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
```

## Elevation & Depth

Hierarchy relies on tonal surface stepping (`surface` → `surface-container-low` → `surface-container`) and crisp `1px` `outline-variant` hairlines rather than drop shadows. Floating drawers or sticky bars use a subtle `1px` border and clean surface contrast with no backdrop blur.

## Shapes

Pill-shaped buttons (`9999px`) contrast with clean rectangular product frames (`12px`–`16px` radius), echoing contemporary editorial streetwear lookbooks.

```yaml
rounded:
  none: 0px
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are crisp and immediate. Button hovers and cart badge updates transition within `120ms`, while slide-over reservation drawers decelerate smoothly over `240ms`.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone:** Direct, confident, and local-first. No hype-speak or filler.
- **Capitalisation:** Sentence case for product titles, descriptions, and buttons; uppercase only for compact category/status tags or ticker banners.
- **Terminology:** Always say **"Reserve"** or **"Add to Bag"** (not "Buy Now") and **"Pay in Store"** / **"Pickup Code"** (never "Online Checkout" or "Shipping").
- **Numbers:** Prices, stock counts, and bag limits (`3 / 10 reserved`) always use `tabular-nums`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
