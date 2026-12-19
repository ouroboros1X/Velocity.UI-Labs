"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(["Clérigos", "Ribeira", "Bolhão", "Sé"]);
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-sky-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Trip Day Builder</h2>
      <div className="rounded-xl bg-sky-50 p-5 dark:bg-sky-950">Walking tour · Porto</div>{n.map((x, i) => <div className="flex flex-wrap items-center justify-between gap-3 py-3" key={x}><code>{10 + i}:00</code><b>{x}</b><button disabled={!i} className="disabled:opacity-30" onClick={() => { const a = [...n]; a.splice(i, 1); a.splice(i - 1, 0, x); set(a); }}>Move earlier ↑</button></div>)}
    </section>);
}
