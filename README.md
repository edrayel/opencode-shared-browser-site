# opencode-shared-browser: the site

Website and docs for
[opencode-shared-browser](https://github.com/edrayel/opencode-shared-browser),
the plugin that lets several opencode instances drive one signed-in Chrome
without closing each other's tabs.

Live at https://osb.edwardrajah.com (Cloudflare Pages project
`opencode-shared-browser-site`, direct-upload deploys).

## Stack

Astro 7 with Tailwind CSS v4. Static output, no client framework. The one
piece of runtime JavaScript is the landing-page demo, which simulates the
three-instance race for visitors.

The design system is **Vercel Geist**: square corners, no shadows, hairline
borders doing all the elevation work, monochrome first. Colour appears only
where it means something. Two deviations are deliberate and recorded in
`src/styles/global.css`: dark is the default surface because the product is
terminal-adjacent, and there are two accents (`allow`, `deny`) instead of one
brand colour, because verdicts are the product's whole vocabulary.

Type is Geist Sans and Geist Mono, self-hosted via `@fontsource` (OFL-1.1).

## Commands

```bash
pnpm install
pnpm dev        # dev server
pnpm build      # static build to dist/
pnpm preview    # serve the built output
```

## Layout

```
src/
├─ styles/global.css     design tokens (@theme, OKLCH) + base styles
├─ layouts/
│  ├─ Base.astro         head, meta, header, footer
│  └─ Docs.astro        docs shell with side navigation
├─ components/           CodeBlock, GuardTable, Callout, Demo
├─ data/guards.ts        guard rules, single source for the table
└─ pages/
   ├─ index.astro        landing
   ├─ ai-use.astro       declaration on generative AI use and Augmented Intelligence
   └─ docs/              install, guards, limitations
scripts/generate-assets.py
assets/source/logo.jpg   committed so assets stay reproducible
```

## Brand assets

Icons and the social card are generated, not hand-made:

```bash
python3 scripts/generate-assets.py
```

Requires Pillow, cairosvg and fontTools. Two things it does that are worth
knowing before changing it:

- **The mark's bounding box is found by luminance profiles**, not a fixed crop.
  The logo's field is a gradient, so thresholding on distance-from-corner finds
  nothing.
- **`favicon.svg` is a simplified two-ring silhouette**, not the detailed
  render, which is illegible below about 32px. The 16/32px PNGs and the `.ico`
  are rasterised from that simplified mark; 48px and the 180px touch icon keep
  the detailed version. Geometry was compared at 16/32/48px.

The matting thresholds for lifting the mark off its own navy were measured,
not guessed. Background pixels sit at distance 4–60 from the fill while ring
surfaces start near 70. An earlier guess at 16/30 kept the background opaque
and left a visible tile on the favicon.

## Site URL

`astro.config.mjs` reads `SITE_URL` and falls back to
`https://osb.edwardrajah.com`, so canonical URLs, the sitemap and `og:image`
resolve correctly in a plain local build. Override it only for previews on
other domains.

## Content

Copy tracks the plugin's own `README.md` and `docs/`, including the v0.2.0
material: directory plugins on opencode v2, persisted claims and the
select-to-rebind resume flow, the `--shared-browser-context` backstop, and
the code/shell bypass denials. The guard table reads from
`src/data/guards.ts` everywhere it appears, so the landing page and the docs
cannot disagree about a rule.

The limitations page stays prominent on purpose. Two of those limits belong
to sharing a browser process in the first place and no guard removes them.
Better a visitor reads that here than discovers it in production.

Voice note for future edits: plain sentences, concrete numbers, no emdash
sprinkling. If a line could appear unchanged in any AI-generated README,
rewrite it until it could only be about this project.

## License

Apache-2.0. The Geist typefaces are OFL-1.1, © Vercel.