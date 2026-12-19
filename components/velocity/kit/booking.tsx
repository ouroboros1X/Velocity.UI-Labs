"use client"
import { useState } from "react"
import "./kit.css"

export default function BookingDemo({ title = "Appointment Booking" }: { title?: string }) {
  const [date, pick] = useState(""),
    [time, choose] = useState("10:00"),
    [name, type] = useState(""),
    [done, book] = useState(false)

  return (
    <section aria-label={title} className="vx-kit vx-block">
      <div className="split">
        <aside>
          <small>DESIGN REVIEW</small>
          <h2>Studio visit</h2>
          <p>30 minutes · Local time</p>
          <b>
            {date || "Select a date"} · {time}
          </b>
        </aside>
        {done ? (
          <div>
            <h3>Thanks, {name}</h3>
            <p>Preview confirmed. No booking was sent.</p>
            <button className="act" onClick={() => book(false)}>
              Reschedule
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              book(true)
            }}
          >
            <label>
              Date
              <input required type="date" value={date} onChange={(e) => pick(e.target.value)} />
            </label>
            <div className="line">
              {["10:00", "12:30", "15:00"].map((x) => (
                <button
                  type="button"
                  className="act"
                  key={x}
                  aria-pressed={x === time}
                  onClick={() => choose(x)}
                >
                  {x}
                </button>
              ))}
            </div>
            <label>
              Guest
              <input required value={name} onChange={(e) => type(e.target.value)} />
            </label>
            <button className="act">Preview reservation</button>
          </form>
        )}
      </div>
    </section>
  )
}
