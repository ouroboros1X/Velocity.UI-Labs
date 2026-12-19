"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState([0]);
    const options = ["Tripod", "Lens", "Microphone"];
    const p = [45, 110, 80];
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-violet-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Bundle Builder</h2>
      <div className="grid gap-3 sm:grid-cols-3">{options.map((x, i) => <button className="border" aria-pressed={n.includes(i)} key={x} onClick={() => set(n.includes(i) ? n.filter(j => j !== i) : [...n, i])}>{x}<p className="py-4 text-xl">${p[i]}</p>{n.includes(i) ? "Remove" : "Add"}</button>)}</div><div className="flex flex-wrap items-center justify-between gap-3 py-3">{n.length === 3 ? "15% bundle discount" : "Select all to save 15%"}<b className="text-3xl font-semibold tracking-tight">${(n.reduce((a, i) => a + p[i], 0) * (n.length === 3 ? .85 : 1)).toFixed(2)}</b></div>
    </section>);
}
