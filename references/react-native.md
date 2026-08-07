# React Native / Expo

## Stack

Expo Router carries navigation in new Expo projects; file-based routes map cleanly onto the navigation model chosen in Pass 2.

Styling follows the Tailwind version detected in Pass 1:

| Web Tailwind | Use | Why |
|---|---|---|
| v3 | NativeWind v4 | Stable, targets Tailwind v3, consumes the existing `tailwind.config` almost unchanged |
| v4 | Uniwind | The stable option with full Tailwind v4 support; build-time compilation to native StyleSheet |
| v4, and preview builds are acceptable | NativeWind v5 | Targets v4 but is not stable yet — only with the user's agreement |

Components: **React Native Reusables** when the web side uses shadcn/ui. Same component names, same copy-into-your-repo ownership, built on NativeWind. The port stops being a redesign and becomes a substitution.

## Things that behave differently than on the web

| Web habit | React Native reality |
|---|---|
| Styles cascade | They don't. Every `<Text>` sets its own font, size, and color |
| Bare strings in a `<div>` | Text must be inside `<Text>` or it throws |
| `box-shadow` | iOS uses `shadow*`, Android uses `elevation`. They do not look alike — prefer tone separation |
| `z-index` | Unreliable across platforms; control stacking with render order |
| `position: fixed` | Doesn't exist. Use absolute positioning inside the screen |
| `100vh` | No viewport units. Use flex, or `useWindowDimensions` |
| `:hover` | No hover. `Pressable` gives you `pressed` |
| `cursor: pointer` | Nothing to signal affordance but the visual design itself |

## Safe areas

Use `react-native-safe-area-context` — `useSafeAreaInsets()` for values, or its `SafeAreaView` (not the one from `react-native`, which is iOS-only and less capable).

Apply insets at screen edges only. Padding every component "just in case" produces doubled gaps in nested layouts.

The bottom inset is the one most often forgotten: a sticky CTA that ignores it sits under the home indicator, where the swipe-up gesture steals the tap.

## Touch targets

Set the hit area with padding, not by growing the icon. When a control genuinely must be small, `hitSlop` extends the touchable region past the visual bounds:

```jsx
<Pressable hitSlop={12} className="p-2">
  <Icon size={20} />
</Pressable>
```

## Lists

`FlashList` for anything long or with images; `FlatList` for short, simple lists. `ScrollView` with `.map()` renders every item and is only appropriate for a known-small set.

Never nest a scrolling list inside a `ScrollView` along the same axis — it breaks virtualization and the gesture becomes ambiguous.

## Motion

Reanimated is the default. Start from the presets — `FadeIn`, `SlideInDown`, `Layout` — and only write custom animations when a preset genuinely cannot express the change. Build layout-animation objects outside the component or in `useMemo`; rebuilding them each render costs frames.

Moti sits on top of Reanimated with a declarative API and is a good fit when the animation is a property transition rather than a gesture.

Honor reduced motion via `useReducedMotion()` and drop to no animation rather than a faster one.

## Common pieces

| Need | Reach for |
|---|---|
| Bottom sheet | `@gorhom/bottom-sheet` |
| Images | `expo-image` — caching and transitions handled |
| Fonts | `expo-font` with `@expo-google-fonts/*` |
| Keyboard handling | `react-native-keyboard-controller`; `KeyboardAvoidingView` for simple cases |
| Haptics | `expo-haptics` on destructive confirms and successful commits, nowhere else |
| Icons | `lucide-react-native` if the web uses `lucide-react` — same icon set, same names |

## Before showing it

Run through the Pass 4 gate in SKILL.md. Two checks that RN specifically tends to fail: text rendering at the OS's larger accessibility font sizes without clipping, and the bottom inset on any sticky element.
