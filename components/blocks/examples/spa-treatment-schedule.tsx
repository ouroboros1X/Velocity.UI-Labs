"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(0);
    const options = ["Massage", "Facial", "Sauna"];
    const pick = (i: number) => <button key={i} type="button" aria-pressed={n === i} className={n === i ? "bg-zinc-950 text-white dark:bg-white dark:text-black" : "bg-zinc-100 dark:bg-zinc-800"} onClick={() => set(i)}>{options[i]}</button>;
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-amber-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Spa Treatment Schedule</h2>
      <div className="grid gap-4 sm:grid-cols-2"><div>{options.map((x, i) => <div className="flex flex-wrap items-center justify-between gap-3 py-3" key={x}>{pick(i)}{[60, 45, 30][i]} min</div>)}</div><div className="rounded-xl bg-amber-50 p-5 dark:bg-amber-950"><small>Next opening</small><p className="text-3xl font-semibold tracking-tight">{["14:30", "16:15", "11:00"][n]}</p>{["Sasha · Suite 3", "Lee · Suite 1", "Private room"][n]}</div></div>
    </section>);
}
