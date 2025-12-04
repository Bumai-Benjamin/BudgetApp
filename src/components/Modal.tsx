import React from 'react'
import { motion } from 'framer-motion'

export default function Modal({ children, open, onClose, title }: { children: React.ReactNode; open: boolean; onClose: () => void; title?: string }) {
  if (!open) return null
  return (
    <motion.div 
      className="fixed inset-0 z-50 flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm" 
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      />
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        transition={{ duration: 0.2, type: 'spring', stiffness: 300, damping: 30 }}
        className="bg-white rounded-3xl shadow-2xl z-10 w-full max-w-2xl p-8 max-h-[90vh] overflow-y-auto"
      >
        {title && (
          <h2 className="text-2xl font-bold text-neutral-900 mb-6">{title}</h2>
        )}
        {children}
      </motion.div>
    </motion.div>
  )
}
