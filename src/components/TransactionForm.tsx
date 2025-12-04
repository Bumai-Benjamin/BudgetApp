import React, { useState, useEffect } from 'react'
import { Transaction, Category } from '../types'

type Props = {
  initial?: Partial<Transaction>
  onCancel: () => void
  onSave: (t: Transaction) => void
  categories: Category[]
}

function uid(prefix = '') {
  return prefix + Math.random().toString(36).slice(2, 9)
}

export default function TransactionForm({ initial = {}, onCancel, onSave, categories }: Props) {
  const [description, setDescription] = useState(initial.description || '')
  const [amount, setAmount] = useState<string>(initial.amount?.toString() ?? '')
  const [date, setDate] = useState(initial.date ?? new Date().toISOString().slice(0, 10))
  const [category, setCategory] = useState(initial.category ?? categories[0]?.name ?? '')
  const [type, setType] = useState<'income'|'expense'>(initial.type ?? (initial.amount && initial.amount > 0 ? 'income' : 'expense'))
  const [notes, setNotes] = useState(initial.notes ?? '')
  const [tags, setTags] = useState((initial.tags || []).join(', '))
  const [errors, setErrors] = useState<string | null>(null)

  useEffect(() => {
    // keep type consistent with amount sign
    if (amount) {
      const val = parseFloat(amount)
      if (!isNaN(val)) setType(val >= 0 ? 'income' : 'expense')
    }
  }, [amount])

  function validate() {
    if (!description.trim()) return 'Description is required'
    if (!amount || isNaN(Number(amount))) return 'Valid amount is required'
    if (!date) return 'Date is required'
    return null
  }

  function handleSubmit(e?: React.FormEvent) {
    e?.preventDefault()
    const v = validate()
    if (v) return setErrors(v)
    const amt = Number(amount)
    const tx: Transaction = {
      id: (initial as any).id || uid('t-'),
      description: description.trim(),
      amount: type === 'income' ? Math.abs(amt) : -Math.abs(amt),
      date,
      category,
      type,
      notes: notes.trim() || undefined,
      tags: tags ? tags.split(',').map((s) => s.trim()).filter(Boolean) : undefined
    }
    onSave(tx)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      {errors && <div className="text-sm text-red-600">{errors}</div>}
      <div className="grid grid-cols-2 gap-3">
        <input className="border p-2 rounded" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
        <input className="border p-2 rounded" placeholder="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} />
      </div>
      <div className="grid grid-cols-3 gap-3">
        <input type="date" className="border p-2 rounded" value={date} onChange={(e) => setDate(e.target.value)} />
        <select className="border p-2 rounded" value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
        </select>
        <select className="border p-2 rounded" value={type} onChange={(e) => setType(e.target.value as any)}>
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
      </div>
      <textarea className="w-full border p-2 rounded" placeholder="Notes (optional)" value={notes} onChange={(e) => setNotes(e.target.value)} />
      <input className="w-full border p-2 rounded" placeholder="Tags (comma separated)" value={tags} onChange={(e) => setTags(e.target.value)} />
      <div className="flex justify-end gap-3">
        <button type="button" onClick={onCancel} className="px-4 py-2 border rounded">Cancel</button>
        <button type="submit" className="px-4 py-2 bg-primary text-white rounded">Save</button>
      </div>
    </form>
  )
}
