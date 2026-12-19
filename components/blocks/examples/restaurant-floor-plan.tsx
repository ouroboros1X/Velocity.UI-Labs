"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(0);
    const options = ["Window", "Garden", "Bar", "Patio"];
    const sizes = [2, 6, 3, 4];
    const [seats, party] = useState(2);
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-amber-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Restaurant Floor Plan</h2>
      <div className="flex flex-wrap items-center justify-between gap-3 py-3">Party of {seats}<input aria-label="Guests" type="range" min="1" max="6" value={seats} onChange={e => { party(+e.target.value); set(-1); }}/></div><div className="grid grid-cols-2 gap-5 rounded-xl border p-4">{options.map((x, i) => <button key={x} disabled={sizes[i] < seats} className={"h-20 disabled:opacity-30 " + (i === n ? "bg-amber-500 text-black" : "bg-zinc-400/15")} onClick={() => set(i)}>{x} · {sizes[i]} seats</button>)}</div><p className="mt-4">{options[n] ?? "Choose table"}</p>
    </section>);
}
