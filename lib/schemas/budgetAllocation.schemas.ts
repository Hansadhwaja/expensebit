import { z } from "zod"

export const budgetAllocationSchema = z.object({
  categoryId: z.string().min(1, "Please select any category"),
  limit: z.number().min(1, "Allocation limit must be greater than 0"),
})

export type BudgetAllocationFormValues = z.infer<typeof budgetAllocationSchema>

export const extendedBudgetAllocationSchema = z.object({
  categoryId: z.string().min(1, "Please select any category"),
  limit: z.number().min(1, "Allocation limit must be greater than 0"),
  budgetId: z.string().min(1, "Please provide budgetId"),
})

export type ExtendedBudgetAllocationType = z.infer<
  typeof extendedBudgetAllocationSchema
>

export const budgetAllocationQuerySchema = z.object({
  budgetId: z.string().min(1, "Please provide budgetId"),
})

export type BudgetAllocationQueryType = z.infer<
  typeof budgetAllocationQuerySchema
>
