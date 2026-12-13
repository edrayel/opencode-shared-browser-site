# Design system: opencode-shared-browser

## Register

Brand. This is a marketing and documentation site for a developer tool. The
interface is meant to feel like a terminal-adjacent product page: precise,
plainspoken, and slightly severe. The emotional read at arrival should be
"somebody measured this and will tell me the truth," not "somebody hired a
brand agency."

## Colour system

All colours below are live tokens in `src/styles/global.css` under Tailwind
v4 `@theme`. Components consume them through utilities such as `bg-canvas`,
`text-fg-muted`, `border-line`, `text-allow`, and `text-deny`.

| Role | Token | Value | Use |
|---|---|---:|---|
| Canvas | `--color-canvas` | `oklch(0 0 0)` | Page background |
| Surface 1 | `--color-surface-1` | `oklch(0.145 0 0)` | Code blocks, raised panels |
| Surface 2 | `--color-surface-2` | `oklch(0.205 0 0)` | Inline code background, hover surfaces |
| Surface 3 | `--color-surface-3` | `oklch(0.255 0 0)` | Reserved surface step |
| Foreground | `--color-fg` | `oklch(1 0 0)` | Headings, primary actions |
| Muted text | `--color-fg-muted` | `oklch(0.72 0 0)` | Body copy |
| Subtle text | `--color-fg-subtle` | `oklch(0.52 0 0)` | Metadata and secondary labels |
| Hairline | `--color-line` | `oklch(0.255 0 0)` | Default borders and rules |
| Strong hairline | `--color-line-strong` | `oklch(0.36 0 0)` | Emphasised borders, link underlines |
| Allow | `--color-allow` | `oklch(0.72 0.17 150)` | Allowed verdicts and measured evidence only |
| Deny | `--color-deny` | `oklch(0.78 0.16 75)` | Guard denials only |

Dark is the only shipped theme. Colour is not decoration: allow and deny are
reserved for verdicts, and the logo's Chromium-derived red and blue are the
sole brand exception.

## Typography

| Role | Token / rule | Value |
|---|---|---|
| Sans | `--font-sans` | Geist Sans, system fallbacks |
| Mono | `--font-mono` | Geist Mono, system fallbacks |
| Base size | `--text-base` | `1rem`, line-height `1.5` |
| H1 | component rule in `global.css` | `3.5rem`, weight 600, tracking `-0.05em`, line-height `1.15` |
| H2 | component rule in `global.css` | `2rem`, weight 600, tracking `-0.06em`, line-height `1.15` |
| H3 | component rule in `global.css` | `1.25rem`, weight 600, tracking `-0.06em`, line-height `1.15` |

Body copy uses muted foreground at the base size. Inline code wraps anywhere
so long paths and flags cannot force horizontal overflow on a phone.

## Spacing and layout

- Page container: `.shell`, max width `72rem`, inline padding `1.5rem`.
- Section rhythm: hairline rules rather than cards inside cards.
- Docs measure: article column capped at `max-w-2xl` with a sticky
  `13rem` navigation column on large screens.
- Spacing comes from Tailwind's scale in components. No new spacing token
  was introduced by the SEO/logo refinement.

## Component tokens

| Role | Rule |
|---|---|
| Radius | Geist square corners. `--radius-xs` through `--radius-lg` are all `0`; `--radius-full` remains available only where a pill is semantically required. |
| Elevation | No shadows. Hairline borders carry hierarchy. |
| Focus | `2px solid var(--color-fg)` on `:focus-visible`. |
| Motion | `--default-transition-duration: 150ms`. Reduced-motion media query disables animation and smooth scrolling. |
| Primary button | Foreground background, canvas text, square corners. |
| Secondary button | Transparent background, strong hairline border, foreground text. |

## Brand mark

The shipped mark is two overlapping windows, red behind blue, joined by a
black guard seal with a white tick. `public/favicon.svg` is the source of
truth for the browser-tab icon. `public/logo.svg` uses the same geometry at
hero size. `scripts/generate-assets.py` rasterises the 16px, 32px, 48px,
180px, ICO, and OG assets from the vector mark so the tab, touch icon, and
social card cannot drift into different products.

## Editorial prose exception

The `/ai-use/` declaration is an essay rather than technical documentation,
so it uses a scoped `.ai-use-prose` rhythm instead of the shared docs
`.prose` rules: `1.0625rem` type, `1.85` line-height, `1.6rem` paragraph
gaps, and `4.25rem` heading separation with a hairline rule. Mobile reduces
to the base size at `1.8` line-height. This exception is deliberately local
to the declaration page; it does not change the denser docs rhythm.

## Browser-tab naming

Pages pass a short title into `Base.astro`, which appends `· OSB`. The home
page therefore reads "Shared Chrome for opencode agents · OSB" in the tab
instead of truncating a long project string. Docs pages read "Install · OSB",
"Guards · OSB", and "Limitations · OSB". `application-name` remains the full
project name for installed-web-app surfaces, while
`apple-mobile-web-app-title` uses the short OSB name.

## Not yet tokenized

- Logo red (`#EA4335`) and blue (`#4285F4`) live in the SVG artwork rather
  than Tailwind tokens. They are brand artwork values, not UI theme colours,
  and are intentionally kept with the mark.
- Heading sizes are component rules in `global.css`, not Tailwind text-scale
  tokens, because only H1 to H3 are used by the site's editorial layout.

## Anti-references

No purple-blue gradients, glass panels, neon glows, drop-shadow theatre,
pill-button defaults, card grids for their own sake, emoji icons, or
uppercase eyebrow labels above headings. One deliberate exception on this
site is small uppercase metadata in the header and callouts; that is part of
the established Geist-terminal voice and should not spread to new sections.
