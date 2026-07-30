export type BudgetAllocation = {
  _id: string
  budgetId: string
  categoryId: string
  category: {
    name: string
    icon: string
    color: string
  }
  limit: number
  spent: number
  remaining: number
  percentage: number
  status: string
}
