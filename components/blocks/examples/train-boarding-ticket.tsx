"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(0);
    const options = ["Mira Chen", "Theo Scott"];
    const [visible, reveal] = useState(false);
    const pick = (i: number) => <button key={i} type="button" aria-pressed={n === i} className={n === i ? "bg-zinc-950 text-white dark:bg-white dark:text-black" : "bg-zinc-100 dark:bg-zinc-800"} onClick={() => set(i)}>{options[i]}</button>;
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-sky-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Train Boarding Ticket</h2>
      <div className="rounded-xl bg-sky-50 p-5 dark:bg-sky-950"><div className="flex flex-wrap items-center justify-between gap-3 py-3"><strong className="text-3xl font-semibold tracking-tight">AMS → BER</strong><code>IC 142</code></div><div className="border-t border-dashed pt-4">{options[n]} · Coach 8 · Seat {21 + n}<div className="mt-3 font-mono tracking-widest">{visible ? "IC142-00" + (21 + n) : "••••••••"}</div></div></div><div className="flex flex-wrap items-center justify-between gap-3 py-3"><div className="flex flex-wrap gap-2">{options.map((_, i) => pick(i))}</div><button onClick={() => reveal(!visible)}>{visible ? "Hide" : "Show"} code</button></div>
    </section>);
}
