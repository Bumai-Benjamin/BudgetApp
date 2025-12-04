import { Transaction, Budget } from '../types'

const transactions: Transaction[] = [
  { id: 't1', date: '2025-11-01', description: 'Grocery', amount: -54.23, category: 'Food', type: 'expense' },
  { id: 't2', date: '2025-11-03', description: 'Salary', amount: 2500, category: 'Income', type: 'income' },
  { id: 't3', date: '2025-11-05', description: 'Coffee', amount: -3.5, category: 'Food', type: 'expense' }
]

const budgets: Budget[] = [
  { id: 'b1', category: 'Food', name: 'Groceries', limit: 400, spent: 123.5 },
  { id: 'b2', category: 'Entertainment', name: 'Entertainment', limit: 120, spent: 45 }
]

export async function fetchTransactions(): Promise<Transaction[]> {
  await new Promise((r) => setTimeout(r, 200))
  return transactions
}

export async function fetchBudgets(): Promise<Budget[]> {
  await new Promise((r) => setTimeout(r, 200))
  return budgets
}

// export fixtures so the store can initialize from them
export { transactions as _transactionsFixture, budgets as _budgetsFixture }
