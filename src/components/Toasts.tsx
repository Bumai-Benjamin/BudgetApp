import React from 'react'
import { useStore } from '../store/useStore'

export default function Toasts() {
  const toasts = useStore((s: any) => s.toasts)
  const remove = useStore((s: any) => s.removeToast)

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
      {toasts.map((t: any) => (
        <div key={t.id} className="bg-white shadow-md rounded-md p-3 w-80 border flex items-start justify-between">
          <div>
            <div className="font-medium">{t.title}</div>
            {t.message && <div className="text-sm text-slate-600">{t.message}</div>}
          </div>
          <div className="ml-3">
            <button onClick={() => remove(t.id)} className="text-slate-500">✕</button>
          </div>
        </div>
      ))}
    </div>
  )
}
