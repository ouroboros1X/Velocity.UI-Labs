"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState([400, 7, 2]);
    const options = ["Distance (km)", "Liters per 100 km", "Travelers"];
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-sky-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Road Trip Fuel Budget</h2>
      <div className="grid gap-4 sm:grid-cols-2"><div>{options.map((x, i) => <label className="flex flex-wrap items-center justify-between gap-3 py-3" key={x}>{x}<input className="w-20 border p-1" type="number" min={1} value={n[i]} onChange={e => set(n.map((y, j) => i === j ? Math.max(1, +e.target.value) : y))}/></label>)}</div><div className="rounded-xl bg-sky-50 p-5 dark:bg-sky-950">Fuel at $1.60 per liter<p className="text-3xl font-semibold tracking-tight">${(n[0] * n[1] * .016 / n[2]).toFixed(2)}</p>per traveler</div></div>
    </section>);
}
