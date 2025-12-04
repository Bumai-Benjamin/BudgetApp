import React from 'react'
import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'

const nav = [
  { to: '/dashboard', label: 'Dashboard', icon: '📊' },
  { to: '/transactions', label: 'Transactions', icon: '💳' },
  { to: '/income', label: 'Income', icon: '💰' },
  { to: '/budgets', label: 'Budgets', icon: '🎯' },
  { to: '/reports', label: 'Reports', icon: '📈' },
  { to: '/categories', label: 'Categories', icon: '🏷️' },
  { to: '/settings', label: 'Settings', icon: '⚙️' }
]

export default function Sidebar({ open, onClose }: { open?: boolean; onClose?: () => void }) {
  const containerVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { staggerChildren: 0.08 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 }
  }

  return (
    <>
      <motion.aside
        className="w-80 bg-white min-h-screen p-8 hidden md:block border-r border-gray-300"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="mb-8" variants={itemVariants}>
          <div className="text-2xl font-bold text-gray-900">FinanceFlow</div>
          <div className="text-sm text-gray-600 mt-1">Smart Money Management</div>
        </motion.div>

        <nav className="flex flex-col gap-2 space-y-1">
          {nav.map((n) => (
            <motion.div key={n.to} variants={itemVariants}>
              <NavLink
                to={n.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? 'bg-gradient-to-r from-gray-700 to-gray-800 text-white shadow-lg shadow-gray-700/30'
                      : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                  }`
                }
              >
                <span className="text-lg">{n.icon}</span>
                {n.label}
              </NavLink>
            </motion.div>
          ))}
        </nav>

        <motion.div
          variants={itemVariants}
          className="mt-12 pt-8 border-t border-neutral-200"
        >
          <p className="text-xs text-neutral-400 uppercase tracking-wide font-semibold">Version 1.0</p>
        </motion.div>
      </motion.aside>

      {/* Mobile drawer */}
      {open && (
        <motion.div className="fixed inset-0 z-40 md:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            className="absolute left-0 top-0 bottom-0 w-80 bg-white p-8"
            initial={{ x: -320 }}
            animate={{ x: 0 }}
            exit={{ x: -320 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            <div className="mb-8">
              <div className="text-2xl font-bold gradient-text">FinanceFlow</div>
              <div className="text-sm text-neutral-500 mt-1">Smart Money Management</div>
            </div>
            <nav className="flex flex-col gap-2 space-y-1">
              {nav.map((n) => (
                <NavLink
                  key={n.to}
                  to={n.to}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                      isActive
                        ? 'bg-gradient-to-r from-indigo-500 to-indigo-600 text-white shadow-lg shadow-indigo-500/30'
                        : 'text-neutral-700 hover:bg-neutral-50 hover:text-indigo-600'
                    }`
                  }
                >
                  <span className="text-lg">{n.icon}</span>
                  {n.label}
                </NavLink>
              ))}
            </nav>
          </motion.div>
        </motion.div>
      )}
    </>
  )
}
