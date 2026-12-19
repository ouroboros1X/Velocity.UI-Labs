// Adapted from shadcn/ui, MIT. See licenses/shadcn.md.
// Adapted from shadcn/ui · registry/new-york-v4/ui/aspect-ratio.tsx · see licenses/shadcn.md
"use client"

import { AspectRatio as AspectRatioPrimitive } from "radix-ui"

function AspectRatio({
  ...props
}: React.ComponentProps<typeof AspectRatioPrimitive.Root>) {
  return <AspectRatioPrimitive.Root data-slot="aspect-ratio" {...props} />
}

export { AspectRatio }
