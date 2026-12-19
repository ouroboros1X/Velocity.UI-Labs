# Velocity UI Labs

Local release candidate 0.1.0. The selected npm name is `velocity-ui-labs`. This package has not been published. The private flag prevents accidental publication.

This candidate contains 107 component entries across 99 families and 92 block entries. Other catalog entries remain outside the package pending implementation and licensing review.

## Local installation

Build and pack from this repository.

```sh
cd packages/velocity-ui-labs
npm run pack:local
```

Install the resulting tarball in a consumer project. Adjust the path to its location.

```sh
npm install ./velocity-ui-labs-0.1.0.tgz
```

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

The primitives are adapted from shadcn/ui and Spectrum UI. The MIT and Apache 2.0 licenses and source notices are preserved in `licenses/`. React, Radix UI and the other dependencies retain their own licenses.

## Registry

`velocity-ui-labs/registry.json` exposes schema version 1. The accompanying `registry.schema.json` describes the fields. IDs correspond to catalog examples. Empty variants or assets indicate no separately recorded items. Source paths refer to the package source tree. Documentation paths refer to the local Velocity UI site.

## Release status

Run the repository's package build, validation and consumer checks before preparing a release. Confirm package ownership and licensing first. No publish command runs automatically.

This candidate is private and unpublished. Install the local tarball to use its component subpaths. See NPM-RELEASE.md for release instructions.
