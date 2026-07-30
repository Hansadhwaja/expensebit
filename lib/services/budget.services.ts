"use server"

import connectDB from "../db"
import Budget from "../models/Budget.model"
import {
  BudgetQueryType,
  BudgetSummaryType,
  ExtendedBudgetType,
} from "../schemas/budget.schemas"
import { Budget as BudgetType } from "../types/budget.types"
import { getTotalBudgetAllocationService } from "./budgetAllocation.services"
import { getTotalMonthlyExpenses } from "./expense.services"

export async function getBudgetService({
  data,
  userId,
}: {
  data: BudgetQueryType
  userId: string
}): Promise<BudgetType | null> {
  await connectDB()

  const budget = await Budget.findOne({
    userId,
    month: data.month,
    year: data.year,
  }).lean()

  return budget
}

export async function createBudgetService(
  data: ExtendedBudgetType & { userId: string }
) {
  try {
    await connectDB()
    const budget = await Budget.create(data)
    if (!budget) {
      throw new Error("Error creating budget")
    }
  } catch (error) {
    console.log("[CREATE_BUDGET_SERVICE]", error)
    throw new Error(
      error instanceof Error ? error.message : "Error creating budget"
    )
  }
}

export async function getBudgetSummaryService(
  data: BudgetSummaryType & { userId: string }
) {
  try {
    await connectDB()
    const budget = await Budget.findById(data.budgetId)
    if (!budget) {
      throw new Error("Budget not found")
    }

    const totalAllocated = await getTotalBudgetAllocationService(data.budgetId)
    const unallocated = budget.limit - totalAllocated
    const totalSpent = await getTotalMonthlyExpenses({
      userId: data.userId,
      month: budget.month,
      year: budget.year,
    })
    return {
      totalBudget: budget.limit,
      totalAllocated,
      unallocated,
      totalSpent,
    }
  } catch (error) {
    console.log("[GET_BUDGET_SUMMARY_SERVICE]", error)
    throw new Error(
      error instanceof Error ? error.message : "Error creating budget"
    )
  }
}

export async function editBudgetService({
  data,
  budgetId,
}: {
  data: ExtendedBudgetType & { userId: string }
  budgetId: string
}) {
  try {
    await connectDB()
    const updatedBudget = await Budget.findByIdAndUpdate(budgetId, data, {
      returnDocument: "after",
      runValidators: true,
    })

    if (!updatedBudget) {
      throw new Error("Budget Not Found")
    }
  } catch (error) {
    console.log("[EDIT_BUDGET_SERVICE]", error)
    throw new Error(
      error instanceof Error ? error.message : "Error edit budget"
    )
  }
}
