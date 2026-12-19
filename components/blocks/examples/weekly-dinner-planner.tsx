"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState([0, 1, 2, 3, 4]);
    const options = ["Mon", "Tue", "Wed", "Thu", "Fri"];
    const menu = ["Ramen", "Tacos", "Salad", "Soup", "Pasta", "Rice"];
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-orange-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Weekly Dinner Planner</h2>
      <div className="grid gap-2 sm:grid-cols-5">{options.map((x, i) => <div key={x} className="rounded-xl bg-orange-50 p-5 dark:bg-orange-950"><small>{x}</small><b className="my-3 block">{menu[n[i]]}</b><button className="border" onClick={() => set(n.map((v, j) => i === j ? (v + 1) % menu.length : v))}>Swap</button></div>)}</div><div className="flex flex-wrap items-center justify-between gap-3 py-3">{new Set(n).size} different meals<button className="bg-zinc-900 text-white dark:bg-white dark:text-black" onClick={() => set([...n.slice(1), n[0]])}>Rotate week</button></div>
    </section>);
}
