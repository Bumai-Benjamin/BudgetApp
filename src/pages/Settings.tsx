import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useStore } from '../store/useStore'
import { formatCurrency } from '../utils/format'
import CurrencySelect from '../components/CurrencySelect'

export default function Settings() {
  const theme = useStore((s) => s.theme)
  const toggle = useStore((s) => s.toggleTheme)
  const currency = useStore((s) => s.currency)
  const setCurrency = useStore((s) => s.setCurrency)
  const [input, setInput] = useState(currency)

  function applyCurrency() {
    // validate via Intl
    try {
      new Intl.NumberFormat(undefined, { style: 'currency', currency: input })
      setCurrency(input)
    } catch (e) {
      alert('Invalid currency code')
    }
  }
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <h2 className="text-xl font-semibold mb-4">Settings</h2>
      <motion.div
        className="bg-white p-4 rounded-lg shadow-sm max-w-md space-y-4"
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        <div className="flex items-center justify-between">
          <span>Theme</span>
          <motion.button
            onClick={toggle}
            className="px-3 py-1 border rounded-md"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {theme}
          </motion.button>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium">Currency</div>
              <div className="text-xs text-slate-500">Display currency for amounts</div>
            </div>
            <div className="flex items-center gap-2">
                <div className="w-56">
                  <CurrencySelect value={input} onChange={(c) => setInput(c)} />
                </div>
                <div className="flex flex-col">
                  <button onClick={applyCurrency} className="px-3 py-1 rounded bg-blue-600 text-white">Apply</button>
                  <div className="text-xs text-slate-400 mt-2">Selected: {input}</div>
                </div>
              </div>
          </div>
          <div className="text-sm">Example: {formatCurrency(1234.5, currency)}</div>
        </div>
      </motion.div>
    </motion.div>
  )
}
