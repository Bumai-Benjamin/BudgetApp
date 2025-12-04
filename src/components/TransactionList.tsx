import React from 'react'
import { motion } from 'framer-motion'
import { Transaction } from '../types'

export default function TransactionList({ items, onEdit, onDelete }: { items: Transaction[]; onEdit?: (t: Transaction) => void; onDelete?: (t: Transaction) => void }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.04 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 }
  }

  const getCategoryEmoji = (category: string) => {
    const emojiMap: { [key: string]: string } = {
      'groceries': '🛒',
      'entertainment': '🎬',
      'utilities': '⚡',
      'transport': '🚗',
      'food': '🍔',
      'health': '🏥',
      'shopping': '🛍️',
      'salary': '💵',
      'freelance': '💼',
      'other': '📌'
    }
    return emojiMap[category.toLowerCase()] || '💰'
  }

  return items.length === 0 ? (
    <div className="text-center py-12">
      <p className="text-4xl mb-3">📋</p>
      <p className="text-gray-600 font-medium">No transactions match your filters</p>
    </div>
  ) : (
    <motion.div
      className="space-y-3"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {items.map((t) => (
        <motion.div
          key={t.id}
          variants={itemVariants}
          whileHover={{ backgroundColor: 'rgba(45, 52, 54, 0.05)', x: 4 }}
          className="flex items-center justify-between p-4 rounded-xl border border-gray-300 transition-all duration-300"
        >
          <div className="flex items-center gap-4 flex-1">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center text-xl">
              {getCategoryEmoji(t.category)}
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900">{t.description}</h3>
              <p className="text-xs text-gray-600 mt-1">{t.date} • {t.category}</p>
              {t.notes && <p className="text-xs text-gray-500 mt-1">"{t.notes}"</p>}
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <motion.div
              className={`font-bold text-lg ${t.type === 'income' ? 'text-gray-700' : 'text-gray-700'}`}
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
            >
              <span className={t.type === 'income' ? 'text-gray-700 mr-1' : 'text-gray-700 mr-1'}>
                {t.type === 'income' ? '+' : '-'}
              </span>
              ${Math.abs(t.amount).toFixed(2)}
            </motion.div>

            {(onEdit || onDelete) && (
              <div className="flex gap-2">
                {onEdit && (
                  <motion.button 
                    onClick={() => onEdit(t)} 
                    className="px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Edit
                  </motion.button>
                )}
                {onDelete && (
                  <motion.button 
                    onClick={() => onDelete(t)} 
                    className="px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Delete
                  </motion.button>
                )}
              </div>
            )}
          </div>
        </motion.div>
      ))}
    </motion.div>
  )
}
