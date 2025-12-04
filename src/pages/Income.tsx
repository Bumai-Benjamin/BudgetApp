import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useStore } from '../store/useStore'
import Modal from '../components/Modal'
import { uid } from '../utils/uid'
import { formatCurrency } from '../utils/format'

export default function Income() {
  const categories = useStore((s) => s.categories)
  const addTransaction = useStore((s) => s.addTransaction)
  const addToast = useStore((s) => s.addToast)
  const currency = useStore((s) => s.currency)
  const navigate = useNavigate()

  const [source, setSource] = useState('Salary')
  const [amount, setAmount] = useState<number | ''>('')
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10))
  const [allocs, setAllocs] = useState<{ id: string; category: string; amount: number }[]>([
    { id: uid('a-'), category: categories[0]?.name ?? '', amount: 0 }
  ])
  const [openPreview, setOpenPreview] = useState(false)

  function updateAlloc(id: string, patch: Partial<{ id: string; category: string; amount: number }>) {
    setAllocs((s) => s.map((r) => (r.id === id ? { ...r, ...patch } : r)))
  }

  function addAllocRow() {
    setAllocs((s) => [...s, { id: uid('a-'), category: categories[0]?.name ?? '', amount: 0 }])
  }

  function removeAlloc(id: string) {
    setAllocs((s) => s.filter((r) => r.id !== id))
  }

  function allocatedTotal() {
    return allocs.reduce((acc, a) => acc + (Number(a.amount) || 0), 0)
  }

  function handleSave() {
    const total = Number(amount) || 0
    const sum = allocatedTotal()
    if (!source.trim()) return alert('Provide source name')
    if (!total || total <= 0) return alert('Provide a valid amount')
    if (sum > total) return alert('Allocated amount exceeds income')

    // Parent income transaction
    const parent = {
      id: uid('inc-'),
      description: source,
      amount: total,
      date,
      category: 'Income',
      type: 'income'
    }
    addTransaction(parent as any)

    // Create child expense transactions for allocations
    allocs.forEach((a) => {
      if (!a.amount || a.amount === 0) return
      const child = {
        id: uid('c-'),
        parentId: parent.id,
        description: `${source} → ${a.category}`,
        amount: -Math.abs(a.amount),
        date,
        category: a.category,
        type: 'expense'
      }
      addTransaction(child as any)
    })

    addToast({ title: 'Income added', message: `${formatCurrency(total, currency)}` })
    navigate('/transactions')
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  const itemVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      {/* Header */}
      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
        <h1 className="text-4xl font-bold text-neutral-900 mb-2">Allocate Income</h1>
        <p className="text-neutral-600">Split your income across different expense categories and savings goals</p>
      </motion.div>

      <motion.div 
        className="card-modern"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="space-y-6">
          {/* Income Source */}
          <motion.div variants={itemVariants}>
            <label className="block text-sm text-neutral-700 font-semibold uppercase tracking-wide mb-2">Income Source</label>
            <input 
              value={source} 
              onChange={(e) => setSource(e.target.value)} 
              className="w-full px-4 py-3 rounded-lg border-2 border-neutral-200 focus:border-indigo-500 focus:outline-none transition-colors"
              placeholder="e.g., Salary, Freelance, Bonus"
            />
          </motion.div>

          {/* Amount & Date Grid */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm text-neutral-700 font-semibold uppercase tracking-wide mb-2">Amount</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-600 font-semibold">$</span>
                <input 
                  value={amount as any} 
                  onChange={(e) => setAmount(e.target.value === '' ? '' : Number(e.target.value))} 
                  className="w-full pl-8 pr-4 py-3 rounded-lg border-2 border-neutral-200 focus:border-indigo-500 focus:outline-none transition-colors"
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  type="number"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-neutral-700 font-semibold uppercase tracking-wide mb-2">Date</label>
              <input 
                type="date" 
                value={date} 
                onChange={(e) => setDate(e.target.value)} 
                className="w-full px-4 py-3 rounded-lg border-2 border-neutral-200 focus:border-indigo-500 focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm text-neutral-700 font-semibold uppercase tracking-wide mb-2">Total Income</label>
              <div className="w-full px-4 py-3 rounded-lg bg-indigo-50 border-2 border-indigo-200 flex items-center font-semibold text-indigo-700">
                {formatCurrency(Number(amount) || 0, currency)}
              </div>
            </div>
          </motion.div>

          {/* Allocations */}
          <motion.div variants={itemVariants} className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-neutral-900">Allocations</h3>
                <p className="text-sm text-neutral-600 mt-1">Divide your income across categories</p>
              </div>
              <motion.button 
                onClick={addAllocRow}
                className="px-4 py-2 rounded-lg bg-indigo-100 text-indigo-600 font-medium hover:bg-indigo-200 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                + Add Category
              </motion.button>
            </div>

            <div className="space-y-3">
              {allocs.map((a, idx) => (
                <motion.div 
                  key={a.id} 
                  className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <div className="md:col-span-6">
                    <label className="text-xs text-neutral-600 font-semibold uppercase tracking-wide block mb-2">Category</label>
                    <select 
                      className="w-full px-4 py-3 rounded-lg border-2 border-neutral-200 focus:border-indigo-500 focus:outline-none transition-colors"
                      value={a.category} 
                      onChange={(e) => updateAlloc(a.id, { category: e.target.value })}
                    >
                      {categories.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
                    </select>
                  </div>

                  <div className="md:col-span-4">
                    <label className="text-xs text-neutral-600 font-semibold uppercase tracking-wide block mb-2">Amount</label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-600 font-semibold">$</span>
                      <input 
                        className="w-full pl-8 pr-4 py-3 rounded-lg border-2 border-neutral-200 focus:border-indigo-500 focus:outline-none transition-colors"
                        value={a.amount as any} 
                        onChange={(e) => updateAlloc(a.id, { amount: Number(e.target.value) || 0 })}
                        placeholder="0.00"
                        step="0.01"
                        min="0"
                        type="number"
                      />
                    </div>
                  </div>

                  <motion.button 
                    className="md:col-span-2 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 font-medium transition-colors"
                    onClick={() => removeAlloc(a.id)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Remove
                  </motion.button>
                </motion.div>
              ))}
            </div>

            {/* Progress Bar */}
            <motion.div variants={itemVariants} className="mt-6 pt-6 border-t border-neutral-200">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-neutral-900">Allocation Progress</span>
                <span className="text-sm font-bold text-neutral-700">
                  {formatCurrency(allocatedTotal(), currency)} / {formatCurrency(Number(amount) || 0, currency)}
                </span>
              </div>
              <div className="w-full h-3 bg-neutral-200 rounded-full overflow-hidden">
                <motion.div
                  className={`h-3 rounded-full ${
                    allocatedTotal() > Number(amount) 
                      ? 'bg-red-500' 
                      : allocatedTotal() === Number(amount)
                      ? 'bg-green-500'
                      : 'bg-indigo-500'
                  }`}
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(100, (allocatedTotal() / (Number(amount) || 1)) * 100)}%` }}
                  transition={{ duration: 0.6 }}
                />
              </div>
              {allocatedTotal() > Number(amount) && (
                <p className="text-sm text-red-600 font-medium mt-2">⚠️ You've allocated more than your income</p>
              )}
              {allocatedTotal() < Number(amount) && Number(amount) > 0 && (
                <p className="text-sm text-neutral-600 font-medium mt-2">Remaining: {formatCurrency(Number(amount) - allocatedTotal(), currency)}</p>
              )}
            </motion.div>
          </motion.div>

          {/* Actions */}
          <motion.div variants={itemVariants} className="flex justify-end gap-3 pt-4 border-t border-neutral-200">
            <motion.button 
              onClick={() => navigate('/transactions')}
              className="btn-secondary"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Cancel
            </motion.button>
            <motion.button 
              onClick={() => setOpenPreview(true)}
              className="btn-secondary"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Preview
            </motion.button>
            <motion.button 
              onClick={handleSave}
              className="btn-primary"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Save Income
            </motion.button>
          </motion.div>
        </div>
      </motion.div>

      {/* Preview Modal */}
      <Modal open={openPreview} onClose={() => setOpenPreview(false)} title="Income Allocation Preview">
        <div className="space-y-4">
          <div className="p-4 bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-xl border border-indigo-200">
            <p className="text-sm text-indigo-600 uppercase tracking-wide font-semibold">Total Income</p>
            <p className="text-3xl font-bold text-indigo-900 mt-1">{formatCurrency(Number(amount) || 0, currency)}</p>
          </div>

          <div className="space-y-2">
            <p className="font-semibold text-neutral-900">Category Breakdown</p>
            {allocs.map((a) => (
              a.amount > 0 && (
                <motion.div 
                  key={a.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-neutral-50 border border-neutral-200"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <span className="font-medium text-neutral-900">{a.category}</span>
                  <span className="font-bold text-indigo-600">{formatCurrency(a.amount, currency)}</span>
                </motion.div>
              )
            ))}
          </div>
        </div>
      </Modal>
    </motion.div>
  )
}
