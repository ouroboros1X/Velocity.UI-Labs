"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(0);
    const options = ["AB231", "YX450", "TB127"];
    const pick = (i: number) => <button key={i} type="button" aria-pressed={n === i} className={n === i ? "bg-zinc-950 text-white dark:bg-white dark:text-black" : "bg-zinc-100 dark:bg-zinc-800"} onClick={() => set(i)}>{options[i]}</button>;
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-sky-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Airport Gate Finder</h2>
      <div className="grid gap-4 sm:grid-cols-2"><div><p className="mb-3">Select your flight</p><div className="flex flex-wrap gap-2">{options.map((_, i) => pick(i))}</div></div><div className="rounded-xl bg-zinc-900 p-5 text-amber-300"><div className="text-3xl font-semibold tracking-tight">↗ {["C4", "A9", "B1"][n]}</div>{[12, 6, 8][n]} min walk · Terminal {n + 1}</div></div>
    </section>);
}
