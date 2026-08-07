# Extracting the design system from a web repo

The goal of this pass is a token sheet with values you can point at a file for. Read in this order — each level is more authoritative than the one below it.

## Where the values live

| Project shape | Look in | What you get |
|---|---|---|
| shadcn/ui | `components.json`, then the CSS file it points at (`app/globals.css`, `src/index.css`) | Semantic color vars, radius, base font |
| Tailwind v3 | `tailwind.config.{js,ts}` → `theme.extend` | colors, fontFamily, borderRadius, spacing, boxShadow |
| Tailwind v4 | `@theme { }` block in the main CSS file | `--color-*`, `--font-*`, `--radius-*`, `--spacing-*` |
| Plain CSS | `:root { }` custom properties | Whatever the author defined |
| CSS-in-JS | the `theme` object passed to the provider | Usually complete and well-named |
| No system at all | the most-reused components (Button, Card) | Derive tokens from repeated literals |

The last row is common and worth naming: when a project has no token layer, the *de facto* system is whatever the Button and Card components repeat. Extract from those rather than from a landing page, which is usually full of one-off values.

## Color format traps

shadcn on Tailwind v3 stores colors as **bare HSL channels**, consumed through a wrapper:

```css
--primary: 222.2 47.4% 11.2%;   /* not a color — three numbers */
```
```js
primary: "hsl(var(--primary))"
```

Copying `222.2 47.4% 11.2%` into React Native produces nothing. Resolve to hex before it enters the token sheet.

Tailwind v4 and newer shadcn store **oklch**:

```css
--primary: oklch(0.208 0.042 265.755);
```

React Native does not parse `oklch`. Convert to hex during extraction, and keep a note that you converted — the tiny gamut difference is expected, and someone will eventually ask.

## Dark mode

If a `.dark` block or `@media (prefers-color-scheme: dark)` exists, the design has two palettes and the mobile version needs both. Extract them as a pair, keyed by the same semantic names. Discovering dark mode after the screens are built means touching every component.

## Type

Fonts are declared away from the config: `next/font` calls, `@font-face` rules, or a `<link>` to Google Fonts. Record family, the weights actually used, and the numeric scale. A web scale usually runs from 12px to 60px+; the mobile scale will compress at both ends — decide that compression during Pass 2, not while writing components.

## What the token sheet should contain

State it plainly before moving on:

```
Colors     background #FFFFFF / foreground #0A0A0A / primary #171717 /
           muted #F5F5F5 / border #E5E5E5 / destructive #EF4444
           (dark: ...)
Type       Display: Geist 600 · Body: Geist 400 · Mono: Geist Mono
Scale      12 / 14 / 16 / 18 / 24 / 32 / 48
Radius     --radius 0.625rem → 10px base
Spacing    4-based Tailwind scale
Shadow     sm / md defined; translate to tone (see SKILL.md)
Source     app/globals.css:1-58, tailwind.config.ts
```

Anything you could not find belongs in this block too, marked as a gap, with the value you propose and why. Gaps surfaced here are cheap; gaps discovered during Pass 3 are not.
