"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { RecurringExpense } from "@/lib/types/recurringExpense.types"
import { formatCurrency } from "@/lib/utils"
import { formatDate } from "@/lib/utils/date"
import { CalendarDays, CreditCard, RefreshCcw } from "lucide-react"
import EditRecurringExpenseModal from "./Modal/EditRecurringExpenseModal"
import { Category } from "@/lib/types/category.types"
import { Switch } from "../ui/switch"
import { toggleRecurringExpenseAction } from "@/lib/actions/recurringExpense.action"
import { toast } from "sonner"

interface Props {
  expense: RecurringExpense
  categories: Category[]
}

const RecurringExpenseCard = ({ expense, categories }: Props) => {
  const handleToggle = async (value: boolean) => {
    try {
      const response = await toggleRecurringExpenseAction({
        id: expense._id,
        isActive: value,
      })

      toast.success(
        response.message ?? "Recurring expense status changed successfully"
      )
    } catch (error) {
      console.error(error)
      toast.error("Error while toggling recurring expense status")
    }
  }

  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-muted p-2">
              <RefreshCcw className="h-5 w-5" />
            </div>

            <div>
              <h3 className="font-semibold">{expense.title}</h3>

              <p className="text-sm text-muted-foreground">
                {expense.category?.name ?? "Uncategorized"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Switch
              checked={expense.isActive}
              onCheckedChange={handleToggle}
              aria-label={`Toggle ${expense.title}`}
            />
            <EditRecurringExpenseModal
              recurringExpense={expense}
              categories={categories}
            />
          </div>
        </div>

        <div className="mt-5">
          <p className="text-2xl font-semibold">
            {formatCurrency(expense.amount)}
          </p>

          <p className="mt-1 text-sm text-muted-foreground capitalize">
            {expense.frequency}
          </p>
        </div>

        <div className="mt-5 space-y-3 border-t pt-4">
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2 text-muted-foreground">
              <CreditCard className="h-4 w-4" />
              Payment
            </span>

            <span className="font-medium capitalize">
              {expense.paymentMethod}
            </span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2 text-muted-foreground">
              <CalendarDays className="h-4 w-4" />
              Next occurrence
            </span>

            <span className="font-medium">
              {formatDate(expense.nextOccurrence)}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default RecurringExpenseCard
