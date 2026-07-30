import PageHeader from "@/components/common/Header/PageHeader"
import BudgetSummary from "@/components/budgets/BudgetSummary"
import BudgetAllocationList from "@/components/budgets/Allocation/BudgetAllocationList"
import BudgetEmptyState from "@/components/budgets/BudgetEmptyState"
import EditBudgetModal from "@/components/budgets/Modal/EditBudgetModal"
import BudgetMonthNavigator from "@/components/budgets/BudgetMonthNavigator"
import { getBudgetAction } from "@/lib/actions/budget.actions"

interface Props {
  searchParams: Promise<{
    month?: string
    year?: string
  }>
}

const BudgetsPage = async ({ searchParams }: Props) => {
  const params = await searchParams

  const now = new Date()

  const currentMonth = now.getMonth() + 1
  const currentYear = now.getFullYear()

  const month = Number(params.month) || currentMonth
  const year = Number(params.year) || currentYear

  const isCurrentMonth = month === currentMonth && year === currentYear

  const budgetRes = await getBudgetAction({ month, year })
  const budget = budgetRes?.data?.budget

  return (
    <div className="space-y-6">
      <PageHeader
        title="Budgets"
        description="Plan your monthly spending and allocate budgets across categories."
        others={
          budget && isCurrentMonth ? <EditBudgetModal budget={budget} /> : null
        }
      />

      <BudgetMonthNavigator />

      {budget ? (
        <>
          <BudgetSummary budgetId={budget._id} />
          <BudgetAllocationList budgetId={budget._id} />
        </>
      ) : (
        <BudgetEmptyState canCreate={isCurrentMonth} />
      )}
    </div>
  )
}

export default BudgetsPage
