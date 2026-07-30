import { z } from "zod"

export const budgetSchema = z.object({
  limit: z.number().min(1, "Budget limit must be greater than 0"),
})

export type BudgetFormValues = z.infer<typeof budgetSchema>

export const budgetQuerySchema = z.object({
  month: z.coerce.number().int().min(1).max(12),
  year: z.coerce.number().int().min(2000),
})

export type BudgetQueryType = z.infer<typeof budgetQuerySchema>

export const extendedBudgetSchema = z.object({
  limit: z.number().min(1, "Budget limit must be greater than 0"),

  month: z
    .number()
    .int("Month must be a whole number")
    .min(1, "Month must be between 1 and 12")
    .max(12, "Month must be between 1 and 12"),

  year: z
    .number()
    .int("Year must be a whole number")
    .min(2020, "Year must be 2020 or later"),
})

export type ExtendedBudgetType = z.infer<typeof extendedBudgetSchema>

export const budgetSummarySchema = z.object({
  budgetId: z.string().min(1, "Budget ID is required"),
})

export type BudgetSummaryType = z.infer<typeof budgetSummarySchema>
