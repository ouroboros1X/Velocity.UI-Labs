"use client"
import { useState } from "react"
import "./kit.css"

export default function AuthenticationDemo({ title = "Account Access" }: { title?: string }) {
  const [mode, set] = useState("Sign in"),
    [step, next] = useState(0)

  return (
    <section aria-label={title} className="vx-kit vx-block">
      <div className="split">
        <aside>
          <small>ATELIER / MEMBERS</small>
          <h2>Welcome to the studio.</h2>
          <p>Local form demo. Use fictional details only.</p>
        </aside>
        <form
          key={mode + step}
          onSubmit={(e) => {
            e.preventDefault()
            next(step + 1)
          }}
        >
          <h3>{mode}</h3>
          {!step ? (
            <>
              <label>
                Email
                <input type="email" required autoComplete="off" />
              </label>
              {mode !== "Recover" && (
                <label>
                  Password
                  <input type="password" required minLength={8} autoComplete="new-password" />
                </label>
              )}
            </>
          ) : step === 1 ? (
            <label>
              Demo code · 204816
              <input required pattern="204816" inputMode="numeric" />
            </label>
          ) : (
            <output>Demo complete</output>
          )}
          {step < 2 && <button className="act">Continue</button>}
          <div className="line">
            {["Sign in", "Register", "Recover"]
              .filter((x) => x !== mode || step === 2)
              .map((x) => (
                <button
                  type="button"
                  key={x}
                  onClick={() => {
                    set(x)
                    next(0)
                  }}
                >
                  {x}
                </button>
              ))}
          </div>
        </form>
      </div>
    </section>
  )
}
