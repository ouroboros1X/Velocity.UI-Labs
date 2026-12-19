"use client"
import { useState } from "react"
import "./kit.css"

export default function OnboardingDemo({ title = "Workspace Onboarding" }: { title?: string }) {
  const [step, set] = useState(0),
    [name, type] = useState(""),
    [goal, choose] = useState("Prototype")

  return (
    <section aria-label={title} className="vx-kit vx-block">
      <div className="split">
        <aside>
          <small>GET STARTED / 0{step + 1}</small>
          <h2>{["Name your studio", "Choose a workflow", "Ready to start"][step]}</h2>
          <progress max={3} value={step + 1} />
        </aside>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            set((step + 1) % 3)
          }}
        >
          {step === 0 ? (
            <label>
              Studio name
              <input required value={name} onChange={(e) => type(e.target.value)} />
            </label>
          ) : step === 1 ? (
            <label>
              Goal
              <select value={goal} onChange={(e) => choose(e.target.value)}>
                <option>Prototype</option>
                <option>Publish</option>
                <option>Collaborate</option>
              </select>
            </label>
          ) : (
            <output>
              {name} · {goal}
            </output>
          )}
          <div className="line">
            {step > 0 && (
              <button type="button" onClick={() => set(step - 1)}>
                Back
              </button>
            )}
            <button className="act">{step === 2 ? "Start over" : "Continue"}</button>
          </div>
        </form>
      </div>
    </section>
  )
}
