# Velocity UI

The React 19 and Tailwind CSS 4 gallery combines original designs, shadcn/ui examples, Aceternity UI references and [Spectrum UI](https://github.com/arihantcodes/spectrum-ui/tree/b49d92d200510083a5bbbea69312a9c87f297140). The upstream Apache 2.0 license is in LICENSE.

The catalog has 196 component entries and 111 blocks. Closely related examples are grouped under a variant selector. The upstream counts below include those variants.

## Collections

- Velocity UI includes two original pieces in `components/velocity`. The studio pass uses a Spectrum switch.
- [shadcn/ui](https://ui.shadcn.com/docs/components) includes 66 local previews. The components and demos in `components/shadcn` use the New York v4 and Base Nova registries with local adaptations. See [the MIT notice](licenses/shadcn.md). Install commands target the user's configured shadcn style.
- [Aceternity UI](https://ui.aceternity.com/components) has 114 linked entries. Thumbnails load from Aceternity on demand. Installation commands reference its registry directly. No Aceternity implementation is bundled. Review upstream terms before redistributing any installed code.
- Spectrum includes 58 component families and 111 blocks. The original hash links remain valid.

Use Ctrl/Cmd + K for search, the category sidebar to filter and the bookmark button to save locally. Local examples run in an isolated viewport. Desktop, tablet and mobile use 1280, 768 and 390 CSS pixels. Fit uses the available width. Full preview opens a separate interactive viewport at browser size.

## Run

Use Node 24 and npm 11. Run `npm ci --legacy-peer-deps` for a fresh install, then `npm run dev`. Open http://localhost:3000/. Use the search box to find a component or block, then select a block variant or change the theme. Run `npm test` for registry and TypeScript checks and `npm run build` for a production build.

## Source map

- `app/home.tsx` renders the homepage at the root. Hashes such as `#components`, `#blocks/pricing` and `#saved` still use the shared shell.
- `app/viewport.tsx` measures content independently of the displayed thumbnail. The thumbnail shares the application runtime through a portal. The live view uses `app/demo/page.tsx` to isolate dialogs and input handling.

- `app/catalog.ts` groups the examples, sets their display names and preserves older links and bookmarks. `app/preview.tsx` mounts small previews as they enter the viewport.
- `build-examples.mjs` generates the Code tab examples before development and production builds. These examples use project-local imports and styles. When editing a demo during development, run `node build-examples.mjs` to refresh the displayed source.

- `components/spectrumui` contains the interactive components, button and card collections, hooks and composed blocks.
- `components/ui` contains shared primitives. `app/registry` includes additional implementations, usage examples and chart families.
- `app/previews.ts` maps 58 documented families to examples. The block renderer uses the upstream demonstration data for 111 blocks. Individual variants and supporting files also appear in the source tree.
- `registry.json` indexes 315 entries including demos and hooks. `public/r` holds their JSON resources and 69 additional legacy resources. Counts overlap with the gallery. Legacy filenames and embedded installation snippets are preserved as supplied.
- `app/globals.css` and `app/typeset.css` provide theme styles. The gallery uses self-hosted Geist Sans and Geist Mono. Some demos load external images or 3D assets and require network access.

## Local usage

```tsx
import { LikeButton } from "@/components/spectrumui/like-button"

export function Example() {
  return <LikeButton count={128} />
}
```

The alias resolves within this workspace only. The package is private. Public exports, distributable CSS, peer dependencies and an npm name are pending. Keep example data, third-party media and preview-only dependencies separate from the future distribution.

The gallery, test script and project configuration are local additions. The copy control was adapted to use the browser clipboard without the upstream website's login provider. The legacy icon module was restored from its registry payload at `components/legacy-icons.tsx` to avoid a Next.js icon route conflict.
