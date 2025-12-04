export type Transaction = {
  id: string
  date: string // ISO date
  description: string
  amount: number
  category: string
  type: 'income' | 'expense'
  notes?: string
  tags?: string[]
  accountId?: string
}

export type Budget = {
  id: string
  category: string
  name: string
  limit: number
  spent: number
  // month in 1-12 when it resets; 0 = monthly
  resetMonth?: number
}

export type Category = {
  id: string
  name: string
  color?: string
}

export type Account = {
  id: string
  name: string
  balance: number
  type?: string
}
