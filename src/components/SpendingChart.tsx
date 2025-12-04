import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { motion } from 'framer-motion'

const data = [
  { day: 'Mon', spent: 45 },
  { day: 'Tue', spent: 52 },
  { day: 'Wed', spent: 48 },
  { day: 'Thu', spent: 61 },
  { day: 'Fri', spent: 55 },
  { day: 'Sat', spent: 67 },
  { day: 'Sun', spent: 38 }
]

export default function SpendingChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="card-modern"
    >
      <div className="mb-8">
        <h2 className="text-xl font-bold text-neutral-900">Weekly Spending</h2>
        <p className="text-sm text-neutral-600 mt-2">Last 7 days overview</p>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="day" stroke="#6b7280" style={{ fontSize: '12px' }} />
          <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#ffffff', border: '2px solid #e5e7eb', borderRadius: '8px' }}
            formatter={(value: any) => `$${Number(value).toFixed(2)}`}
          />
          <Line
            type="monotone"
            dataKey="spent"
            stroke="#6366f1"
            dot={{ fill: '#6366f1', r: 5 }}
            activeDot={{ r: 7 }}
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  )
}
