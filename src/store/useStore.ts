import create from 'zustand'
import { Transaction, Budget, Category, Account } from '../types'
import api from '../api/apiClient'
import { _transactionsFixture, _budgetsFixture } from '../api/mockApi'

// localStorage helpers for budgets
function loadBudgetsFromStorage(): Budget[] {
  try {
    const raw = localStorage.getItem('budgets')
    if (!raw) return _budgetsFixture.slice()
    const parsed = JSON.parse(raw) as Budget[]
    // basic validation: ensure array
    if (!Array.isArray(parsed)) return _budgetsFixture.slice()
    return parsed
  } catch (e) {
    return _budgetsFixture.slice()
  }
}

function saveBudgetsToStorage(budgets: Budget[]) {
  try {
    localStorage.setItem('budgets', JSON.stringify(budgets))
  } catch (e) {
    // ignore storage errors (e.g., quota)
  }
}

// transactions persistence
function loadTransactionsFromStorage(): Transaction[] {
  try {
    const raw = localStorage.getItem('transactions')
    if (!raw) return _transactionsFixture.slice()
    const parsed = JSON.parse(raw) as Transaction[]
    if (!Array.isArray(parsed)) return _transactionsFixture.slice()
    return parsed
  } catch (e) {
    return _transactionsFixture.slice()
  }
}

function saveTransactionsToStorage(txs: Transaction[]) {
  try {
    localStorage.setItem('transactions', JSON.stringify(txs))
  } catch (e) {}
}

type Toast = { id: string; title: string; message?: string; duration?: number }

type State = {
  theme: 'light' | 'dark'
  toggleTheme: () => void
  // display currency ISO code, e.g. 'USD'
  currency: string
  setCurrency: (c: string) => void

  transactions: Transaction[]
  addTransaction: (t: Transaction) => void
  updateTransaction: (id: string, patch: Partial<Transaction>) => void
  deleteTransaction: (id: string) => void

  budgets: Budget[]
  updateBudget: (id: string, patch: Partial<Budget>) => void
  addBudget: (b: Budget) => void
  deleteBudget: (id: string) => void

  categories: Category[]
  addCategory: (c: Category) => void

  accounts: Account[]
  addAccount: (a: Account) => void

  // selectors
  getTotalBalance: () => number
  getMonthlyIncome: (year: number, month: number) => number
  getMonthlyExpenses: (year: number, month: number) => number
  // simple toasts
  toasts: Toast[]
  addToast: (t: Omit<Toast, 'id'>) => void
  removeToast: (id: string) => void
}

