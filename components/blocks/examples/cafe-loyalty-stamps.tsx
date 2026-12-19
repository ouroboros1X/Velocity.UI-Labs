"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(5);
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-amber-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Cafe Loyalty Stamps</h2>
      <div className="grid grid-cols-4 gap-3">{Array.from({ length: 8 }, (_, i) => <div key={i} className={"grid aspect-square max-h-20 place-items-center rounded-full border border-dashed text-2xl " + (i < n ? "bg-amber-400 text-black" : "")}>{i < n ? "✓" : i + 1}</div>)}</div><div className="flex flex-wrap items-center justify-between gap-3 py-3">{8 - n} until reward<button className="bg-zinc-900 text-white dark:bg-white dark:text-black" onClick={() => set(n === 8 ? 0 : n + 1)}>{n === 8 ? "Redeem drink" : "Stamp visit"}</button></div>
    </section>);
}
