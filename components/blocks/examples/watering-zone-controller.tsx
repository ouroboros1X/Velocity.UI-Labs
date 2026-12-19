"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState([10, 20, 15]);
    const options = ["Herb border", "Orchard", "Vegetables"];
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-emerald-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Watering Zone Controller</h2>
      {options.map((x, i) => <label key={x} className="flex flex-wrap items-center justify-between gap-3 py-3">{x}<input type="range" min="0" max="45" value={n[i]} onChange={e => set(n.map((v, j) => i === j ? +e.target.value : v))}/>{n[i]} min</label>)}<div className="rounded-xl bg-emerald-50 p-5 dark:bg-emerald-950">Total water at 8 L/min · <b className="text-3xl font-semibold tracking-tight">{n.reduce((a, b) => a + b, 0) * 8} L</b></div>
    </section>);
}
