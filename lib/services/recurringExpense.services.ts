import mongoose from "mongoose"
import connectDB from "../db"
import RecurringExpense from "../models/RecurringExpense.model"
import {
  RecurringExpenseFormValues,
  RecurringExpenseQueryType,
} from "../schemas/recurringExpense.schemas"
import { Pagination } from "../types"
import { Category } from "../types/category.types"
import {
  RecurringExpenseQuery,
  RecurringExpense as RecurringExpenseType,
} from "../types/recurringExpense.types"
import { calculateNextOccurrence, getNextOccurrence } from "../utils/recurrance"
import { createExpenseService } from "./expense.services"

export async function createRecurringExpenseService(
  data: RecurringExpenseFormValues & { userId: string }
): Promise<void> {
  try {
    await connectDB()
    const nextOccurrence = getNextOccurrence(
      new Date(data.startDate),
      data.frequency,
      new Date()
    )
    const expense = await RecurringExpense.create({
      ...data,
      nextOccurrence,
    })
    if (!expense) {
      throw new Error("Error creating recurring expense")
    }
  } catch (error) {
    console.log("[CREATE_RECURRING_EXPENSE_SERVICE]", error)
    throw new Error(
      error instanceof Error
        ? error.message
        : "Error creating recurring expense"
    )
  }
}

export async function getRecurringExpensesService({
  page,
  limit,
  search,
  category,
  payment,
  startDate,
  userId,
}: RecurringExpenseQueryType & {
  userId: string
}): Promise<{
  recurringExpenses: RecurringExpenseType[]
  pagination: Pagination
}> {
  try {
    await connectDB()

    const skip = (page - 1) * limit

    const query: RecurringExpenseQuery = {
      userId,
    }

    if (search?.trim()) {
      query.title = {
        $regex: search.trim(),
        $options: "i",
      }
    }

    if (category) {
      query.category = category
    }

    if (payment) {
      query.paymentMethod = payment
    }

    if (startDate) {
      const date = new Date(startDate)

      const startOfDay = new Date(date)
      startOfDay.setHours(0, 0, 0, 0)

      const endOfDay = new Date(date)
      endOfDay.setHours(23, 59, 59, 999)

      query.startDate = {
        $gte: startOfDay,
        $lte: endOfDay,
      }
    }

    const [recurringExpenses, totalCount] = await Promise.all([
      RecurringExpense.find(query)
        .populate<{ category: Category }>("category", "name color icon")
        .sort({ isActive: -1, createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),

      RecurringExpense.countDocuments(query),
    ])

    return {
      recurringExpenses: recurringExpenses.map((e) => ({
        _id: e._id.toString(),
        title: e.title,
        amount: e.amount,
        paymentMethod: e.paymentMethod,
        startDate: e.startDate.toISOString(),
        note: e.note,
        frequency: e.frequency ?? null,
        nextOccurrence: e.nextOccurrence.toISOString(),
        isActive: e.isActive ?? null,
        userId: e.userId.toString(),

        category: e.category
          ? {
              _id: e.category._id.toString(),
              name: e.category.name,
              color: e.category.color,
              icon: e.category.icon,
            }
          : null,
      })),

      pagination: {
        page,
        limit,
        totalPages: Math.ceil(totalCount / limit),
        totalCount,
      },
    }
  } catch (error) {
    console.log("[GET_RECURRING_EXPENSES_SERVICE]", error)

    throw new Error(
      error instanceof Error
        ? error.message
        : "Error while fetching recurring expenses"
    )
  }
}

export async function toggleRecurringExpenseService({
  id,
  isActive,
  userId,
}: {
  id: string
  isActive: boolean
  userId: string
}) {
  try {
    await connectDB()
    const expense = await RecurringExpense.findOneAndUpdate(
      {
        _id: id,
        userId,
      },
      {
        $set: {
          isActive,
        },
      }
    )
    if (!expense) {
      throw new Error("Recurring expense not found")
    }
  } catch (error) {
    console.log("[TOGGLING_RECURRING_EXPENSE_SERVICE]", error)
    throw new Error(
      error instanceof Error
        ? error.message
        : "Error toggling recurring expense"
    )
  }
}

export async function editRecurringExpenseService({
  data,
  userId,
  recurringExpenseId,
}: {
  data: RecurringExpenseFormValues
  userId: string
  recurringExpenseId: string
}) {
  try {
    await connectDB()

    const nextOccurrence = getNextOccurrence(
      new Date(data.startDate),
      data.frequency,
      new Date()
    )

    const expense = await RecurringExpense.findOneAndUpdate(
      {
        _id: recurringExpenseId,
        userId,
      },
      {
        $set: {
          ...data,
          nextOccurrence,
        },
      },
      {
        new: true,
      }
    )
    if (!expense) {
      throw new Error("Error editing recurring expense")
    }
  } catch (error) {
    console.log("[EDIT_RECURRING_EXPENSE_SERVICE]", error)
    throw new Error(
      error instanceof Error ? error.message : "Error editing recurring expense"
    )
  }
}

export async function processRecurringExpensesService() {
  try {
    await connectDB()
    const now = new Date()

    const recurringExpenses = await RecurringExpense.find({
      isActive: true,
      nextOccurrence: { $lte: now },
    })

    let recurringExpensesProcessed = 0
    let expensesCreated = 0

    for (const recurringExpense of recurringExpenses) {
      const session = await mongoose.startSession()
      try {
        await session.withTransaction(async () => {
          let nextOccurrence = recurringExpense.nextOccurrence

          while (nextOccurrence <= now) {
            await createExpenseService(
              {
                title: recurringExpense.title,
                amount: recurringExpense.amount,
                category: recurringExpense.category.toString(),
                paymentMethod: recurringExpense.paymentMethod,
                date: nextOccurrence.toISOString(),
                note: recurringExpense.note,
                userId: recurringExpense.userId.toString(),
                recurringExpenseId: recurringExpense._id.toString(),
              },
              session
            )

            expensesCreated++

            nextOccurrence = calculateNextOccurrence(
              nextOccurrence,
              recurringExpense.frequency
            )
          }

          await RecurringExpense.findOneAndUpdate(
            {
              _id: recurringExpense._id,
              userId: recurringExpense.userId,
            },
            {
              $set: {
                nextOccurrence,
              },
            },
            { session }
          )
          recurringExpensesProcessed++
        })
      } finally {
        await session.endSession()
      }
    }

    return {
      recurringExpensesProcessed,
      expensesCreated,
    }
  } catch (error) {
    console.log("[PROCESS_RECURRING_EXPENSE_SERVICE]", error)
    throw new Error(
      error instanceof Error
        ? error.message
        : "Error processing recurring expense"
    )
  }
}
