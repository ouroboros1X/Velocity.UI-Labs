'use client'

import * as React from 'react'
import { TypographicWall } from '@/components/spectrumui/typographic-wall'

export default function TypographicWallDemo() {
  const wall = React.useRef<{ shuffle: () => void; replay: () => void; focus: (index: number | null) => void }>(null)
  return <div className="space-y-4 px-4 py-6"><TypographicWall wallRef={wall} words={[{label:'Work',href:'#work'},{label:'Studio'},{label:'Journal'},{label:'Archive'},{label:'Contact'}]} layout="scatter" className="min-h-72" onWordClick={(word)=>{if(word==='Studio')wall.current?.replay()}} /><div className="flex justify-center gap-2"><button type="button" onClick={()=>wall.current?.shuffle()} className="rounded-full border border-neutral-300 px-4 py-2 text-sm text-neutral-100">Shuffle words</button><button type="button" onClick={()=>wall.current?.replay()} className="rounded-full border border-neutral-700 px-4 py-2 text-sm text-neutral-100">Replay scan</button></div></div>
}
