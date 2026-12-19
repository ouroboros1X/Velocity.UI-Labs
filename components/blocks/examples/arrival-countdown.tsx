"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState("");
    const today = new Date().toISOString().slice(0, 10);
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-sky-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Arrival Countdown</h2>
      <div className="flex flex-wrap items-center justify-between gap-3 py-3"><label>Departure <input className="rounded-lg border p-3" type="date" min={today} value={n} onChange={e => set(e.target.value)}/></label><output className="text-3xl font-semibold tracking-tight">{n ? Math.max(0, (Date.parse(n) - Date.parse(today)) / 86400000) + " days" : "Choose date"}</output></div>
    </section>);
}
