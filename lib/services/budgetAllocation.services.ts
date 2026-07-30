"use server"

import { Types } from "mongoose"
import connectDB from "../db"
import BudgetAllocation from "../models/BudgetAllocation.model"
import {
  BudgetAllocationQueryType,
  ExtendedBudgetAllocationType,
} from "../schemas/budgetAllocation.schemas"

export async function getTotalBudgetAllocationService(budgetId: string) {
  try {
    await connectDB()
    const result = await BudgetAllocation.aggregate([
      {
        $match: {
          budgetId: new Types.ObjectId(budgetId),
        },
      },
      {
        $group: {
          _id: null,
          totalAllocated: { $sum: "$limit" },
        },
      },
      {
        $project: {
          _id: 0,
          totalAllocated: 1,
        },
      },
    ])

    return result[0]?.totalAllocated ?? 0
  } catch (error) {
    console.log("[GET_TOTAL_BUDGET_ALLOCATION_SERVICE]", error)
    throw new Error(
      error instanceof Error
        ? error.message
        : "Error fetching total budget allocation"
    )
  }
}

export async function createBudgetAllocationService(
  data: ExtendedBudgetAllocationType
) {
  try {
    await connectDB()
    const budget = await BudgetAllocation.create(data)
    if (!budget) {
      throw new Error("Error creating budget allocation")
    }
  } catch (error) {
    console.log("[CREATE_BUDGET_ALLOCATION_SERVICE]", error)
    throw new Error(
      error instanceof Error
        ? error.message
        : "Error creating budget allocation"
    )
  }
}

export async function getAllBudgetAllocationService(
  data: BudgetAllocationQueryType
) {
  try {
    await connectDB()
    const allocations = await BudgetAllocation.aggregate([
      {
        $match: {
          budgetId: new Types.ObjectId(data.budgetId),
        },
      },
      {
        $lookup: {
          from: "categories",
          localField: "categoryId",
          foreignField: "_id",
          as: "category",
        },
      },
      {
        $unwind: "$category",
      },
      {
        $lookup: {
          from: "budgets",
          localField: "budgetId",
          foreignField: "_id",
          as: "budget",
        },
      },
      {
        $unwind: "$budget",
      },
      {
        $lookup: {
          from: "expenses",
          let: {
            categoryId: "$categoryId",
            month: "$budget.month",
            year: "$budget.year",
          },
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    { $eq: ["$category", "$$categoryId"] },
                    { $eq: [{ $month: "$date" }, "$$month"] },
                    { $eq: [{ $year: "$date" }, "$$year"] },
                  ],
                },
              },
            },
          ],
          as: "expenses",
        },
      },
      {
        $addFields: {
          spent: { $sum: "$expenses.amount" },
        },
      },
    ])

    if (!allocations) {
      throw new Error("Error while fetching allocations")
    }
    return allocations.map((allocation) => {
      const remaining = allocation.limit - allocation.spent
      const percentage = (allocation.spent / allocation.limit) * 100
      const status = percentage < 100 ? "safe" : "exceeded"

      return {
        _id: allocation._id.toString(),
        limit: allocation.limit,
        budgetId: allocation.budgetId.toString(),
        categoryId: allocation.categoryId.toString(),
        category: {
          name: allocation.category.name,
          icon: allocation.category.icon,
          color: allocation.category.color,
        },
        spent: allocation.spent,
        remaining,
        percentage,
        status,
      }
    })
  } catch (error) {
    console.log("[GET_ALL_BUDGET_ALLOCATION_SERVICE]", error)
    throw new Error(
      error instanceof Error
        ? error.message
        : "Error fetching budget allocation"
    )
  }
}

export async function editBudgetAllocationService({
  allocationId,
  data,
}: {
  allocationId: string
  data: ExtendedBudgetAllocationType
}) {
  try {
    await connectDB()
    const budgetAllocation = await BudgetAllocation.findByIdAndUpdate(
      allocationId,
      data,
      {
        returnDocument: "after",
        runValidators: true,
      }
    )
    if (!budgetAllocation) {
      throw new Error("Error editing budget allocation")
    }
  } catch (error) {
    console.log("[EDIT_BUDGET_ALLOCATION_SERVICE]", error)
    throw new Error(
      error instanceof Error ? error.message : "Error editing budget allocation"
    )
  }
}

export async function deleteBudgetAllocationService(allocationId: string) {
  try {
    await connectDB()
    const budgetAllocation =
      await BudgetAllocation.findByIdAndDelete(allocationId)
    if (!budgetAllocation) {
      throw new Error("Error deleting budget allocation")
    }
  } catch (error) {
    console.log("[DELETE_BUDGET_ALLOCATION_SERVICE]", error)
    throw new Error(
      error instanceof Error
        ? error.message
        : "Error deleting budget allocation"
    )
  }
}
