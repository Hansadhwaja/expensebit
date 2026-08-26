import { RecurringFrequency } from "@/lib/types/recurringExpense.types"

export function calculateNextOccurrence(
  date: Date,
  frequency: RecurringFrequency
): Date {
  const nextDate = new Date(date)

  switch (frequency) {
    case "day":
      nextDate.setDate(nextDate.getDate() + 1)
      break

    case "week":
      nextDate.setDate(nextDate.getDate() + 7)
      break

    case "month":
      nextDate.setMonth(nextDate.getMonth() + 1)
      break

    case "year":
      nextDate.setFullYear(nextDate.getFullYear() + 1)
      break

    default:
      throw new Error("Invalid recurring frequency")
  }

  return nextDate
}

export function getNextOccurrence(
  startDate: Date,
  frequency: RecurringFrequency,
  fromDate = new Date()
): Date {
  let nextOccurrence = new Date(startDate)

  while (nextOccurrence <= fromDate) {
    nextOccurrence = calculateNextOccurrence(nextOccurrence, frequency)
  }

  return nextOccurrence
}
