"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(140);
    const [v, edit] = useState("");
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-violet-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Auction Bid Panel</h2>
      <div className="rounded-xl bg-violet-50 p-5 dark:bg-violet-950">Lot 18 · Vintage turntable<p className="text-3xl font-semibold tracking-tight">${n}</p>Current bid</div><form className="flex flex-wrap items-center justify-between gap-3 py-3" onSubmit={e => { e.preventDefault(); set(+v); edit(""); }}><input required aria-label="Offer" placeholder={"Minimum $" + (n + 5)} className="border p-2" type="number" min={n + 5} value={v} onChange={e => edit(e.target.value)}/><button className="bg-zinc-900 text-white dark:bg-white dark:text-black">Place demo bid</button></form>
    </section>);
}
