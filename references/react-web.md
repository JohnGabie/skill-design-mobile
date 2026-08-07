# React mobile-first web

The advantage here is that tokens carry over unchanged — same Tailwind config, same components. The risk is the mirror image: because nothing forces a rewrite, desktop assumptions survive into the phone layout untouched.

## The viewport bugs that produce most complaints

**`100vh` is wrong on mobile.** It measures the viewport *without* the browser chrome, so a full-height layout is taller than the visible area and the bottom is cut off until the address bar hides. Use `100dvh` (dynamic), or `100svh` when the layout must not resize as the bar collapses.

**Inputs under 16px make iOS zoom the page on focus**, and it does not zoom back. This is the cause of most "the layout jumps when I tap the field" reports. 16px is a floor for inputs specifically, not a suggestion.

**Safe areas need opting in.** Without `viewport-fit=cover` the `env()` insets all resolve to zero:

```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
```
```css
.sticky-bar { padding-bottom: max(1rem, env(safe-area-inset-bottom)); }
```

The `max()` matters — the inset is 0 on devices without a home indicator, and the bar would otherwise have no padding at all there.

## Hover

Tailwind's `hover:` fires on touch devices as a sticky post-tap state, which reads as a stuck highlight. Gate hover styles behind capability, and give every one of them a press equivalent:

```css
@media (hover: hover) { .card:hover { ... } }
.card:active { ... }
```

## Touch targets

Grow the target with padding rather than font size, so 44px is met without the type getting louder than the design intends. Inline links inside body copy are the usual offender — a 16px line gives roughly a 19px target.

Also worth setting: `touch-action: manipulation` removes the 300ms tap delay that some setups still carry, and `-webkit-tap-highlight-color: transparent` gets rid of the grey flash when you provide your own press state.

## Scrolling

| Need | Approach |
|---|---|
| Carousel | CSS scroll snap — `overflow-x: auto` + `scroll-snap-type: x mandatory` |
| Preventing scroll chaining | `overscroll-behavior: contain` on scrollable panels |
| Wide content that must not break the page | Its own `overflow-x: auto` container — the body itself never scrolls sideways |
| Sticky bottom bar | `position: sticky` or `fixed`, with the safe-area padding above |

## Components

Radix (or shadcn on top of it) already handles focus trapping, dismissal, and ARIA. `vaul` gives a drag-dismissable bottom-sheet drawer that behaves the way people expect from native.

Prefer the platform control for date, time, and select. A custom picker is more code and worse on a phone.

## Motion

CSS transitions cover most of it. Framer Motion is worth it for layout transitions and shared-element movement, not for fades.

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

## Testing

375px (iPhone SE / mini) is the width that catches problems; 390–430px is where most real traffic sits. Check both, and check with the on-screen keyboard open — a form that looks fine empty often has its submit button covered once the keyboard appears.

Then run the Pass 4 gate in SKILL.md.
