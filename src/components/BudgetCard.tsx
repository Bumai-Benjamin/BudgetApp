import React from 'react'
import { motion } from 'framer-motion'
import { useStore } from '../store/useStore'
import { formatCurrency } from '../utils/format'

export default function BudgetCard({ name, spent, limit, onEdit, onDelete }: { name: string; spent: number; limit: number; onEdit?: () => void; onDelete?: () => void }) {
  const pct = Math.min(100, Math.round((spent / limit) * 100))
  const statusColor = pct > 100 ? 'from-gray-700 to-gray-800' : pct > 80 ? 'from-gray-600 to-gray-700' : 'from-gray-500 to-gray-600'
  const statusBg = pct > 100 ? 'bg-gray-100 border-gray-300' : pct > 80 ? 'bg-gray-100 border-gray-300' : 'bg-gray-50 border-gray-200'
  const currency = useStore((s) => s.currency)
  const statusText = pct > 100 ? 'Over Budget' : pct > 80 ? 'Getting Close' : 'On Track'
  const statusLabel = pct > 100 ? '🚨' : pct > 80 ? '⚠️' : '✓'

  return (
    <motion.div
      className={`rounded-2xl p-5 border transition-all duration-300 ${statusBg}`}
      whileHover={{ y: -4, boxShadow: '0 12px 32px rgba(0, 0, 0, 0.15)' }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-semibold text-gray-900">{name}</h3>
          <p className={`text-xs font-medium mt-1 ${pct > 100 ? 'text-gray-700' : pct > 80 ? 'text-gray-600' : 'text-gray-700'}`}>
            {statusLabel} {statusText}
          </p>
        </div>
        {onEdit && (
          <motion.button
            onClick={onEdit}
            className="text-gray-500 hover:text-gray-700 transition-colors"
            whileHover={{ scale: 1.2 }}
          >
            ✎
          </motion.button>
        )}
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="w-full h-3 bg-gray-300 rounded-full overflow-hidden">
          <motion.div
            className={`h-3 bg-gradient-to-r ${statusColor}`}
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(100, pct)}%` }}
            transition={{ delay: 0.2, duration: 0.8, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Amount Display */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-gray-600 uppercase tracking-wide font-semibold">Spent</p>
          <p className="text-lg font-bold text-gray-900">{formatCurrency(spent, currency)}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-600 uppercase tracking-wide font-semibold">Limit</p>
          <p className="text-lg font-bold text-gray-700">{formatCurrency(limit, currency)}</p>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-4 pt-4 border-t border-gray-300 flex items-center justify-between">
        <span className="text-xs font-semibold text-gray-600">{pct}% used</span>
        {onDelete && (
          <motion.button
            onClick={onDelete}
            className="text-xs font-medium text-gray-700 hover:text-gray-900 transition-colors"
            whileHover={{ scale: 1.05 }}
          >
            Remove
          </motion.button>
        )}
      </div>
    </motion.div>
  )
}
