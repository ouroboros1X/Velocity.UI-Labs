"use client"

import * as React from "react"

export interface NumberFormatterProps extends React.HTMLAttributes<HTMLSpanElement> {
  value: number
  locale?: string
  styleFormat?: "decimal" | "currency" | "percent"
  currency?: string
  notation?: "standard" | "compact"
  maximumFractionDigits?: number
}

/** Locale-aware numeric, currency, percentage and compact-notation formatter with tabular numeral alignment. */
export function NumberFormatter({
  value,
  locale = "en-US",
  styleFormat = "decimal",
  currency = "USD",
  notation = "standard",
  maximumFractionDigits = 2,
  className,
  ...props
}: NumberFormatterProps) {
  const formatted = React.useMemo(() => {
    try {
      return new Intl.NumberFormat(locale, {
        style: styleFormat,
        currency: styleFormat === "currency" ? currency : undefined,
        notation,
        maximumFractionDigits,
      }).format(value)
    } catch {
      return String(value)
    }
  }, [value, locale, styleFormat, currency, notation, maximumFractionDigits])

  return (
    <span className={["font-mono tabular-nums", className].filter(Boolean).join(" ")} {...props}>
      {formatted}
    </span>
  )
}
