"use client"

import { TextCube } from "@/components/spectrumui/text-cube"

export default function TextCubeDemo() {
  return <div className="flex min-h-80 items-center justify-center px-6 py-10 text-neutral-900 dark:text-neutral-100">
    <TextCube word="VELOCITY" fill="letters" density={36} cubeSize={260} accentColor="#f97316" />
  </div>
}
