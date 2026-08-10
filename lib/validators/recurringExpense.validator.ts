import {
  RecurringExpenseFormValues,
  recurringExpenseQuerySchema,
  RecurringExpenseQueryType,
  recurringExpenseSchema,
} from "../schemas/recurringExpense.schemas"

export function validateRecurringExpenseData(data: RecurringExpenseFormValues) {
  return recurringExpenseSchema.safeParse(data)
}

export function validateRecurringExpenseQueryType(
  data: RecurringExpenseQueryType
) {
  return recurringExpenseQuerySchema.safeParse(data)
}
