# Web → mobile translation catalog

Read during Pass 2. For each pattern in the source design, pick the counterpart and say why in one line. The reason matters more than the mapping — a mapping applied without one is how a port gets a tab bar it does not need.

## Navigation

| Web | Mobile | Notes |
|---|---|---|
| Top nav with 3–5 links | Bottom tab bar | Reachable one-handed; labels stay visible so nothing has to be memorized |
| Top nav with 6+ links | Tab bar for the top 3–5, drawer for the rest | If you cannot pick five, the IA is the problem, not the bar |
| Hamburger menu | Drawer — secondary destinations only | Hiding primary navigation behind a tap suppresses its use |
| Breadcrumbs | Back affordance + a screen title | Depth is carried by the stack, not drawn |
| Sidebar (app shell) | Drawer, or a tab that opens a list screen | |
| Footer with 4–5 link columns | Accordion, or cut to the 3 links that get used | |

## Content and layout

| Web | Mobile | Notes |
|---|---|---|
| Multi-column grid | Single column, resequenced by priority | Reading order changes — decide it, don't inherit it from DOM order |
| Data table | Card per row, each value with its label | Labels must repeat; a bare number with no header is unreadable |
| Data table used for comparison | Keep tabular, scroll horizontally, freeze the first column | Only when comparing across rows is the actual task |
| Sidebar filters | Bottom sheet or a full-screen filter view with an apply button | Applying on every toggle is jarring when results are offscreen |
| Centered modal | Bottom sheet | Rises from the thumb, dismisses by drag, doesn't trap focus awkwardly |
| Dropdown `<select>` | Native picker or action sheet | The platform control is better than anything you will build |
| Multi-column form row | One field per row | Side-by-side inputs at 375px are a guaranteed mis-tap |
| Pagination | Load more, or infinite scroll with a real end state | Numbered page links are tiny targets |
| Wide hero with side-by-side art | Headline first, art below or as background | The fold is ~600px; spend it on the message |
| Dense toolbar | 2–3 primary actions plus an overflow menu | |
| Sticky sidebar CTA | Sticky bottom bar above the safe area | |
| Toast, top-right | Toast at the bottom, above the tab bar and safe area | Top-right is out of thumb reach for dismissal |
| Carousel | Carousel, with snap and a position indicator | Already a mobile-native pattern; keep it |

## Interaction

| Web | Mobile | Notes |
|---|---|---|
| Hover tooltip | Inline text, or press-and-hold | Hover does not exist; a tooltip nobody can open is dead weight |
| Hover-reveal actions | Always visible, or swipe on the row | |
| Right-click menu | Long-press menu | |
| Drag and drop | Long-press to lift, then drag — with a haptic | Plain drag conflicts with scroll |
| Text link in a paragraph | Same, but check the target height | Inline links are the most common sub-44px offender |

## Deciding what does not travel

A web page carries sections that exist because horizontal space was free: trust badges, secondary CTAs, a third testimonial, a footer sitemap. On mobile every one of them costs a scroll.

Ask what the screen's single job is, then sort sections by how much they serve it. What lands below the third screen-height is a candidate for cutting — not moving, cutting. Say what you cut and why, so the user can put something back deliberately.

## Motion decisions

Decide motion here, alongside layout, so it comes out of the structure instead of getting sprinkled on afterwards.

| Change of state | Motion that explains it |
|---|---|
| Screen pushes onto a stack | Platform-default slide — users already know it |
| Sheet opens | Rise from the bottom edge it came from |
| List item added or removed | Layout transition so neighbors move rather than jump |
| Content loads | Skeleton in the content's own shape, then cross-fade |
| Tab switch | Nothing, or a very short fade — tabs are lateral, not hierarchical |
| Validation error | A short shake, once, plus the message |

Everything not in a row above is a candidate for having no animation at all. Ambient motion, scroll-triggered reveals on every section, and staggered entrances on static content are the tells of a design that is performing rather than communicating.
