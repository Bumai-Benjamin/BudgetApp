import React from 'react'
import { motion } from 'framer-motion'
import { useStore } from '../store/useStore'

export default function Header({ onToggleSidebar }: { onToggleSidebar?: () => void }) {
  const theme = useStore((s) => s.theme)
  const toggle = useStore((s) => s.toggleTheme)
  return (
    <motion.header
      className="flex items-center justify-between"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center gap-3">
        <button className="md:hidden p-2 rounded bg-white" onClick={onToggleSidebar} aria-label="Toggle menu">☰</button>
        <h1 className="text-2xl font-bold">BudgetApp</h1>
      </div>
      <div className="flex items-center gap-4">
        <motion.button
          onClick={toggle}
          className="px-3 py-1 bg-white border rounded-md text-sm font-medium"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Theme: {theme}
        </motion.button>
      </div>
    </motion.header>
  )
}
