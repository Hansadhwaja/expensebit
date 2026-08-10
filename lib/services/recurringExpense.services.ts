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

export async function createRecurringExpenseService(
  data: RecurringExpenseFormValues & { userId: string }
): Promise<void> {
  try {
    await connectDB()
    const nextOccurrence = new Date(data.startDate)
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
        .sort({ createdAt: -1 })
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
