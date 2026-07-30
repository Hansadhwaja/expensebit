import {
  budgetAllocationQuerySchema,
  BudgetAllocationQueryType,
  extendedBudgetAllocationSchema,
  ExtendedBudgetAllocationType,
} from "../schemas/budgetAllocation.schemas"

export function validateBudgetAllocation(data: ExtendedBudgetAllocationType) {
  return extendedBudgetAllocationSchema.safeParse(data)
}

export function validateBudgetAllocationQuery(data: BudgetAllocationQueryType) {
  return budgetAllocationQuerySchema.safeParse(data)
}
