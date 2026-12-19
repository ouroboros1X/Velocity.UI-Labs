"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(6);
    const options = ["Hosta", "Parsley", "Rosemary", "Tomato"];
    const a = [0, 3, 5, 6];
    const b = [4, 7, 10, 10];
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-emerald-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Sunlight Plant Finder</h2>
      <label className="flex flex-wrap items-center justify-between gap-3 py-3">Direct sun · {n} hours<input type="range" max="10" value={n} onChange={e => set(+e.target.value)}/></label><div className="grid gap-4 sm:grid-cols-2">{options.map((x, i) => n >= a[i] && n <= b[i] && <article key={x} className="rounded-xl bg-emerald-50 p-5 dark:bg-emerald-950"><h3 className="text-lg font-bold">{x}</h3>{a[i]}–{b[i]} hours</article>)}</div>
    </section>);
}
