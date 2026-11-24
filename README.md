<p align="center">
  <img src=".github/hero.svg" alt="@hanzo/logo" width="100%" />
</p>

# Hanzo — Brand & Logo Assets

[![Open in Hanzo](https://hanzo.app/badges/open-in-hanzo.svg)](https://hanzo.app/dev/open?repo=github.com/hanzoai/logo&ref=main&action=open) [![Edit with Hanzo](https://hanzo.app/badges/edit-with-hanzo.svg)](https://hanzo.app/dev/open?repo=github.com/hanzoai/logo&ref=main&action=edit) [![Deploy with Hanzo](https://hanzo.app/badges/deploy-with-hanzo.svg)](https://hanzo.app/dev/open?repo=github.com/hanzoai/logo&ref=main&action=deploy)

Official Hanzo brand marks in every format and size — SVG, PNG, multi-resolution ICO, favicons, app/dock/tray icons, and social cards. Installable via `@hanzo/logo`, browsable in `dist/`.

## Formats

- `svg/` - Vector formats (preferred)
- `png/` - Raster formats (various sizes)
- `ico/` - Favicon formats

## Variants

- Primary logo
- Wordmark
- Icon/Symbol
- Monochrome (light/dark)

## Usage

See [brand guidelines](../brand) for proper usage.

## Download

All assets available in this repository.

## License

All rights reserved. Usage requires permission.

## Animated & interactive

The mark ships a self-contained, **pure-CSS animated SVG** — a load animation, a
hover flourish, and a press squash, with **zero JavaScript**. Inline it into the DOM
(not via `<img>`) for the hover/press interactions to fire. Honors `prefers-reduced-motion`.

```tsx
// React — one-line interactive embed
import { HanzoLogo } from '@hanzo/logo';
<HanzoLogo variant="animated" size={64} />
```

```ts
// Vanilla / any framework
import { getAnimatedSVG, getAnimatedDataUrl } from '@hanzo/logo';
el.innerHTML = getAnimatedSVG();   // interactive (inline in the DOM)
img.src = getAnimatedDataUrl();    // load animation only (fine in <img>)
```

```html
<!-- Raw SVG over CDN — load animation in <img>; inline the file for hover/press -->
<img src="https://unpkg.com/@hanzo/logo/svg/hanzo-mark-animated.svg" width="64" alt="" />
```

## Seven desktop app Dock icons

All seven canonical desktop & web app icons share the Uniform Obsidian Glass Squircle 1024×1024 shell with centered foreground glyphs:
- `app`: 3D folded origami H
- `bot`: pill visor `( o o )`
- `command`: controller/launcher
- `dev`: `>_` terminal prompt
- `ide`: `<>` code brackets
- `studio`: single centered 4-point star `✦`
- `team`: dual overlapping chat bubbles

Import getHanzoAppIconSVG or getHanzoAppIconDataUrl from @hanzo/logo/apps.
Use the HanzoAppIcon React component from @hanzo/logo/react.
Source SVGs: svg/apps/hanzo-app.svg through svg/apps/hanzo-team.svg.
Published SVGs: @hanzo/logo/apps/hanzo-bot.svg (and the other names).
Build generates 64, 128, 256, 512, and 1024px PNGs in dist/apps.
