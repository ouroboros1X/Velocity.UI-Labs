// Adapted from shadcn/ui · registry/new-york-v4/examples/sonner-demo.tsx · see licenses/shadcn.md
"use client"

import { toast } from "sonner"

import { Button } from "@/components/shadcn/button"

export default function SonnerDemo() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast("Event has been created", {
          description: "Sunday, December 03, 2023 at 9:00 AM",
          action: {
            label: "Undo",
            onClick: () => console.log("Undo"),
          },
        })
      }
    >
      Show Toast
    </Button>
  )
}
