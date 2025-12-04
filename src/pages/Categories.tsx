import React, { useState } from 'react'
import { useStore } from '../store/useStore'
import Modal from '../components/Modal'

export default function Categories() {
  const categories = useStore((s) => s.categories)
  const addCategory = useStore((s) => s.addCategory)

  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [color, setColor] = useState('#0ea5a4')

  function handleAdd() {
    if (!name.trim()) return
    addCategory({ id: 'c-' + Math.random().toString(36).slice(2, 6), name: name.trim(), color })
    setOpen(false)
    setName('')
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Categories</h2>
        <button onClick={() => setOpen(true)} className="px-3 py-1 bg-primary text-white rounded">Add</button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {categories.map((c) => (
          <div key={c.id} className="bg-white p-3 rounded shadow-sm flex items-center gap-3">
            <div style={{ width: 28, height: 28, backgroundColor: c.color }} className="rounded-full" />
            <div>{c.name}</div>
          </div>
        ))}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Add Category">
        <div className="space-y-3">
          <input className="w-full border p-2 rounded" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
          <div>
            <label className="text-sm">Color</label>
            <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="ml-2" />
          </div>
          <div className="flex justify-end gap-3">
            <button onClick={() => setOpen(false)} className="px-4 py-2 border rounded">Cancel</button>
            <button onClick={handleAdd} className="px-4 py-2 bg-primary text-white rounded">Add</button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
