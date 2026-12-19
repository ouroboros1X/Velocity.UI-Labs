"use client"

import { ElasticLettering } from "@/components/spectrumui/elastic-lettering"

export default function ElasticLetteringDemo() {
  return <div className="flex min-h-72 items-center justify-center px-8 py-10 text-neutral-950 dark:text-white"><ElasticLettering text="Built to bounce back" followStrength={0.35} echoes={3} scatterOnHover scatterVelocity={220} scatterReturnAfter={1.1} echoColors={["#fb7185", "#8b5cf6"]} /></div>
}
