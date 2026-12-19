"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState([] as string[]);
    const options = ["Passport", "Adapter", "Headphones", "Sunscreen"];
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-sky-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Travel Packing Checklist</h2>
      <div className="flex flex-wrap items-center justify-between gap-3 py-3"><progress value={n.length} max={options.length}/>{n.length} packed<button onClick={() => set([])}>Reset</button></div><div className="grid gap-4 sm:grid-cols-2">{options.map(x => <label className="rounded-xl bg-sky-50 p-5 dark:bg-sky-950" key={x}><input type="checkbox" checked={n.includes(x)} onChange={() => set(n.includes(x) ? n.filter(y => y !== x) : [...n, x])}/> {x}</label>)}</div>
    </section>);
}
