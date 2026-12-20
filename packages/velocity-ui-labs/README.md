# Velocity UI Labs

Install the React library once and import individual components and blocks.

```sh
npm install velocity-ui-labs
npx velocity-ui-labs search button
npx velocity-ui-labs info button
```

To install from a new project with the Velocity CLI, run `npx velocity-ui-labs add button`. This installs the shared package and prints the requested import path.

Use React 19.2, React DOM 19.2 and Tailwind CSS 4. Install these peers in the consumer if needed. Import the stylesheet after Tailwind in the consumer's global CSS.

```css
@import "tailwindcss";
@import "velocity-ui-labs/styles.css";
```

Add `velocity-ui-labs` to the document element's class list. Add `dark` to the same element for the dark theme. Override the `--vui-*` variables on that element to customize the palette. The stylesheet supplies theme tokens and Tailwind source scanning. It requires Tailwind processing.

```tsx
"use client"

import { Button } from "velocity-ui-labs/button"

export function SaveButton() {
  return <Button onClick={() => alert("Saved")}>Save</Button>
}
```

Named exports are also available from `velocity-ui-labs`. Components and blocks have matching subpaths, including `velocity-ui-labs/dialog` and `velocity-ui-labs/accordion`. Import blocks from `velocity-ui-labs/blocks` or their individual `velocity-ui-labs/blocks/agent-plan` subpath. See `registry.json` for exports, signatures, dependencies and usage examples. Import the client components from a client boundary where the consumer framework requires one.

## Attribution

Velocity UI packages ship with clean React + TypeScript source and MIT / Apache-2.0 license notices preserved in `licenses/`. React, Radix UI, and peer dependencies retain their own licenses.

## Registry

`velocity-ui-labs/registry.json` exposes schema version 1. The accompanying `registry.schema.json` describes the fields. IDs correspond to catalog examples. Empty variants or assets indicate no separately recorded items. Source paths refer to the package source tree. Documentation paths refer to the local Velocity UI site.

### Install block source

From a React, TypeScript and Tailwind CSS 4 project with the `@/` alias pointing to the project root:

```sh
npx velocity-ui-labs add blocks/loading-state
```

The CLI installs dependencies and writes the block and its local imports into the project. Existing files with different contents are preserved and cause the command to stop. Use `npx velocity-ui-labs search <keyword>` to find blocks.
