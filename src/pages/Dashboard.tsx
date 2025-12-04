import React from 'react'
import { motion } from 'framer-motion'
import { useStore } from '../store/useStore'
import TransactionList from '../components/TransactionList'
import BudgetCard from '../components/BudgetCard'
import SpendingChart from '../components/SpendingChart'
import Modal from '../components/Modal'
import BudgetForm from '../components/BudgetForm'
import { Budget } from '../types'

export default function Dashboard() {
  const transactions = useStore((s) => s.transactions)
  const budgets = useStore((s) => s.budgets)
  const categories = useStore((s) => s.categories)

  const now = new Date()
  const year = now.getFullYear()
  const month = now.getMonth() + 1

  const totalBalance = useStore((s) => s.getTotalBalance)()
  const monthlyIncome = useStore((s) => s.getMonthlyIncome)(year, month)
  const monthlyExpenses = useStore((s) => s.getMonthlyExpenses)(year, month)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.06 }
    }
  }

  const itemVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }

  const [budgetEditOpen, setBudgetEditOpen] = React.useState(false)
  const [editingBudget, setEditingBudget] = React.useState<any | null>(null)
  const updateBudget = useStore((s) => s.updateBudget)

  function openEditBudget(b: Budget) {
    setEditingBudget(b)
    setBudgetEditOpen(true)
  }

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-8">
      {/* Hero Section */}
      <motion.div variants={itemVariants} className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-gray-800 via-gray-900 to-black p-12">
        <div className="absolute top-0 right-0 -mr-40 -mt-40 w-80 h-80 bg-gray-700/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-80 h-80 bg-gray-600/20 rounded-full blur-3xl" />
        
        <div className="relative z-10">
          <motion.h1 
            variants={itemVariants}
            className="text-5xl font-bold text-white mb-2"
          >
            Welcome Back
          </motion.h1>
          <motion.p 
            variants={itemVariants}
            className="text-gray-300 text-lg"
          >
            Here's your financial overview for this month
          </motion.p>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <motion.div 
          variants={itemVariants} 
          className="card-modern"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-neutral-600 text-sm font-medium mb-2">Total Balance</p>
              <h2 className="text-4xl font-bold text-neutral-900">${totalBalance.toFixed(2)}</h2>
            </div>
            <div className="w-16 h-16 bg-gradient-to-br from-gray-300 to-gray-400 rounded-2xl flex items-center justify-center text-2xl">💰</div>
          </div>
          <motion.div className="mt-4 h-1 bg-gray-200 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-gray-600 to-gray-700"
              initial={{ width: 0 }}
              animate={{ width: '65%' }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
            />
          </motion.div>
        </motion.div>

        <motion.div 
          variants={itemVariants} 
          className="card-modern"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-neutral-600 text-sm font-medium mb-2">Monthly Income</p>
              <h2 className="text-4xl font-bold text-gray-700">${monthlyIncome.toFixed(2)}</h2>
            </div>
            <div className="w-16 h-16 bg-gradient-to-br from-gray-200 to-gray-300 rounded-2xl flex items-center justify-center text-2xl">📈</div>
          </div>
          <motion.div className="mt-4 h-1 bg-gray-200 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-gray-500 to-gray-600"
              initial={{ width: 0 }}
              animate={{ width: '75%' }}
              transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }}
            />
          </motion.div>
        </motion.div>

        <motion.div 
          variants={itemVariants} 
          className="card-modern"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-neutral-600 text-sm font-medium mb-2">Monthly Expenses</p>
              <h2 className="text-4xl font-bold text-gray-700">${monthlyExpenses.toFixed(2)}</h2>
            </div>
            <div className="w-16 h-16 bg-gradient-to-br from-gray-300 to-gray-400 rounded-2xl flex items-center justify-center text-2xl">📉</div>
          </div>
          <motion.div className="mt-4 h-1 bg-gray-200 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-gray-600 to-gray-700"
              initial={{ width: 0 }}
              animate={{ width: '45%' }}
              transition={{ duration: 1.2, ease: 'easeOut', delay: 0.4 }}
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Spending Chart */}
          <motion.div variants={itemVariants}>
            <SpendingChart />
          </motion.div>

          {/* Recent Transactions */}
          <motion.div variants={itemVariants} className="card-modern">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-neutral-900">Recent Transactions</h2>
              <span className="text-sm text-indigo-600 font-medium cursor-pointer hover:text-indigo-700 transition-colors">View All</span>
            </div>
            <TransactionList items={transactions.slice(0, 6)} />
          </motion.div>
        </div>

        {/* Budgets Sidebar */}
        <motion.aside variants={itemVariants} className="space-y-6">
          <motion.div className="card-modern">
            <h3 className="text-xl font-bold text-neutral-900 mb-6">Active Budgets</h3>
            <div className="space-y-4">
              {budgets.length === 0 ? (
                <div className="text-center py-8 text-neutral-500">
                  <p className="text-sm">No budgets yet</p>
                  <p className="text-xs text-neutral-400 mt-1">Create your first budget to get started</p>
                </div>
              ) : (
                budgets.map((b) => (
                  <BudgetCard key={b.id} name={b.name} spent={b.spent} limit={b.limit} onEdit={() => openEditBudget(b)} />
                ))
              )}
            </div>
          </motion.div>

          {/* Quick Insight Card */}
          <motion.div 
            variants={itemVariants}
            className="card-modern bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200"
          >
            <p className="text-sm text-neutral-600 mb-2">💡 Quick Insight</p>
            <p className="text-sm font-medium text-neutral-900">
              You're spending {((monthlyExpenses / monthlyIncome) * 100).toFixed(0)}% of your income this month
            </p>
          </motion.div>
        </motion.aside>
      </div>

      <Modal open={budgetEditOpen} onClose={() => setBudgetEditOpen(false)} title={editingBudget ? 'Edit Budget' : 'Edit Budget'}>
        {editingBudget && (
          <>
            <BudgetForm
              budget={editingBudget}
              onCancel={() => setBudgetEditOpen(false)}
              onSave={(b: Budget) => {
                updateBudget(b.id, { limit: b.limit })
                setBudgetEditOpen(false)
              }}
            />
          </>
        )}
      </Modal>
    </motion.div>
  )
}
