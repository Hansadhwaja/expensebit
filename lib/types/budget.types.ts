export type Budget = {
  _id: string
  limit: number
  month: number
  year: number
  userId: string
  createdAt: string
  updatedAt: string
}

export type BudgetSummary = {
  totalBudget: number
  totalAllocated: number
  unallocated: number
  totalSpent: number
}
