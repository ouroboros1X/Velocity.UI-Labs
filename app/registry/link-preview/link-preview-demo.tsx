"use client"

import { LinkPreview } from "@/components/spectrumui/link-preview"

export default function LinkPreviewDemo() {
  return (
    <div className="flex min-h-48 items-center justify-center p-6 text-xs text-neutral-600 dark:text-neutral-300">
      <p>
        Explore the{" "}
        <LinkPreview
          href="https://ui.shadcn.com"
          title="shadcn/ui Registry"
          description="Accessible React primitives styled with Tailwind CSS and distributed via open registry schemas."
          domain="ui.shadcn.com"
        >
          component registry specification
        </LinkPreview>{" "}
        for portable installation.
      </p>
    </div>
  )
}
