import React from 'react'
import { motion } from 'framer-motion'

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'ghost' }

export default function Button({ variant = 'primary', children, ...rest }: Props) {
  const base = 'px-4 py-2 rounded-md font-medium text-sm'
  const cls =
    variant === 'primary'
      ? base + ' bg-primary text-white hover:opacity-95'
      : base + ' bg-transparent border'
  return (
    <motion.button
      className={cls}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      {...(rest as any)}
    >
      {children}
    </motion.button>
  )
}
