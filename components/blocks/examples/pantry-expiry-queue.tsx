"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState([0, 1, 2, 3]);
    const options = ["Spinach", "Tofu", "Blueberries", "Yogurt"];
    const days = [2, 7, 1, 5];
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-orange-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Pantry Expiry Queue</h2>
      <p className="rounded-xl bg-orange-50 p-5 dark:bg-orange-950">Use soon · {n.filter(i => days[i] <= 2).length} items within 2 days</p>{n.slice().sort((a, b) => days[a] - days[b]).map(i => <div className="flex flex-wrap items-center justify-between gap-3 py-3" key={i}><b>{options[i]}</b>{days[i]} days<button onClick={() => set(n.filter(j => j !== i))}>Used</button></div>)}<button className="bg-zinc-900 text-white dark:bg-white dark:text-black" onClick={() => set([0, 1, 2, 3])}>Restore list</button>
    </section>);
}
