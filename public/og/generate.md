# OG image conversion

The OG image source for SHRIBHUTI GROUP is `public/og/shribhuti-og.svg` (1200 × 630 px).

To convert to PNG:

```bash
npx sharp -i public/og/shribhuti-og.svg -o public/og/shribhuti-og.png --width 1200 --height 630
```

Or via svgexport:

```
svgexport public/og/shribhuti-og.svg public/og/shribhuti-og.png 1200:630
```

Or by exporting in Figma / Illustrator / Sketch:

- Open the SVG file
- Export as PNG at 1200 × 630 px
- Uncheck transparency — our dark canvas (#06070b) is solid

Place the resulting `shribhuti-og.png` in `public/og/` — the metadata references
(`src/lib/site.ts` → `ogImage`) already point to this path.
