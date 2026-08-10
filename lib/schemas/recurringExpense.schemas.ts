import { paymentMethods } from "@/constants"
import { z } from "zod"
import { PaymentMethod } from "../types/expense.types"

export const recurringExpenseSchema = z.object({
  title: z.string().min(1, "Title is required"),
  amount: z.number().min(0, "Amount is required"),
  category: z.string().min(1, "Please select any category"),
  paymentMethod: z.enum(
    ["cash", "upi", "card", "bank", "other"],
    "Please select any payment method"
  ),
  note: z.string().optional(),
  startDate: z.string().min(1, "Start Date is required"),
  frequency: z.enum(
    ["day", "week", "month", "year"],
    "Please select any frequency"
  ),
})

export type RecurringExpenseFormValues = z.infer<typeof recurringExpenseSchema>

export const paymentMethodSchema = z.enum(
  paymentMethods.map((p) => p.value) as [PaymentMethod, ...PaymentMethod[]]
)

export const recurringExpenseQuerySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(10),
  search: z.string().optional(),
  category: z.string().optional(),
  payment: paymentMethodSchema.optional(),
  startDate: z.string().optional(),
})
export type RecurringExpenseQueryType = z.infer<
  typeof recurringExpenseQuerySchema
>
