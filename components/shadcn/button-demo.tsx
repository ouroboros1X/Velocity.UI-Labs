// Adapted from shadcn/ui · registry/new-york-v4/examples/button-demo.tsx · see licenses/shadcn.md
import { ArrowUpIcon } from "lucide-react"

import { Button } from "@/components/shadcn/button"

export default function ButtonDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2 md:flex-row">
      <Button variant="outline">Button</Button>
      <Button variant="outline" size="icon" aria-label="Submit">
        <ArrowUpIcon />
      </Button>
    </div>
  )
}
