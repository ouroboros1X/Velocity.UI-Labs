"use client"
import { useState } from "react"
import "./kit.css"

export default function HeroSectionsDemo({ title = "Launch Hero" }: { title?: string }) {
  const [done, set] = useState(false)

  return (
    <section aria-label={title} className="vx-kit vx-block">
      <div className="split">
        <div>
          <small>FORM / EARLY ACCESS</small>
          <h2>Every print, in one place.</h2>
          <p>Keep editions, paper samples and proofs together.</p>
          {done ? (
            <output>Preview complete. No email sent.</output>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                set(true)
              }}
            >
              <input type="email" aria-label="Example email" placeholder="you@example.com" required />
              <button className="act">Preview signup →</button>
            </form>
          )}
        </div>
        <div className="art tall" />
      </div>
    </section>
  )
}
