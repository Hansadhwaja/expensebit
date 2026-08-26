import PageHeader from "@/components/common/Header/PageHeader"
import AddRecurringExpenseModal from "@/components/recurring/Modal/AddRecurringExpenseModal"
import RecurringExpenseList from "@/components/recurring/RecurringExpenseList"
import { getCategoriesAction } from "@/lib/actions/category.actions"
import { getAllRecurringExpenses } from "@/lib/actions/recurringExpense.action"
import { PaymentMethod } from "@/lib/types/expense.types"

interface Props {
  searchParams: Promise<{
    page?: string
    limit?: string
    category?: string
    payment?: PaymentMethod
    startDate?: string
    search?: string
  }>
}

const RecurringPage = async ({ searchParams }: Props) => {
  const params = await searchParams

  const page = Number(params.page ?? 1)
  const limit = Number(params.limit ?? 10)
  const category = params.category ?? "all"
  const payment = params.payment ?? "all"
  const startDate = params.startDate
  const search = params.search

  const filters = {
    page,
    limit,
    category: category === "all" ? undefined : category,
    payment: payment === "all" ? undefined : payment,
    startDate,
    search,
  }

  const [recurringExpensesRes, categoriesResponse] = await Promise.all([
    getAllRecurringExpenses(filters),
    getCategoriesAction(),
  ])

  const {
    recurringExpenses = [],
    pagination = {
      page: 1,
      limit: 10,
      totalPages: 0,
      totalCount: 0,
    },
  } = recurringExpensesRes?.data ?? {}

  const categories = categoriesResponse.data?.categories ?? []
  return (
    <div className="space-y-6">
      <PageHeader
        title="Recurring Expenses"
        description="Automate your regular expenses and manage recurring transactions."
        others={<AddRecurringExpenseModal categories={categories} />}
      />
      <RecurringExpenseList
        recurringExpenses={recurringExpenses}
        pagination={pagination}
        categories={categories}
      />
    </div>
  )
}

export default RecurringPage
