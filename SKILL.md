---
name: mobile-design
description: Turning an existing web design into an excellent mobile experience — React mobile-first web or React Native/Expo. Use this whenever work involves building or reshaping UI that will be used on a phone: porting a web page or component to React Native, making a desktop layout work on small screens, designing a screen for an Expo app, or reviewing mobile UI for UX problems. Trigger it even when the user never says "mobile design" — if the task mentions a mobile app, an Expo or React Native screen, a responsive breakpoint, a bottom sheet, a tab bar, a drawer, "make this work on phones", or a viewport under ~500px, this skill applies.
---

# Mobile Design

Most bad AI mobile UI comes from one habit: inventing an aesthetic instead of inheriting one, then squeezing a desktop layout into 375px. Both are avoidable.

When a web design already exists in the repo, the identity is **not yours to decide**. Palette, type, radii, and voice are already settled — your job is translation, not authorship. That constraint is a gift: it removes the axis where design most often goes wrong, and leaves you with craft, which is teachable.

Work in four passes. The third pass is where code gets written; the first two are cheap and exist so that rework is cheap too.

## Pass 1 — Extract

Read the design system out of the repo. Never infer a value you could have read.

Producing a **token sheet** before anything else, with exact values: colors (hex or the CSS var they resolve to), type scale, font families and weights, radii, spacing scale, shadow definitions. If a value isn't in the repo, say so and ask — a guessed hex is how a port stops looking like the product.

Detect the Tailwind major version first; it decides the whole styling stack downstream:

| Web repo has | Tailwind version | React Native binding |
|---|---|---|
| `tailwind.config.{js,ts}` with `theme.extend` | v3 | NativeWind v4 (stable) |
| `@import "tailwindcss"` + `@theme { }` in CSS | v4 | Uniwind (stable, full v4) or NativeWind v5 (preview) |

Pairing NativeWind v4 with a Tailwind v4 config does not work. Check before installing, not after.

See `references/extract.md` for where the values actually live in shadcn/ui, Tailwind v3/v4, and plain-CSS projects.

## Pass 2 — Map

Decide the shape of the mobile experience and **show it before writing code**. Rejecting an ASCII wireframe costs the user ten seconds; rejecting a finished screen costs a session. This pass is the reason this skill exists.

Produce three things:

1. **Navigation model** — what the destinations are, and which pattern carries them. Three to five destinations for a tab bar; more than that means the information architecture is wrong, not that you need a sixth tab.
2. **A wireframe per screen** — ASCII, one column, at 375px thinking-width. Mark where the fold lands.
3. **What gets cut, and why** — a web page has sections that exist because the space was free. On mobile, space is the scarcest resource. Deciding what *doesn't* travel is real product work; do it explicitly rather than shipping everything and letting the user scroll past it.

For each web pattern, choose its mobile counterpart from `references/translate.md` and state the reason. Read that file during this pass.

## Pass 3 — Build

Implement from the token sheet, deriving every color, size, and radius from it. Read the stack file for your target:

- React Native / Expo → `references/react-native.md`
- React mobile-first web → `references/react-web.md`

If the web side uses shadcn/ui, the mobile counterpart is React Native Reusables — same component names, same copy-paste ownership model, so the translation is close to mechanical. Prefer it over hand-rolling primitives; a library component is polished in ways you will not remember to be at 2am.

## Pass 4 — Gate

Run this before showing the user anything. These are the failures that make UI read as amateur, and every one of them is checkable rather than a matter of opinion.

| Check | Why it matters | How to verify |
|---|---|---|
| Touch targets ≥ 44×44pt | Below this, taps miss. Apple HIG 44pt, Material 48dp, WCAG 2.5.5 44px | Measure the *hit area*, not the icon inside it |
| Primary action in the bottom third | The thumb rests there one-handed; top corners are the hardest reach on a modern phone | Look at where the commit/submit/next control sits |
| Safe areas respected | Content otherwise sits under the notch or the home indicator | Insets applied at screen edges, not hardcoded padding |
| No horizontal scroll at 375px | The most common and most visible port failure | Render at 375 and check overflow |
| Nothing depends on hover | Touch has no hover state, so hover-only affordances are invisible | Every hover style has a press/active equivalent |
| Body text ≥ 16px | Below 16px iOS zooms the viewport on input focus, and the layout lurches | Check inputs especially |
| Contrast ≥ 4.5:1 for body text | Phones get used outdoors | Compute against the actual background |
| Loading, empty, and error states exist | Their absence is what makes a build feel like a mockup | Each async surface has all three |
| `prefers-reduced-motion` respected | Motion sickness is real and the setting is common | Animations check it |

Screenshot if the environment allows. A picture catches spacing problems that reading the code will not.

## Craft defaults

Inheriting a brand settles color and type. It does not settle density, rhythm, or restraint — that residue is where mobile taste actually lives, and these defaults hold across brands.

**Mobile is a column; make the column breathe.** Desktop design solves problems horizontally. Mobile has one axis, so vertical rhythm carries the hierarchy that columns used to. 16px screen gutters as a floor, 24–32px between sections.

**Scale radii with the element, don't copy them.** A 4px radius that looks crisp on a dense web table row looks like a rendering bug on a 56px-tall mobile row. Radii are proportional, not absolute.

**Prefer separation by space and background tone over shadow.** Small screens read shadows poorly, and stacked shadows are the fastest way to make a screen look cheap. If the web design leans on elevation, translate it to tone.

**Spend the accent once per screen.** An inherited palette usually carries more color than a phone screen needs. One thing should be the obvious next action.

**Every persistent bar costs vertical space — make it earn that.** A header, a tab bar, and a sticky CTA can eat a third of the viewport before content starts.

## Motion

Animation on mobile has one job: explain a change of state. Where did this come from, where did it go, what is now different.

Reach for the library's built-in presets before writing custom animation — they encode timing and easing that took people a long time to get right, and custom motion is where "designed" turns into "fidgety". Animate what moves or appears; leave everything else alone. If you cannot say which state change an animation is explaining, delete it.
