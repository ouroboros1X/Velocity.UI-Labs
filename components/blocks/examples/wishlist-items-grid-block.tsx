"use client"
import * as React from "react"

const ITEMS = [
  { id: "w1", name: "Velocity Pro Seat", price: "$24/mo" },
  { id: "w2", name: "3D Shader Pack", price: "$49" },
]

export default function WishlistItemsGridBlock({ variant = "Default" }: { variant?: string }) {
  const [saved, setSaved] = React.useState(ITEMS)
  return (
    <section data-variant={variant} className="mx-auto w-full max-w-2xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-3">
      <h2 className="text-base font-semibold">Saved Wishlist ({saved.length})</h2>
      <div className="grid gap-3 sm:grid-cols-2 text-xs">
        {saved.map((item) => (
          <div key={item.id} className="flex items-center justify-between rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4">
            <div><div className="font-semibold">{item.name}</div><div className="font-mono text-zinc-500">{item.price}</div></div>
            <button type="button" onClick={() => setSaved((p) => p.filter((x) => x.id !== item.id))} className="text-zinc-400 hover:text-rose-500">Remove</button>
          </div>
        ))}
      </div>
    </section>
  )
}
