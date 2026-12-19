"use client"

import * as React from "react"

export interface CountryOption {
  code: string
  dial: string
  label: string
}

export interface PhoneInputProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  value?: string
  defaultValue?: string
  onChange?: (formatted: string, countryCode: string) => void
  countries?: CountryOption[]
}

const DEFAULT_COUNTRIES: CountryOption[] = [
  { code: "US", dial: "+1", label: "United States" },
  { code: "GB", dial: "+44", label: "United Kingdom" },
  { code: "IN", dial: "+91", label: "India" },
  { code: "DE", dial: "+49", label: "Germany" },
  { code: "JP", dial: "+81", label: "Japan" },
]

function formatDigits(raw: string): string {
  const d = raw.replace(/\D/g, "").slice(0, 10)
  if (d.length <= 3) return d
  if (d.length <= 6) return `(${d.slice(0, 3)}) ${d.slice(3)}`
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`
}

/** International phone input pairing a country dial-code selector with automatic digit grouping. */
export function PhoneInput({
  value,
  defaultValue = "(415) 555-0192",
  onChange,
  countries = DEFAULT_COUNTRIES,
  className,
  ...props
}: PhoneInputProps) {
  const [country, setCountry] = React.useState(countries[0]?.code ?? "US")
  const [internal, setInternal] = React.useState(defaultValue)
  const val = value ?? internal

  return (
    <div
      className={[
        "inline-flex w-full max-w-sm items-center overflow-hidden rounded-xl border border-neutral-200 bg-white focus-within:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-950 dark:focus-within:border-neutral-600",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <select
        aria-label="Country dial code"
        value={country}
        onChange={(e) => {
          setCountry(e.target.value)
          onChange?.(val, e.target.value)
        }}
        className="border-r border-neutral-200 bg-neutral-50 px-2.5 py-2.5 text-xs font-medium text-neutral-800 outline-none dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200"
      >
        {countries.map((c) => (
          <option key={c.code} value={c.code}>
            {c.code} {c.dial}
          </option>
        ))}
      </select>
      <input
        type="tel"
        aria-label="Phone number"
        value={val}
        onChange={(e) => {
          const next = formatDigits(e.target.value)
          if (!value) setInternal(next)
          onChange?.(next, country)
        }}
        placeholder="(555) 123-4567"
        className="w-full bg-transparent px-3 py-2 text-xs font-mono text-neutral-900 outline-none placeholder:text-neutral-400 dark:text-neutral-100"
      />
    </div>
  )
}
