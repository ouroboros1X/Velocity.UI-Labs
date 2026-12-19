"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(0);
    const options = ["Clay", "Midnight", "Lime"];
    const pick = (i: number) => <button key={i} type="button" aria-pressed={n === i} className={n === i ? "bg-zinc-950 text-white dark:bg-white dark:text-black" : "bg-zinc-100 dark:bg-zinc-800"} onClick={() => set(i)}>{options[i]}</button>;
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-violet-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Sneaker Color Studio</h2>
      <div className="grid gap-4 sm:grid-cols-2"><div className="grid h-44 place-items-center rounded-xl bg-zinc-200"><svg viewBox="0 0 210 95" className="w-4/5"><path d="M10 23 Q40 42 80 8 L118 42 Q162 62 188 59 Q205 60 199 84 H12Z" fill={["#b45330", "#242424", "#98cb42"][n]}/><path d="M10 78H200M80 27L95 47M94 31L107 48" stroke="white" strokeWidth="7"/></svg></div><div className="self-center"><h3 className="text-3xl font-semibold tracking-tight">Run 03</h3><div className="flex flex-wrap items-center justify-between gap-3 py-3"><div className="flex flex-wrap gap-2">{options.map((_, i) => pick(i))}</div></div>{[6, 0, 2][n]} pairs available</div></div>
    </section>);
}
