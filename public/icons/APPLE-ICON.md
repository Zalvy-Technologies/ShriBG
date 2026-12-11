# Apple Touch Icon

The Apple touch icon for SHRIBHUTI GROUP is supplied as SVG at
`public/icons/apple-touch-icon.svg` — a 40×40 view box rendering the canon
serpentine-S mark (Brand Bible §3.2) on the `#06070B` tile, square corners.
SVG scales to any render size; browsers requesting `/icons/apple-touch-icon.svg`
receive it at device resolution.

Safari 10+ and all Chromium-based browsers support SVG apple-touch icons. The
root layout references the SVG by default.

If a PNG version is required (for older iOS versions, rare in 2026):

```bash
npx sharp -i public/icons/apple-touch-icon.svg -o public/icons/apple-touch-icon.png --width 180 --height 180
```

Or export the SVG at 180×180 from any design tool as PNG.

The metadata references in `src/app/layout.tsx` currently point to the SVG path —
if you need PNG, update the `url` and `type` fields in the icons array.
