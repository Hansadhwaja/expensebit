import { Pagination } from "@/lib/types"
import { RecurringExpense } from "@/lib/types/recurringExpense.types"
import RecurringExpenseCard from "./RecurringExpenseCard"
import AppPagination from "../common/Pagination/AppPagination"
import { Category } from "@/lib/types/category.types"

interface Props {
  recurringExpenses: RecurringExpense[]
  pagination: Pagination
  categories: Category[]
}

const RecurringExpenseList = ({ recurringExpenses, pagination,categories }: Props) => {
  if (!recurringExpenses.length) {
    return (
      <div className="flex min-h-[300px] items-center justify-center rounded-lg border border-dashed">
        <div className="text-center">
          <h3 className="text-lg font-semibold">No recurring expenses found</h3>

          <p className="mt-1 text-sm text-muted-foreground">
            Create a recurring expense to automate your regular transactions.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {recurringExpenses.map((expense) => (
          <RecurringExpenseCard key={expense._id} expense={expense} categories={categories} />
        ))}
      </div>

      {/* Pagination will go here */}
      <AppPagination
        totalCount={pagination.totalCount}
        totalPages={pagination.totalPages}
      />
    </div>
  )
}

export default RecurringExpenseList
