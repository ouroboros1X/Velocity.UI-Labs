"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(false);
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-violet-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Digital License Wallet</h2>
      <div className="rounded-xl bg-violet-50 p-5 dark:bg-violet-950">Studio Audio · Personal license<p className="my-6 font-mono text-xl">{n ? "DEMO-ALFA-0001" : "••••-••••-••••"}</p><button className="bg-zinc-900 text-white dark:bg-white dark:text-black" onClick={() => set(!n)}>{n ? "Conceal" : "Reveal"} key</button></div><div className="flex flex-wrap items-center justify-between gap-3 py-3">Device seats<progress value={1} max={3}/>1 of 3</div>
    </section>);
}
