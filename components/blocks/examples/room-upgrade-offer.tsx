"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(false);
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-amber-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Room Upgrade Offer</h2>
      <div className="grid gap-4 sm:grid-cols-2"><div className="rounded-xl bg-amber-50 p-5 dark:bg-amber-950"><small>Two nights</small><h3 className="text-3xl font-semibold tracking-tight">{n ? "Garden suite" : "Classic room"}</h3>{n ? "Private patio and breakfast" : "City view"}</div><div className="self-center"><div className="flex flex-wrap items-center justify-between gap-3 py-3">Total<b className="text-3xl font-semibold tracking-tight">${n ? 330 : 240}</b></div><button className="bg-zinc-900 text-white dark:bg-white dark:text-black" onClick={() => set(!n)}>{n ? "Undo upgrade" : "Upgrade for $45/night"}</button></div></div>
    </section>);
}
