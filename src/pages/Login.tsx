import React, { useState } from 'react'
import api from '../api/apiClient'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    try {
      const res: any = await api.login({ email, password })
      if (res?.token) {
        localStorage.setItem('authToken', res.token)
        localStorage.setItem('authUser', JSON.stringify(res.user || {}))
        window.location.href = '/'
      } else {
        alert('Login failed')
      }
    } catch (err: any) {
      alert(err?.message || 'Login failed')
    } finally { setLoading(false) }
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-md">
      <h2 className="text-xl font-semibold mb-4">Sign in</h2>
      <form onSubmit={submit} className="space-y-3">
        <input value={email} onChange={(e)=>setEmail(e.target.value)} className="w-full border p-2 rounded" placeholder="Email" />
        <input value={password} onChange={(e)=>setPassword(e.target.value)} className="w-full border p-2 rounded" placeholder="Password" type="password" />
        <div className="flex justify-end">
          <button className="px-4 py-2 bg-primary text-white rounded" disabled={loading}>{loading ? 'Signing...' : 'Sign in'}</button>
        </div>
      </form>
    </div>
  )
}
