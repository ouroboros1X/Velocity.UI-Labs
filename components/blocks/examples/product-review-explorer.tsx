"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(0);
    const options = ["All", "5 stars", "4 stars"];
    const pick = (i: number) => <button key={i} type="button" aria-pressed={n === i} className={n === i ? "bg-zinc-950 text-white dark:bg-white dark:text-black" : "bg-zinc-100 dark:bg-zinc-800"} onClick={() => set(i)}>{options[i]}</button>;
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-violet-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Product Review Explorer</h2>
      <div className="flex flex-wrap gap-2">{options.map((_, i) => pick(i))}</div>{["Bright, crisp display.", "Great quality, bulky case.", "Setup took a minute."].map((x, i) => (!n || n === (i === 1 ? 2 : 1)) && <blockquote className="mt-4 border-l-2 border-violet-400 pl-4" key={x}><small>{"★".repeat(i === 1 ? 4 : 5)} · Verified buyer</small><p>{x}</p></blockquote>)}
    </section>);
}
