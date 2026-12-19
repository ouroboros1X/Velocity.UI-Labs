"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(0);
    const options = ["Paper", "Ribbon", "Fabric"];
    const pick = (i: number) => <button key={i} type="button" aria-pressed={n === i} className={n === i ? "bg-zinc-950 text-white dark:bg-white dark:text-black" : "bg-zinc-100 dark:bg-zinc-800"} onClick={() => set(i)}>{options[i]}</button>;
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-violet-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Gift Wrap Selector</h2>
      <div className="grid gap-4 sm:grid-cols-2"><div className="grid h-40 place-items-center rounded-xl bg-zinc-200"><div className="h-24 w-36 rounded shadow-lg" style={{ background: ["#cba985", "linear-gradient(90deg,#214433 45%,#edb04a 45% 55%,#214433 55%)", "repeating-linear-gradient(45deg,#a3a3e2 0 5px,#dcdcef 5px 10px)"][n] }}/></div><div className="self-center"><div className="flex flex-wrap gap-2">{options.map((_, i) => pick(i))}</div><p className="mt-4">Wrap fee · ${[0, 3, 6][n]}</p></div></div>
    </section>);
}
