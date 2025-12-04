import { Transaction } from '../types'

function monthKey(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
}

export function lastNMonths(n: number, ref = new Date()) {
  const months: Date[] = []
  const d = new Date(ref.getFullYear(), ref.getMonth(), 1)
  for (let i = 0; i < n; i++) {
    months.unshift(new Date(d.getFullYear(), d.getMonth() - i, 1))
  }
  return months
}

export function aggregateMonthly(transactions: Transaction[], months = 6) {
  const ref = new Date()
  const ms = lastNMonths(months, ref)
  const map: Record<string, { label: string; month: string; income: number; expense: number; net: number }> = {}
  ms.forEach((m) => {
    const key = monthKey(m)
    map[key] = { label: m.toLocaleString(undefined, { month: 'short' }), month: key, income: 0, expense: 0, net: 0 }
  })

  transactions.forEach((t) => {
    const d = new Date(t.date)
    const key = monthKey(new Date(d.getFullYear(), d.getMonth(), 1))
    if (!map[key]) return
    if (t.type === 'income') {
      map[key].income += t.amount
      map[key].net += t.amount
    } else {
      map[key].expense += Math.abs(t.amount)
      map[key].net -= Math.abs(t.amount)
    }
  })

  return Object.values(map)
}

export function categoryDistribution(transactions: Transaction[]) {
  const map: Record<string, number> = {}
  transactions.forEach((t) => {
    // use expenses absolute amounts, include incomes optionally
    const val = t.type === 'expense' ? Math.abs(t.amount) : 0
    map[t.category] = (map[t.category] || 0) + val
  })
  return Object.keys(map).map((k) => ({ name: k, value: map[k] }))
}

export function monthlyTotals(transactions: Transaction[], months = 6) {
  return aggregateMonthly(transactions, months).map((m) => ({ month: m.label, income: m.income, expense: m.expense, net: m.net }))
}

export default {
  aggregateMonthly,
  categoryDistribution,
  monthlyTotals
}
