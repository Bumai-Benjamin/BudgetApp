import React, { useState } from 'react'
import { Budget } from '../types'

export default function BudgetForm({ budget, onCancel, onSave }: { budget: Budget; onCancel: () => void; onSave: (b: Budget) => void }) {
  const [limit, setLimit] = useState(budget.limit.toString())

  function handleSave() {
    const val = Number(limit)
    if (isNaN(val) || val <= 0) return
    onSave({ ...budget, limit: val })
  }

  return (
    <div className="space-y-3">
      <div className="text-sm text-slate-600">Category: {budget.category}</div>
      <div>
        <label className="block text-xs text-slate-600">Limit</label>
        <input className="border p-2 rounded w-full" value={limit} onChange={(e) => setLimit(e.target.value)} />
      </div>
      <div className="flex justify-end gap-3">
        <button onClick={onCancel} className="px-4 py-2 border rounded">Cancel</button>
        <button onClick={handleSave} className="px-4 py-2 bg-primary text-white rounded">Save</button>
      </div>
    </div>
  )
}