export const useStore = create<State>((set, get) => ({
  theme: 'light',
  toggleTheme: () => set((s) => ({ theme: s.theme === 'light' ? 'dark' : 'light' })),

  transactions: loadTransactionsFromStorage(),
  addTransaction: async (t) => set((s) => {
    const next = [t, ...s.transactions]
    saveTransactionsToStorage(next)
    // if expense, increment matching budget's spent
    if (t.type === 'expense') {
      const updated = s.budgets.map((b) => b.category === t.category ? { ...b, spent: b.spent + Math.abs(t.amount) } : b)
      saveBudgetsToStorage(updated)
      return { transactions: next, budgets: updated }
    }
    return { transactions: next }
  }),
  updateTransaction: async (id, patch) => set((s) => {
    const old = s.transactions.find((tx) => tx.id === id)
    if (!old) return s
    const updatedTx = { ...old, ...patch }
    const next = s.transactions.map((tx) => (tx.id === id ? updatedTx : tx))
    // adjust budgets if needed
    let budgetsNext = s.budgets
    try {
      const oldIsExpense = old.type === 'expense'
      const newIsExpense = updatedTx.type === 'expense'
      const oldAmount = oldIsExpense ? Math.abs(old.amount) : 0
      const newAmount = newIsExpense ? Math.abs(updatedTx.amount) : 0
      const oldCat = old.category
      const newCat = updatedTx.category

      // subtract old
      if (oldIsExpense) {
        budgetsNext = budgetsNext.map((b) => b.category === oldCat ? { ...b, spent: Math.max(0, b.spent - oldAmount) } : b)
      }
      // add new
      if (newIsExpense) {
        budgetsNext = budgetsNext.map((b) => b.category === newCat ? { ...b, spent: b.spent + newAmount } : b)
      }
      saveBudgetsToStorage(budgetsNext)
    } catch (e) {}

    saveTransactionsToStorage(next)
    return { transactions: next, budgets: budgetsNext }
  }),
  deleteTransaction: async (id) => set((s) => {
    const found = s.transactions.find((tx) => tx.id === id)
    const next = s.transactions.filter((tx) => tx.id !== id)
    // if expense, decrement budget spent
    let budgetsNext = s.budgets
    if (found && found.type === 'expense') {
      budgetsNext = budgetsNext.map((b) => b.category === found.category ? { ...b, spent: Math.max(0, b.spent - Math.abs(found.amount)) } : b)
      saveBudgetsToStorage(budgetsNext)
    }
    saveTransactionsToStorage(next)
    return { transactions: next, budgets: budgetsNext }
  }),

  budgets: loadBudgetsFromStorage(),
  updateBudget: (id, patch) => set((s) => {
    const next = s.budgets.map((b) => (b.id === id ? { ...b, ...patch } : b))
    saveBudgetsToStorage(next)
    return { budgets: next }
  }),
  addBudget: (b: Budget) => set((s) => {
    const next = [b, ...s.budgets]
    saveBudgetsToStorage(next)
    return { budgets: next }
  }),
  deleteBudget: (id: string) => set((s) => {
    const next = s.budgets.filter((b) => b.id !== id)
    saveBudgetsToStorage(next)
    return { budgets: next }
  }),

  categories: [
    { id: 'c-food', name: 'Food', color: '#0ea5a4' },
    { id: 'c-transport', name: 'Transport', color: '#7c3aed' },
    { id: 'c-housing', name: 'Housing', color: '#f59e0b' },
    { id: 'c-utilities', name: 'Utilities', color: '#ef4444' },
    { id: 'c-entertainment', name: 'Entertainment', color: '#06b6d4' },
    { id: 'c-savings', name: 'Savings', color: '#5b21b6' },
    { id: 'c-misc', name: 'Misc', color: '#64748b' }
  ],
  addCategory: (c) => set((s) => ({ categories: [...s.categories, c] })),

  accounts: [{ id: 'a-cash', name: 'Cash', balance: 200 }, { id: 'a-bank', name: 'Bank', balance: 1200 }],
  addAccount: (a) => set((s) => ({ accounts: [...s.accounts, a] })),

  getTotalBalance: () => {
    const txs = get().transactions
    return txs.reduce((acc, t) => acc + t.amount, 0)
  },
  getMonthlyIncome: (year, month) => {
    const txs = get().transactions
    const m = txs.filter((t) => {
      const d = new Date(t.date)
      return d.getFullYear() === year && d.getMonth() + 1 === month && t.type === 'income'
    })
    return m.reduce((acc, t) => acc + t.amount, 0)
  },
  getMonthlyExpenses: (year, month) => {
    const txs = get().transactions
    const m = txs.filter((t) => {
      const d = new Date(t.date)
      return d.getFullYear() === year && d.getMonth() + 1 === month && t.type === 'expense'
    })
    return m.reduce((acc, t) => acc + Math.abs(t.amount), 0)
  }
  ,
  // display currency
  currency: localStorage.getItem('currency') || 'USD',
  setCurrency: (c: string) => {
    try {
      localStorage.setItem('currency', c)
    } catch (e) {}
    set(() => ({ currency: c }))
  },

  // simple toasts
  toasts: [],
  addToast: (t) => {
    const id = Math.random().toString(36).slice(2, 9)
    const toast: Toast = { id, title: t.title, message: t.message, duration: t.duration }
    set((s) => ({ toasts: [...s.toasts, toast] }))
    // auto-remove after duration
    if (!t.duration || t.duration > 0) {
      const ms = t.duration ?? 3000
      setTimeout(() => {
        set((s) => ({ toasts: s.toasts.filter((x) => x.id !== id) }))
      }, ms)
    }
  },
  removeToast: (id: string) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }))
}))

// Synchronize the client store with backend when authenticated
export async function syncFromServer() {
  const token = localStorage.getItem('authToken')
  if (!token) return
  try {
    const txRes: any = await api.listTransactions({ limit: 100 })
    const budgetsRes: any = await api.listBudgets()
    const transactions = Array.isArray(txRes?.data) ? txRes.data : txRes?.transactions || []
    const budgets = Array.isArray(budgetsRes) ? budgetsRes : budgetsRes?.data || []
    // persist to localStorage and update store
    saveTransactionsToStorage(transactions)
    saveBudgetsToStorage(budgets)
    // set store state
    const setState = (useStore as any).setState
    setState({ transactions, budgets })
  } catch (e) {
    console.warn('syncFromServer failed', e)
  }
}
