# Velocity UI

Velocity UI provides interactive React components and blocks, a searchable gallery, a command-line tool and an MCP server.

## React and CLI

```sh
npm install velocity-ui-labs
npx velocity-ui-labs search button
npx velocity-ui-labs info button
```

```tsx
import { Button } from "velocity-ui-labs/button"

export function Example() {
  return <Button>Save</Button>
}
```

Follow the [React package guide](packages/velocity-ui-labs/README.md) for styles and theme setup. Website examples without package exports are available separately from the gallery.

## Velocity MCP

Run `npx -y @velocity-ui-labs/mcp` with a stdio client. See the [MCP guide](packages/velocity-mcp/README.md) for configuration.

## Gallery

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
- `registry.json` indexes the website resources under `public/r`. The React package has a separate registry under `packages/velocity-ui-labs`.
- `app/globals.css` and `app/typeset.css` provide theme styles. The gallery uses self-hosted Geist Sans and Geist Mono. Some demos load external images or 3D assets and require network access.

## Attribution

See the [distribution notices](packages/velocity-ui-labs/licenses/NOTICE.txt) and [license details](packages/velocity-ui-labs/LICENSE.md). External references in the gallery remain subject to their original terms.

The gallery, test script and project configuration are local additions. The copy control was adapted to use the browser clipboard without the upstream website's login provider. The legacy icon module was restored from its registry payload at `components/legacy-icons.tsx` to avoid a Next.js icon route conflict.
