"use server"

import { revalidatePath } from "next/cache"
import {
  RecurringExpenseFormValues,
  RecurringExpenseQueryType,
} from "../schemas/recurringExpense.schemas"
import { ActionResponse, Pagination } from "../types"
import { requireUser } from "../utils/auth/auth"
import {
  validateRecurringExpenseData,
  validateRecurringExpenseQueryType,
} from "../validators/recurringExpense.validator"
import {
  createRecurringExpenseService,
  getRecurringExpensesService,
} from "../services/recurringExpense.services"
import { RecurringExpense } from "../types/recurringExpense.types"

export async function addRecurringExpenseAction(
  data: RecurringExpenseFormValues
): Promise<ActionResponse<void>> {
  try {
    const user = await requireUser()
    const userId = user._id

    const validatedData = validateRecurringExpenseData(data)

    if (!validatedData.success) {
      return {
        success: false,
        message: validatedData.error.issues[0]?.message ?? "Invalid form data",
      }
    }

    await createRecurringExpenseService({
      ...validatedData.data,
      userId,
    })

    revalidatePath("/recurring")

    return {
      success: true,
      message: "Recurring Expense Created Successfully",
    }
  } catch (error) {
    console.log("[ADD_RECURRING_EXPENSE_ACTION]", error)
    return {
      success: false,
      message: "Failed to create recurring expense",
    }
  }
}

export async function getAllRecurringExpenses(
  params: RecurringExpenseQueryType
): Promise<
  ActionResponse<{
    recurringExpenses: RecurringExpense[]
    pagination: Pagination
  }>
> {
  try {
    const user = await requireUser()
    const userId = user._id
    const validatedQueryData = validateRecurringExpenseQueryType(params)

    if (!validatedQueryData.success) {
      return {
        success: false,
        message:
          validatedQueryData.error.issues[0].message ?? "Invalid Query Data",
      }
    }

    const { recurringExpenses, pagination } = await getRecurringExpensesService(
      {
        ...validatedQueryData.data,
        userId,
      }
    )

    return {
      success: true,
      message: "Recurring Expenses Fetched Successfully",
      data: { recurringExpenses, pagination },
    }
  } catch (error) {
    console.log("[GET_RECURRING_EXPENSES_ACTION]", error)
    return {
      success: false,
      message: "Error while fetching all recurring expenses",
    }
  }
}
