// Adapted from shadcn/ui, MIT. See licenses/shadcn.md.
// Adapted from shadcn/ui · registry/new-york-v4/ui/label.tsx · see licenses/shadcn.md
"use client"

import * as React from "react"
import { cn } from "../../lib/utils.js"
import { Label as LabelPrimitive } from "radix-ui"

function Label({
  className,
  ...props
}: React.ComponentProps<typeof LabelPrimitive.Root>) {
  return (
    <LabelPrimitive.Root
      data-slot="label"
      className={cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Label }
