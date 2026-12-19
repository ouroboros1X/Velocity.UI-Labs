"use client"

import { MaskInput } from "@/components/spectrumui/mask-input"

export default function MaskInputDemo() {
  return (
    <div className="flex justify-center">
      <MaskInput mask="0000 0000 0000 0000" label="Card Number" />
    </div>
  )
}
