"use server"

import { revalidatePath } from "next/cache"
import {
  BudgetAllocationQueryType,
  ExtendedBudgetAllocationType,
} from "../schemas/budgetAllocation.schemas"
import { ActionResponse } from "../types"
import { requireUser } from "../utils/auth/auth"
import {
  validateBudgetAllocation,
  validateBudgetAllocationQuery,
} from "../validators/budgetAllocation.validators"
import {
  createBudgetAllocationService,
  deleteBudgetAllocationService,
  editBudgetAllocationService,
  getAllBudgetAllocationService,
} from "../services/budgetAllocation.services"
import { BudgetAllocation } from "../types/budgetAllocation.types"

export async function createBudgetAllocationAction(
  data: ExtendedBudgetAllocationType
): Promise<ActionResponse<void>> {
  try {
    await requireUser()

    const validatedData = validateBudgetAllocation(data)

    if (!validatedData.success) {
      return {
        success: false,
        message:
          validatedData.error.issues[0]?.message ??
          "Invalid budget allocation data",
      }
    }

    await createBudgetAllocationService(validatedData.data)
    revalidatePath("/budgets")

    return {
      success: true,
      message: "Budget Allocated Successfully",
    }
  } catch (error) {
    console.error("CREATE_BUDGET_ALLOCATION_ACTION_ERROR", error)

    return {
      success: false,
      message: "Failed to create budget allocation",
    }
  }
}

export async function getAllBudgetAllocationAction(
  data: BudgetAllocationQueryType
): Promise<ActionResponse<{ budgetAllocations: BudgetAllocation[] }>> {
  try {
    const validatedData = validateBudgetAllocationQuery(data)
    if (!validatedData.success) {
      return {
        success: false,
        message: validatedData.error.issues[0]?.message ?? "Invalid query data",
      }
    }
    const budgetAllocations = await getAllBudgetAllocationService(
      validatedData.data
    )

    return {
      success: true,
      message: "Budget Allocations fetched successfully",
      data: { budgetAllocations },
    }
  } catch (error) {
    console.error("GET_ALL_ALLOCATION_ACTION_ERROR", error)

    return {
      success: false,
      message: "Failed to fetch budget allocations",
    }
  }
}

export async function editBudgetAllocationAction({
  data,
  allocationId,
}: {
  data: ExtendedBudgetAllocationType
  allocationId: string
}): Promise<ActionResponse<void>> {
  try {
    await requireUser()

    const validatedData = validateBudgetAllocation(data)

    if (!validatedData.success) {
      return {
        success: false,
        message:
          validatedData.error.issues[0]?.message ??
          "Invalid budget allocation data",
      }
    }

    await editBudgetAllocationService({
      allocationId,
      data: validatedData.data,
    })
    revalidatePath("/budgets")

    return {
      success: true,
      message: "Budget Allocation Edited Successfully",
    }
  } catch (error) {
    console.error("EDIT_BUDGET_ALLOCATION_ACTION_ERROR", error)

    return {
      success: false,
      message: "Failed to edit budget allocation",
    }
  }
}

export async function deleteBudgetAllocationAction(
  allocationId: string
): Promise<ActionResponse<void>> {
  try {
    await requireUser()

    await deleteBudgetAllocationService(allocationId)
    revalidatePath("/budgets")

    return {
      success: true,
      message: "Budget Allocation Deleted Successfully",
    }
  } catch (error) {
    console.error("DELETE_BUDGET_ALLOCATION_ACTION_ERROR", error)

    return {
      success: false,
      message: "Failed to delete budget allocation",
    }
  }
}
