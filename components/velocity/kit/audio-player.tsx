"use client"
import { useState, useEffect } from "react"
import "./kit.css"

export default function AudioPlayerDemo({ title = "Audio Player" }: { title?: string }) {
  const [src, set] = useState("")
  useEffect(() => {
    const n = 64000,
      b = new ArrayBuffer(44 + n),
      d = new DataView(b)
    function text(i: number, t: string) {
      for (let j = 0; j < t.length; j++) d.setUint8(i + j, t.charCodeAt(j))
    }
    text(0, "RIFF")
    d.setUint32(4, n + 36, true)
    text(8, "WAVEfmt ")
    d.setUint32(16, 16, true)
    d.setUint16(20, 1, true)
    d.setUint16(22, 1, true)
    d.setUint32(24, 8000, true)
    d.setUint32(28, 8000, true)
    d.setUint16(32, 1, true)
    d.setUint16(34, 8, true)
    text(36, "data")
    d.setUint32(40, n, true)
    for (let i = 0; i < n; i++) {
      const t = (i % 4000) / 8000
      d.setUint8(
        i + 44,
        128 +
          40 * Math.sin(t * 2 * Math.PI * [330, 440, 494, 660][Math.floor(i / 4000) % 4]) * Math.exp(-8 * t),
      )
    }
    const url = URL.createObjectURL(new Blob([b], { type: "audio/wav" }))
    set(url)
    return () => URL.revokeObjectURL(url)
  }, [])

  return (
    <section aria-label={title} className="vx-kit">
      <h3>Studio chimes</h3>
      <audio controls aria-label="Studio chimes" style={{ width: "100%" }} src={src || undefined} />
    </section>
  )
}
