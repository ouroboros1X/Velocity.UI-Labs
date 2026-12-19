// Adapted for Velocity UI. The deck works at narrow widths and supports the keyboard.
"use client"

import { useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import { Aperture, Box, Layers } from "lucide-react"

const deck = [
  { title: "Photography", icon: Aperture, paper: "#dfdbff" },
  { title: "Objects", icon: Box, paper: "#fda567" },
  { title: "Textures", icon: Layers, paper: "#c2ea9f" },
]

export default function AnimatedCardDemo() {
  const [first, select] = useState(0)
  const reduced = useReducedMotion()
  return (
    <button
      className="relative h-56 w-full max-w-72"
      aria-label={"Show next collection. Current collection is " + deck[first].title}
      onClick={() => select((first + 1) % deck.length)}
    >
      {deck.map(({ title, icon: Icon, paper }, i) => {
        const layer = (i - first + deck.length) % deck.length
        return (
          <motion.span
            key={title}
            initial={false}
            animate={{ rotate: (layer - 1) * 9, y: (1 - layer) * 6, x: (layer - 1) * 13 }}
            transition={{ duration: reduced ? 0 : 0.35 }}
            className="absolute inset-x-[15%] inset-y-[12%] flex flex-col justify-between rounded-xl border border-black/10 p-5 text-left text-black shadow-lg"
            style={{ background: paper, zIndex: 3 - layer }}
          >
            <Icon size={35} strokeWidth={1.5} />
            <span className="font-mono text-xs">VOL. 0{i + 1}</span>
            <span className="text-lg font-semibold tracking-tight">{title}</span>
          </motion.span>
        )
      })}
    </button>
  )
}
