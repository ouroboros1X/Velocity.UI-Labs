# 3D Letter Swap

Flip each grapheme as an individual CSS 3D face. Hover the text to play the staggered turn, or set `playOnScroll` to play once when it enters view.

```tsx
import { ThreeDLetterSwap } from "velocity-ui-labs/3d-letter-swap"

export function Example() {
  return <ThreeDLetterSwap text="Turn the page" direction="top" stagger={35} duration={600} />
}
```

## Props

- `text` (required): visible text, split by Unicode grapheme cluster.
- `direction`: `top` or `bottom`; defaults to `top`.
- `stagger`: delay between glyphs in milliseconds; defaults to `35`.
- `duration`: each glyph turn duration in milliseconds; defaults to `600`.
- `playOnScroll`: play once when the element enters the viewport; defaults to `false`.
- `onAnimationStart` / `onAnimationComplete`: animation lifecycle callbacks.
- Standard span attributes are forwarded to the root element.

Text remains selectable and is exposed once to assistive technology. Reduced-motion preferences disable the 3D animation. The component uses React and browser APIs only; no extra dependency is required.
