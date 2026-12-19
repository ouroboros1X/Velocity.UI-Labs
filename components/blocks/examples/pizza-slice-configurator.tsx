"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(0);
    const options = ["Left", "Right"];
    const [sides, change] = useState(["Basil", "Olives"]);
    const pick = (i: number) => <button key={i} type="button" aria-pressed={n === i} className={n === i ? "bg-zinc-950 text-white dark:bg-white dark:text-black" : "bg-zinc-100 dark:bg-zinc-800"} onClick={() => set(i)}>{options[i]}</button>;
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-amber-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Pizza Slice Configurator</h2>
      <div className="grid gap-4 sm:grid-cols-2"><div className="mx-auto flex h-40 w-40 overflow-hidden rounded-full border-8 border-amber-600 bg-yellow-100 text-center text-xs text-black">{sides.map((x, i) => <div className="grid flex-1 place-items-center border-r" key={i}>{x}</div>)}</div><div><div className="flex flex-wrap gap-2">{options.map((_, i) => pick(i))}</div><div className="flex flex-wrap items-center justify-between gap-3 py-3">{["Basil", "Olives", "Chili"].map(x => <button key={x} className="border" onClick={() => change(sides.map((y, i) => n === i ? x : y))}>{x}</button>)}</div></div></div>
    </section>);
}
