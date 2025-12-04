// Local-only API shim that stores and reads data from localStorage.
// This replaces the backend API for an offline-only project.

function readJSON(key: string) {
  try { return JSON.parse(localStorage.getItem(key) || 'null') } catch { return localStorage.getItem(key) }
}

function writeJSON(key: string, value: any) {
  localStorage.setItem(key, JSON.stringify(value))
}

export const api = {
  // auth (local-only stub)
  register: async (payload: any) => ({ ok: true, user: { email: payload.email, name: payload.name } }),
  login: async (_payload: any) => ({ ok: true, token: 'local-dev-token' }),

  // transactions (localStorage-backed)
  listTransactions: async (params?: any) => {
    // params ignored for local mode, kept for compatibility with previous API
    return { data: readJSON('transactions') || [] }
  },
  createTransaction: async (payload: any) => {
    const list = readJSON('transactions') || []
    const item = { id: Date.now(), ...payload }
    list.push(item)
    writeJSON('transactions', list)
    return item
  },
  updateTransaction: async (id: number|string, payload: any) => {
    const list = readJSON('transactions') || []
    const idx = list.findIndex((t: any) => String(t.id) === String(id))
    if (idx === -1) throw new Error('not found')
    list[idx] = { ...list[idx], ...payload }
    writeJSON('transactions', list)
    return list[idx]
  },
  deleteTransaction: async (id: number|string) => {
    let list = readJSON('transactions') || []
    list = list.filter((t: any) => String(t.id) !== String(id))
    writeJSON('transactions', list)
    return { ok: true }
  },

  // budgets
  listBudgets: async () => ({ data: readJSON('budgets') || [] }),
  createBudget: async (payload: any) => {
    const list = readJSON('budgets') || []
    const item = { id: Date.now(), ...payload }
    list.push(item)
    writeJSON('budgets', list)
    return item
  },

  // categories
  listCategories: async () => ({ data: readJSON('categories') || [] }),
  createCategory: async (payload: any) => {
    const list = readJSON('categories') || []
    const item = { id: Date.now(), ...payload }
    list.push(item)
    writeJSON('categories', list)
    return item
  }
}

export default api
