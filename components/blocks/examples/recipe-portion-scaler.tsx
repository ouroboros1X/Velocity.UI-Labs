"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(4);
    const options = ["Flour", "Milk", "Eggs", "Butter"];
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-orange-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Recipe Portion Scaler</h2>
      <div className="rounded-xl bg-orange-50 p-5 dark:bg-orange-950"><label className="flex flex-wrap items-center justify-between gap-3 py-3">Servings · {n}<input type="range" min="2" max="12" step="2" value={n} onChange={e => set(+e.target.value)}/></label></div>{options.map((x, i) => <div key={x} className="flex flex-wrap items-center justify-between gap-3 py-3"><b>{x}</b>{[60, 90, .5, 8][i] * n} {["g", "ml", "whole", "g"][i]}</div>)}
    </section>);
}
