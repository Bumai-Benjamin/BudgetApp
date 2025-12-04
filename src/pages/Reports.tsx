import React from 'react'
import { useStore } from '../store/useStore'
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar } from 'recharts'
import { aggregateMonthly } from '../utils/analytics'
import { motion } from 'framer-motion'

const COLORS = ['#0ea5a4', '#7c3aed', '#f59e0b', '#ef4444', '#06b6d4', '#5b21b6', '#64748b']

export default function Reports() {
  const transactions = useStore((s) => s.transactions)

  const monthly = aggregateMonthly(transactions, 12)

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
        <h1 className="text-4xl font-bold text-neutral-900 mb-2">Reports & Analytics</h1>
        <p className="text-neutral-600">Track your financial trends and performance over time</p>
      </motion.div>

      {/* Charts Grid */}
      <motion.div 
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Income vs Expense Chart */}
        <motion.div 
          variants={itemVariants}
          className="card-modern"
        >
          <div className="mb-6">
            <h2 className="text-xl font-bold text-neutral-900">Income vs Expense Trend</h2>
            <p className="text-sm text-neutral-600 mt-1">Last 12 months comparison</p>
          </div>
          <div style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthly.map((m) => ({ name: m.label, income: m.income, expense: m.expense }))}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" stroke="#6b7280" style={{ fontSize: '12px' }} />
                <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#ffffff', border: '2px solid #e5e7eb', borderRadius: '8px' }}
                  formatter={(value: any) => `$${Number(value).toFixed(2)}`}
                />
                <Line 
                  type="monotone" 
                  dataKey="income" 
                  stroke="#10b981" 
                  strokeWidth={3}
                  dot={{ fill: '#10b981', r: 5 }}
                  activeDot={{ r: 7 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="expense" 
                  stroke="#ef4444" 
                  strokeWidth={3}
                  dot={{ fill: '#ef4444', r: 5 }}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Monthly Net Bar Chart */}
        <motion.div 
          variants={itemVariants}
          className="card-modern"
        >
          <div className="mb-6">
            <h2 className="text-xl font-bold text-neutral-900">Monthly Net Balance</h2>
            <p className="text-sm text-neutral-600 mt-1">Income minus expenses</p>
          </div>
          <div style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthly.map((m) => ({ name: m.label, net: m.net }))}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" stroke="#6b7280" style={{ fontSize: '12px' }} />
                <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#ffffff', border: '2px solid #e5e7eb', borderRadius: '8px' }}
                  formatter={(value: any) => `$${Number(value).toFixed(2)}`}
                />
                <Bar 
                  dataKey="net" 
                  fill="#6366f1" 
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </motion.div>

      {/* Monthly Table */}
      <motion.div 
        variants={itemVariants}
        className="card-modern"
        initial="hidden"
        animate="visible"
      >
        <div className="mb-6">
          <h2 className="text-xl font-bold text-neutral-900">Monthly Breakdown</h2>
          <p className="text-sm text-neutral-600 mt-1">Detailed financial overview for each month</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-200">
                <th className="px-6 py-4 text-left text-sm font-bold text-neutral-900 uppercase tracking-wide">Month</th>
                <th className="px-6 py-4 text-right text-sm font-bold text-neutral-900 uppercase tracking-wide">Income</th>
                <th className="px-6 py-4 text-right text-sm font-bold text-neutral-900 uppercase tracking-wide">Expense</th>
                <th className="px-6 py-4 text-right text-sm font-bold text-neutral-900 uppercase tracking-wide">Net</th>
              </tr>
            </thead>
            <tbody>
              {monthly.map((m, idx) => (
                <motion.tr 
                  key={m.month} 
                  className="border-b border-neutral-100 hover:bg-neutral-50 transition-colors"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <td className="px-6 py-4 font-medium text-neutral-900">{m.label}</td>
                  <td className="px-6 py-4 text-right text-green-600 font-semibold">${m.income.toFixed(2)}</td>
                  <td className="px-6 py-4 text-right text-red-600 font-semibold">${m.expense.toFixed(2)}</td>
                  <td className={`px-6 py-4 text-right font-bold ${m.net >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ${m.net.toFixed(2)}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  )
}
