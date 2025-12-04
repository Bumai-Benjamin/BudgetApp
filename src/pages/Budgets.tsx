import React, { useState } from 'react'
import { motion } from 'framer-motion'
import ConfirmDialog from '../components/ConfirmDialog'
import BudgetCard from '../components/BudgetCard'
import Modal from '../components/Modal'
import { useStore } from '../store/useStore'
import { uid } from '../utils/uid'

export default function Budgets() {
  const budgets = useStore((s) => s.budgets)
  const categories = useStore((s) => s.categories)
  const addBudget = useStore((s) => s.addBudget)
  const updateBudget = useStore((s) => s.updateBudget)
  const deleteBudget = useStore((s) => s.deleteBudget)

  const [open, setOpen] = useState(false)
  const [catId, setCatId] = useState<string | undefined>(categories[0]?.id)
  const [name, setName] = useState('')
  const [limit, setLimit] = useState<number | ''>('')
  const [editingId, setEditingId] = useState<string | null>(null)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  }

  function resetForm() {
    setCatId(categories[0]?.id)
    setName('')
    setLimit('')
  }

  function handleCreate(e: React.FormEvent) {
    e.preventDefault()
    if (!catId || limit === '') return
    const category = categories.find((c) => c.id === catId)
    if (editingId) {
      updateBudget(editingId, { name: name || (category ? category.name : 'Budget'), limit: Number(limit), category: category ? category.name : '' })
      setEditingId(null)
    } else {
      const newBudget = {
        id: uid(),
        name: name || (category ? category.name : 'New Budget'),
        limit: Number(limit),
        spent: 0,
        category: category ? category.name : '',
      }
      addBudget(newBudget)
    }
    resetForm()
    setOpen(false)
  }

  function handleEdit(b: any) {
    setEditingId(b.id)
    // find category id for this budget's category name
    const c = categories.find((x) => x.name === b.category)
    setCatId(c?.id ?? categories[0]?.id)
    setName(b.name)
    setLimit(b.limit)
    setOpen(true)
  }

  const [confirmOpen, setConfirmOpen] = React.useState(false)
  const [toDelete, setToDelete] = React.useState<any | null>(null)

  function handleDelete(b: any) {
    setToDelete(b)
    setConfirmOpen(true)
  }

  function confirmDelete() {
    if (toDelete) deleteBudget(toDelete.id)
    setConfirmOpen(false)
    setToDelete(null)
  }

  function cancelDelete() {
    setConfirmOpen(false)
    setToDelete(null)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Header */}
      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-neutral-900 mb-2">Budgets</h1>
          <p className="text-neutral-600">Set spending limits and monitor your financial goals</p>
        </div>
        <motion.button
          className="btn-primary"
          onClick={() => setOpen(true)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          + Create Budget
        </motion.button>
      </motion.div>

      {/* Budget Grid */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {budgets && budgets.length > 0 ? (
          budgets.map((b) => (
            <motion.div key={b.id} variants={itemVariants}>
              <BudgetCard name={b.name} spent={b.spent} limit={b.limit} onEdit={() => handleEdit(b)} onDelete={() => handleDelete(b)} />
            </motion.div>
          ))
        ) : (
          <motion.div variants={itemVariants} className="col-span-full">
            <div className="card-modern text-center py-16">
              <p className="text-5xl mb-4">🎯</p>
              <h3 className="text-2xl font-bold text-neutral-900 mb-2">No Budgets Yet</h3>
              <p className="text-neutral-600 mb-6">Create your first budget to start tracking spending limits</p>
              <motion.button
                onClick={() => setOpen(true)}
                className="btn-primary inline-block"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Create Your First Budget
              </motion.button>
            </div>
          </motion.div>
        )}
      </motion.div>

      <Modal open={open} onClose={() => setOpen(false)}>
        <form onSubmit={handleCreate} className="space-y-6 w-full max-w-md">
          <div>
            <h2 className="text-2xl font-bold text-neutral-900">Create Budget</h2>
            <p className="text-neutral-600 text-sm mt-1">Set a spending limit for a specific category</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm text-neutral-700 font-semibold uppercase tracking-wide block mb-2">Category</label>
              <select
                value={catId}
                onChange={(e) => setCatId(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border-2 border-neutral-200 focus:border-indigo-500 focus:outline-none transition-colors"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm text-neutral-700 font-semibold uppercase tracking-wide block mb-2">Budget Name (Optional)</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border-2 border-neutral-200 focus:border-indigo-500 focus:outline-none transition-colors"
                placeholder="e.g. Monthly Groceries"
              />
            </div>

            <div>
              <label className="text-sm text-neutral-700 font-semibold uppercase tracking-wide block mb-2">Spending Limit</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-600 font-semibold">$</span>
                <input
                  type="number"
                  value={limit}
                  onChange={(e) => setLimit(e.target.value === '' ? '' : Number(e.target.value))}
                  className="w-full pl-8 pr-4 py-3 rounded-lg border-2 border-neutral-200 focus:border-indigo-500 focus:outline-none transition-colors"
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <motion.button
              type="button"
              className="btn-secondary"
              onClick={() => {
                resetForm()
                setOpen(false)
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Cancel
            </motion.button>
            <motion.button 
              className="btn-primary" 
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {editingId ? 'Update Budget' : 'Create Budget'}
            </motion.button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog 
        open={confirmOpen} 
        title="Delete budget" 
        message={toDelete ? `Delete budget "${toDelete.name}"? This cannot be undone.` : ''} 
        onConfirm={confirmDelete} 
        onCancel={cancelDelete} 
      />
    </motion.div>
  )
}
