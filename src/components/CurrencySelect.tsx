import React, { useMemo, useState } from 'react'

type Props = {
  value: string
  onChange: (code: string) => void
  className?: string
}

export default function CurrencySelect({ value, onChange, className }: Props) {
  const [query, setQuery] = useState('')

  const list = useMemo(() => {
    // Try to use the platform list of currencies (modern browsers / Node)
    const codes: string[] = (Intl as any).supportedValuesOf ? (Intl as any).supportedValuesOf('currency') : []
    const fallback = [
      'USD','EUR','GBP','JPY','AUD','CAD','CHF','CNY','HKD','NZD','SEK','KRW','SGD','NOK','MXN','INR','RUB','BRL','ZAR'
    ]
    const uniq = (codes && codes.length > 0 ? codes : fallback).filter(Boolean)

    // Attempt to get display names for nicer labels
    let display: ((c: string) => string) | null = null
    try {
      const dn = (Intl as any).DisplayNames ? new (Intl as any).DisplayNames(undefined, { type: 'currency' }) : null
      if (dn && typeof dn.of === 'function') display = (c: string) => dn.of(c) || c
    } catch (e) {
      display = null
    }

    return uniq.map((code) => ({ code, label: display ? display(code) : code }))
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return list
    return list.filter((c) => c.code.toLowerCase().includes(q) || (c.label && c.label.toLowerCase().includes(q)))
  }, [list, query])

  return (
    <div className={className}>
      <input
        placeholder="Search currency (code or name)"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full border px-3 py-2 rounded mb-2"
      />

      <div className="max-h-48 overflow-auto border rounded">
        {filtered.map((c) => (
          <button
            key={c.code}
            type="button"
            onClick={() => onChange(c.code)}
            className={`w-full text-left px-3 py-2 hover:bg-slate-100 ${c.code === value ? 'bg-slate-100 font-semibold' : ''}`}
          >
            <div className="flex items-center justify-between">
              <div>{c.label}</div>
              <div className="text-xs text-slate-500">{c.code}</div>
            </div>
          </button>
        ))}
        {filtered.length === 0 && <div className="p-3 text-sm text-slate-500">No currencies found</div>}
      </div>
    </div>
  )
}
