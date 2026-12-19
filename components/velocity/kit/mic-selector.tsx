"use client"
import { useState, useRef, useEffect } from "react"
import "./kit.css"

export default function MicSelectorDemo({ title = "Microphone Selector" }: { title?: string }) {
  const [inputs, list] = useState<MediaDeviceInfo[]>([]),
    [error, fail] = useState(""),
    [level, set] = useState(0),
    [live, mark] = useState(false)
  const stop = useRef<() => void>(() => {}),
    version = useRef(0)
  useEffect(
    () => () => {
      version.current++
      stop.current()
    },
    [],
  )
  async function start(deviceId?: string) {
    const id = ++version.current
    stop.current()
    mark(false)
    fail("")
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: deviceId ? { deviceId: { exact: deviceId } } : true,
      })
      if (id !== version.current) {
        stream.getTracks().forEach((t) => t.stop())
        return
      }
      stop.current = () => stream.getTracks().forEach((t) => t.stop())
      const ctx = new AudioContext(),
        node = ctx.createAnalyser()
      ctx.createMediaStreamSource(stream).connect(node)
      const values = new Uint8Array(node.frequencyBinCount)
      const timer = setInterval(() => {
        node.getByteFrequencyData(values)
        set(Math.max(...values))
      }, 100)
      stop.current = () => {
        clearInterval(timer)
        stream.getTracks().forEach((t) => t.stop())
        void ctx.close()
      }
      mark(true)
      const devices = await navigator.mediaDevices.enumerateDevices()
      if (id === version.current) list(devices.filter((d) => d.kind === "audioinput"))
    } catch {
      if (id === version.current) {
        stop.current()
        mark(false)
        fail("Microphone unavailable. Check browser permissions.")
      }
    }
  }

  return (
    <section aria-label={title} className="vx-kit">
      {live && (
        <>
          <select aria-label="Microphone" onChange={(e) => start(e.target.value)}>
            {inputs.map((d, i) => (
              <option value={d.deviceId} key={d.deviceId}>
                {d.label || "Input " + (i + 1)}
              </option>
            ))}
          </select>
          <meter min={0} max={255} value={level} aria-label="Signal level" />
        </>
      )}
      <button
        className="act"
        onClick={() => {
          if (live) {
            version.current++
            stop.current()
            mark(false)
          } else void start()
        }}
      >
        {live ? "Stop microphone" : "Test microphone"}
      </button>
      <output>{error}</output>
    </section>
  )
}
