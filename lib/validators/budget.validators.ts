import {
  ExtendedBudgetType,
  budgetQuerySchema,
  BudgetQueryType,
  extendedBudgetSchema,
  budgetSummarySchema,
  BudgetSummaryType,
} from "../schemas/budget.schemas"

export function validateBudget(data: ExtendedBudgetType) {
  return extendedBudgetSchema.safeParse(data)
}

export function validateBudgetQuery(data: BudgetQueryType) {
  return budgetQuerySchema.safeParse(data)
}

export function validateBudgetSummaryQuery(data: BudgetSummaryType) {
  return budgetSummarySchema.safeParse(data)
}
