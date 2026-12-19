"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState("08:30");
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-amber-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Breakfast Delivery Window</h2>
      <div className="rounded-xl bg-amber-50 p-5 dark:bg-amber-950"><label className="flex flex-wrap items-center justify-between gap-3 py-3">Delivery time<input type="time" min="06:00" max="10:00" value={n} onChange={e => set(e.target.value)}/></label><p className="text-3xl font-semibold tracking-tight">{n < "06:00" || n > "10:00" ? "Choose 6–10 am" : n}</p></div><div className="flex flex-wrap items-center justify-between gap-3 py-3">Prepare 25 minutes before delivery <b>{n >= "06:00" && n <= "10:00" ? new Date(Date.parse("2027-01-01T" + n + "Z") - 1500000).toISOString().slice(11, 16) : "—"}</b></div>
    </section>);
}
