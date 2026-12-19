"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(1);
    const options = ["Packed", "Collected", "In transit", "Delivered"];
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-violet-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Shipment Tracking Steps</h2>
      <div className="flex flex-wrap items-center justify-between gap-3 py-3"><b>Parcel #VX2038</b><button className="bg-zinc-900 text-white dark:bg-white dark:text-black" onClick={() => set((n + 1) % 4)}>{n === 3 ? "Replay" : "Advance demo"}</button></div><div className="my-4 flex gap-1">{options.map((x, i) => <div className="flex-1" key={x}><div className={"mb-2 h-2 rounded-full " + (i <= n ? "bg-violet-500" : "bg-zinc-400/30")}/>{x}</div>)}</div><p className="rounded-xl bg-violet-50 p-5 dark:bg-violet-950">{["Warehouse 1", "Leeds depot", "London hub", "Front desk"][n]}</p>
    </section>);
}
