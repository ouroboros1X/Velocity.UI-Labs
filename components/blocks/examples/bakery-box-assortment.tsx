"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState([] as string[]);
    const options = ["Croissant", "Tart", "Roll"];
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-amber-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Bakery Box Assortment</h2>
      <div className="grid grid-cols-3 gap-2">{Array.from({ length: 6 }, (_, i) => <button className="h-16 border border-dashed" key={i} disabled={!n[i]} onClick={() => set(n.filter((_, j) => j !== i))}>{n[i] ? n[i] + " ×" : "Empty"}</button>)}</div><div className="flex flex-wrap items-center justify-between gap-3 py-3">{options.map(x => <button className="bg-zinc-900 text-white dark:bg-white dark:text-black" key={x} disabled={n.length >= 6} onClick={() => set([...n, x])}>+ {x}</button>)}</div>{6 - n.length} spaces left
    </section>);
}
