import React from 'react'
import { motion } from 'framer-motion'
import Modal from './Modal'

type Props = {
  open: boolean
  title?: string
  // allow either `message` or `description` prop as callers vary
  message?: string
  description?: string
  onConfirm: () => void
  // allow either onCancel or onClose
  onCancel?: () => void
  onClose?: () => void
}

export default function ConfirmDialog({ open, title, message, description, onConfirm, onCancel, onClose }: Props) {
  const cancel = onCancel ?? onClose ?? (() => {})
  const text = message ?? description ?? ''
  
  return (
    <Modal open={open} onClose={cancel} title={title ?? 'Confirm Action'}>
      <div className="space-y-6">
        {text && (
          <p className="text-neutral-700 text-base">{text}</p>
        )}
        
        <div className="flex justify-end gap-3">
          <motion.button 
            onClick={cancel} 
            className="btn-secondary"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Cancel
          </motion.button>
          <motion.button 
            onClick={() => { 
              onConfirm()
            }} 
            className="px-6 py-3 rounded-full font-semibold transition-all duration-300 bg-red-600 text-white hover:bg-red-700 active:scale-95"
            whileHover={{ scale: 1.02, boxShadow: '0 8px 16px rgba(239, 68, 68, 0.4)' }}
            whileTap={{ scale: 0.98 }}
          >
            Delete
          </motion.button>
        </div>
      </div>
    </Modal>
  )
}
