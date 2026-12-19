"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(4);
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-sky-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Bike Hire Meter</h2>
      <div className="rounded-xl bg-sky-50 p-5 dark:bg-sky-950"><div className="text-3xl font-semibold tracking-tight">{n} hours</div><div className="flex flex-wrap items-center justify-between gap-3 py-3"><button className="bg-zinc-900 text-white dark:bg-white dark:text-black" onClick={() => set(Math.max(1, n - 1))}>− Hour</button><button className="bg-zinc-900 text-white dark:bg-white dark:text-black" onClick={() => set(Math.min(24, n + 1))}>+ Hour</button></div></div><div className="flex flex-wrap items-center justify-between gap-3 py-3">City bike · $6 per hour<b>${Math.min(n * 6, 36)} {n >= 6 && "· Daily cap"}</b></div>
    </section>);
}
