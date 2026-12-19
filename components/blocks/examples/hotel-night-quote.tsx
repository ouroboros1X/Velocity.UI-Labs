"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState("2027-06-01");
    const [end, edit] = useState("2027-06-04");
    const nights = (Date.parse(end) - Date.parse(n)) / 86400000;
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-amber-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Hotel Night Quote</h2>
      <div className="grid gap-4 sm:grid-cols-2"><div><label>Arrival<input type="date" className="block border p-2" value={n} onChange={e => set(e.target.value)}/></label><label>Departure<input type="date" className="block border p-2" value={end} onChange={e => edit(e.target.value)}/></label></div><div className="rounded-xl bg-amber-50 p-5 dark:bg-amber-950">{nights > 0 ? <>{nights} nights × $125 + $45 cleaning<p className="text-3xl font-semibold tracking-tight">${nights * 125 + 45}</p></> : "Select a later departure"}</div></div>
    </section>);
}
