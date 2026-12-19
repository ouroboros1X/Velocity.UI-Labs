// Adapted from shadcn/ui, MIT. See licenses/shadcn.md.
// Adapted from shadcn/ui · registry/new-york-v4/ui/skeleton.tsx · see licenses/shadcn.md
import { cn } from "../../lib/utils.js"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("animate-pulse rounded-md bg-accent", className)}
      {...props}
    />
  )
}

export { Skeleton }
