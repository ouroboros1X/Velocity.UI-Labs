"use client"

import { FuzzyText } from "@/components/spectrumui/fuzzy-text"

export default function FuzzyTextDemo() {
  return (
    <div className="flex justify-center py-4">
      <FuzzyText text="SIGNAL INTERFERENCE" intensity={2.5} />
    </div>
  )
}
