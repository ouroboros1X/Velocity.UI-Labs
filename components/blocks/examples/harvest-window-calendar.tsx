"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(0);
    const options = ["Radish", "Carrot", "Squash"];
    const [v, edit] = useState("2027-04-10");
    const days = [28, 70, 90];
    const date = (d: number) => new Date(Date.parse(v) + d * 86400000).toISOString().slice(0, 10);
    const pick = (i: number) => <button key={i} type="button" aria-pressed={n === i} className={n === i ? "bg-zinc-950 text-white dark:bg-white dark:text-black" : "bg-zinc-100 dark:bg-zinc-800"} onClick={() => set(i)}>{options[i]}</button>;
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-emerald-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Harvest Window Calendar</h2>
      <div className="flex flex-wrap gap-2">{options.map((_, i) => pick(i))}</div><label className="flex flex-wrap items-center justify-between gap-3 py-3">Sowing date<input className="border p-2" type="date" value={v} onChange={e => edit(e.target.value)}/></label><div className="rounded-xl bg-emerald-50 p-5 dark:bg-emerald-950">Estimated harvest<p className="text-xl font-semibold">{v ? date(days[n]) + " → " + date(days[n] + 14) : "Enter sowing date"}</p></div>
    </section>);
}
