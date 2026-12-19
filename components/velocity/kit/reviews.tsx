"use client"
import { useState } from "react"
import "./kit.css"

export default function ReviewsDemo({ title = "Product Reviews" }: { title?: string }) {
  const [reviews, set] = useState([
      { n: 5, t: "Rich ink and beautiful texture." },
      { n: 4, t: "Easy to frame." },
    ]),
    [min, filter] = useState(1)

  return (
    <section aria-label={title} className="vx-kit vx-block">
      <div className="split">
        <div>
          <h3>Product reviews</h3>
          <select aria-label="Minimum rating" onChange={(e) => filter(+e.target.value)}>
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>
                {n}+ stars
              </option>
            ))}
          </select>
          {reviews
            .filter((r) => r.n >= min)
            .map((r, i) => (
              <p key={i}>
                {"★".repeat(r.n)} · {r.t}
              </p>
            ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            const form = new FormData(e.currentTarget)
            set([{ n: Number(form.get("n")), t: String(form.get("t")) }, ...reviews])
            filter(1)
            e.currentTarget.reset()
          }}
        >
          <label>
            Rating
            <input type="number" name="n" defaultValue="5" min="1" max="5" required />
          </label>
          <textarea aria-label="Review" name="t" required />
          <button className="act">Add review</button>
        </form>
      </div>
    </section>
  )
}
