import { Category } from "./category.types"
import { PaymentMethod } from "./expense.types"

export type RecurringFrequency = "day" | "week" | "month" | "year"

export type RecurringExpense = {
  _id: string
  title: string
  amount: number
  category: Category | null
  paymentMethod: PaymentMethod
  startDate: string
  note?: string
  frequency: RecurringFrequency
  isActive: boolean
  nextOccurrence: string
}

export type RecurringExpenseQuery = {
  userId: string
  title?: {
    $regex: string
    $options: string
  }
  category?: string
  paymentMethod?: PaymentMethod
  startDate?: {
    $gte?: Date
    $lte?: Date
  }
}
