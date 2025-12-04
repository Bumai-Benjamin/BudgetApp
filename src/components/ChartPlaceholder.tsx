import React from 'react'

export default function ChartPlaceholder({ title }: { title?: string }) {
  return (
    <div className="bg-white rounded-md p-4 h-48 flex items-center justify-center text-slate-400">
      {title ?? 'Chart Placeholder'}
    </div>
  )
}
