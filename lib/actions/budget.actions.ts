"use server"

import {
  validateBudget,
  validateBudgetQuery,
  validateBudgetSummaryQuery,
} from "@/lib/validators/budget.validators"
import { Budget, BudgetSummary } from "../types/budget.types"
import { ActionResponse } from "../types"
import { requireUser } from "../utils/auth/auth"
import {
  createBudgetService,
  editBudgetService,
  getBudgetService,
  getBudgetSummaryService,
} from "../services/budget.services"
import {
  BudgetQueryType,
  BudgetSummaryType,
  ExtendedBudgetType,
} from "../schemas/budget.schemas"
import { revalidatePath } from "next/cache"

export async function getBudgetAction(
  data: BudgetQueryType
): Promise<ActionResponse<{ budget: Budget | null }>> {
  try {
    const user = await requireUser()
    const userId = user._id

    const validatedData = validateBudgetQuery(data)

    if (!validatedData.success) {
      return {
        success: false,
        message: validatedData.error.issues[0]?.message ?? "Invalid query data",
      }
    }

    const budget = await getBudgetService({
      data: validatedData.data,
      userId,
    })

    return {
      success: true,
      message: "Budget Fetched Successfully",
      data: {
        budget: budget
          ? {
              ...budget,
              _id: budget?._id.toString(),
              userId: budget?.userId.toString(),
            }
          : null,
      },
    }
  } catch (error) {
    console.error("GET_BUDGET_ACTION_ERROR", error)

    return {
      success: false,
      message: "Failed to fetch budget",
    }
  }
}

export async function createBudgetAction(
  data: ExtendedBudgetType
): Promise<ActionResponse<void>> {
  try {
    const user = await requireUser()
    const userId = user._id

    const validatedData = validateBudget(data)

    if (!validatedData.success) {
      return {
        success: false,
        message:
          validatedData.error.issues[0]?.message ?? "Invalid budget data",
      }
    }

    await createBudgetService({
      ...validatedData.data,
      userId,
    })
    revalidatePath("/budgets")

    return {
      success: true,
      message: "Budget Created Successfully",
    }
  } catch (error) {
    console.error("CREATE_BUDGET_ACTION_ERROR", error)

    return {
      success: false,
      message: "Failed to create budget",
    }
  }
}

export async function getBudgetSummaryAction(
  data: BudgetSummaryType
): Promise<ActionResponse<{ summary: BudgetSummary }>> {
  try {
    const user = await requireUser()
    const userId = user._id
    const validatedData = validateBudgetSummaryQuery(data)

    if (!validatedData.success) {
      return {
        success: false,
        message:
          validatedData.error.issues[0]?.message ??
          "Invalid budget summary data",
      }
    }

    const budgetSummary = await getBudgetSummaryService({
      ...validatedData.data,
      userId,
    })

    return {
      success: true,
      message: "Budget Summary Fetched Successfully",
      data: { summary: budgetSummary },
    }
  } catch (error) {
    console.error("GET_BUDGET_SUMMARY_ACTION_ERROR", error)

    return {
      success: false,
      message: "Failed to create budget",
    }
  }
}

export async function editBudgetAction({
  data,
  budgetId,
}: {
  data: ExtendedBudgetType
  budgetId: string
}): Promise<ActionResponse<void>> {
  try {
    const user = await requireUser()
    const userId = user._id

    const validatedData = validateBudget(data)

    if (!validatedData.success) {
      return {
        success: false,
        message:
          validatedData.error.issues[0]?.message ?? "Invalid budget data",
      }
    }

    await editBudgetService({
      budgetId,
      data: {
        ...validatedData.data,
        userId,
      },
    })
    revalidatePath("/budgets")

    return {
      success: true,
      message: "Budget Edited Successfully",
    }
  } catch (error) {
    console.error("EDIT_BUDGET_ACTION_ERROR", error)

    return {
      success: false,
      message: "Failed to edit budget",
    }
  }
}
