"use client"
import { useState, useRef, useEffect } from "react"
import "./kit.css"

export default function SpeechInputDemo({ title = "Speech Input" }: { title?: string }) {
  interface Voice {
    start(): void
    abort(): void
    onresult: (e: { results: { transcript: string }[][] }) => void
    onerror: () => void
    onend: () => void
  }
  const [note, set] = useState(""),
    [status, show] = useState(""),
    ref = useRef<Voice | null>(null)
  useEffect(() => () => ref.current?.abort(), [])
  function dictate() {
    if (ref.current) {
      ref.current.abort()
      return
    }
    const browser = window as Window & {
      SpeechRecognition?: new () => Voice
      webkitSpeechRecognition?: new () => Voice
    }
    const Speech = browser.SpeechRecognition || browser.webkitSpeechRecognition
    if (!Speech) {
      show("Dictation unavailable. Type below.")
      return
    }
    const voice = (ref.current = new Speech())
    voice.onresult = (e) => set((old) => old + e.results[0][0].transcript)
    voice.onerror = () => show("Unable to hear audio. Check microphone permissions.")
    voice.onend = () => {
      ref.current = null
      show((s) => (s === "Listening" ? "" : s))
    }
    show("Listening")
    voice.start()
  }

  return (
    <section aria-label={title} className="vx-kit">
      <textarea aria-label="Note" value={note} onChange={(e) => set(e.target.value)} />
      <p>Your browser may send audio to its speech service.</p>
      <button className="act" onClick={dictate}>
        {status === "Listening" ? "Stop" : "Dictate"}
      </button>
      <output>{status}</output>
    </section>
  )
}
