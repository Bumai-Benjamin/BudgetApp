import React, { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { useStore } from '../store/useStore'
import TransactionList from '../components/TransactionList'
import Modal from '../components/Modal'
import ConfirmDialog from '../components/ConfirmDialog'
import TransactionForm from '../components/TransactionForm'

export default function Transactions() {
  const transactions = useStore((s) => s.transactions)
  const categories = useStore((s) => s.categories)
  const addTransaction = useStore((s) => s.addTransaction)
  const updateTransaction = useStore((s) => s.updateTransaction)
  const deleteTransaction = useStore((s) => s.deleteTransaction)
  const addToast = useStore((s: any) => s.addToast)

  const [query, setQuery] = useState('')
  const [filterCategory, setFilterCategory] = useState<string>('')
  const [filterType, setFilterType] = useState<string>('')
  const [sort, setSort] = useState<string>('newest')

  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<any | null>(null)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [toDelete, setToDelete] = useState<any | null>(null)

  const filtered = useMemo(() => {
    let list = transactions.slice()
    if (query) list = list.filter((t) => t.description.toLowerCase().includes(query.toLowerCase()) || (t.notes || '').toLowerCase().includes(query.toLowerCase()))
    if (filterCategory) list = list.filter((t) => t.category === filterCategory)
    if (filterType) list = list.filter((t) => t.type === filterType)
    if (sort === 'newest') list.sort((a, b) => +new Date(b.date) - +new Date(a.date))
    if (sort === 'oldest') list.sort((a, b) => +new Date(a.date) - +new Date(b.date))
    if (sort === 'highest') list.sort((a, b) => Math.abs(b.amount) - Math.abs(a.amount))
    if (sort === 'lowest') list.sort((a, b) => Math.abs(a.amount) - Math.abs(b.amount))
    return list
  }, [transactions, query, filterCategory, filterType, sort])

  function openAdd() {
    setEditing(null)
    setModalOpen(true)
  }

  function openEdit(tx: any) {
    setEditing(tx)
    setModalOpen(true)
  }

  function requestDelete(tx: any) {
    setToDelete(tx)
    setConfirmOpen(true)
  }

  function handleSave(tx: any) {
    if (editing) updateTransaction(editing.id, tx)
    else addTransaction(tx)
    addToast({ title: editing ? 'Transaction updated' : 'Transaction added', message: tx.description })
    setModalOpen(false)
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }} className="space-y-6">
      {/* Header */}
      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-neutral-900 mb-2">Transactions</h1>
          <p className="text-neutral-600">Manage and track all your financial transactions</p>
        </div>
        <motion.button 
          onClick={openAdd}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="btn-primary"
        >
          + Add Transaction
        </motion.button>
      </motion.div>

      {/* Filters Card */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="card-modern"
      >
        <div className="flex items-center gap-4 mb-4">
          <span className="font-semibold text-gray-900">🔍 Filters</span>
          {(query || filterCategory || filterType) && (
            <button 
              onClick={() => {
                setQuery('')
                setFilterCategory('')
                setFilterType('')
              }}
              className="text-xs text-gray-700 hover:text-gray-900 font-medium"
            >
              Clear All
            </button>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="text-xs text-gray-600 uppercase tracking-wide font-semibold block mb-2">Search</label>
            <input 
              placeholder="Description, notes..." 
              value={query} 
              onChange={(e) => setQuery(e.target.value)} 
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-gray-600 focus:outline-none transition-colors"
            />
          </div>
          <div>
            <label className="text-xs text-gray-600 uppercase tracking-wide font-semibold block mb-2">Category</label>
            <select 
              value={filterCategory} 
              onChange={(e) => setFilterCategory(e.target.value)} 
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-gray-600 focus:outline-none transition-colors"
            >
              <option value="">All Categories</option>
              {categories.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs text-gray-600 uppercase tracking-wide font-semibold block mb-2">Type</label>
            <select 
              value={filterType} 
              onChange={(e) => setFilterType(e.target.value)} 
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-gray-600 focus:outline-none transition-colors"
            >
              <option value="">All Types</option>
              <option value="income">💰 Income</option>
              <option value="expense">📉 Expense</option>
            </select>
          </div>
          <div>
            <label className="text-xs text-gray-600 uppercase tracking-wide font-semibold block mb-2">Sort</label>
            <select 
              value={sort} 
              onChange={(e) => setSort(e.target.value)} 
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-gray-600 focus:outline-none transition-colors"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="highest">Highest Amount</option>
              <option value="lowest">Lowest Amount</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* Transactions List */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="card-modern"
      >
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-4xl mb-4">📭</p>
            <p className="text-neutral-600 font-medium">No transactions found</p>
            <p className="text-neutral-500 text-sm mt-2">Try adjusting your filters or add a new transaction</p>
          </div>
        ) : (
          <TransactionList items={filtered} onEdit={openEdit} onDelete={requestDelete} />
        )}
      </motion.div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Transaction' : 'Add Transaction'}>
        <TransactionForm
          initial={editing || undefined}
          categories={categories}
          onCancel={() => setModalOpen(false)}
          onSave={(t) => {
            if (editing) updateTransaction(editing.id, t)
            else addTransaction(t)
            setModalOpen(false)
          }}
        />
      </Modal>
      <ConfirmDialog open={confirmOpen} onClose={() => setConfirmOpen(false)} title="Delete transaction" description={`Delete "${toDelete?.description}"?`} onConfirm={() => {
        if (toDelete) deleteTransaction(toDelete.id)
        setToDelete(null)
        setConfirmOpen(false)
      }} />
    </motion.div>
  )
}
