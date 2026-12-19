"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(0);
    const seat = (i: number) => (1 + Math.floor(i / 4)) + "ABCD"[i % 4];
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-sky-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Cabin Seat Map</h2>
      <div className="grid gap-4 sm:grid-cols-2"><div className="grid grid-cols-4 gap-2">{Array.from({ length: 16 }, (_, i) => <button className={"disabled:opacity-25 " + (n === i ? "bg-sky-600 text-white" : "bg-zinc-400/20")} disabled={[2, 4, 10].includes(i)} key={i} onClick={() => set(i)}>{seat(i)}</button>)}</div><div className="rounded-xl bg-sky-50 p-5 dark:bg-sky-950">Flight AX 304<p className="text-3xl font-semibold tracking-tight">{seat(n)}</p>{[0, 3].includes(n % 4) ? "Window" : "Aisle"} · {n < 4 ? "Extra legroom" : "Standard"}</div></div>
    </section>);
}
