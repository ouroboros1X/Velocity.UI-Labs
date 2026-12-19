"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState([55, 30, 15]);
    const options = ["Carbohydrate", "Protein", "Fat"];
    const k = n.map((x, i) => x * (i === 2 ? 9 : 4));
    const total = k.reduce((x, y) => x + y, 0);
    const colors = ["#fb923c", "#0d9488", "#6366f1"];
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-orange-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Macro Energy Breakdown</h2>
      <div className="flex flex-wrap items-center justify-between gap-3 py-3"><b className="text-3xl font-semibold tracking-tight">{total} kcal</b></div><div className="flex h-4 overflow-hidden rounded-full">{k.map((x, i) => <div key={i} style={{ width: 100 * x / (total || 1) + "%", background: colors[i] }}/>)}</div>{options.map((x, i) => <label key={x} className="flex flex-wrap items-center justify-between gap-3 py-3"><span className="border-l-4 pl-2" style={{ borderColor: colors[i] }}>{x}</span><input type="range" value={n[i]} onChange={e => set(n.map((v, j) => i === j ? +e.target.value : v))}/>{n[i]} g</label>)}
    </section>);
}
