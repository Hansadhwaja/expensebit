import BudgetAllocationCard from "./BudgetAllocationCard"
import AddBudgetAllocationModal from "./Modal/AddBudgetAllocationModal"
import { getCategoriesAction } from "@/lib/actions/category.actions"
import { getAllBudgetAllocationAction } from "@/lib/actions/budgetAllocation.actions"

interface Props {
  budgetId: string
}

const BudgetAllocationList = async ({ budgetId }: Props) => {
  const [categoriesResponse, allocationsRes] = await Promise.all([
    getCategoriesAction(),
    getAllBudgetAllocationAction({ budgetId }),
  ])

  const categories = categoriesResponse.data?.categories ?? []
  const allocations = allocationsRes.data?.budgetAllocations ?? []

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold">Category Allocations</h2>

          <p className="text-sm text-muted-foreground">
            Distribute your monthly budget across spending categories.
          </p>
        </div>

        <AddBudgetAllocationModal budgetId={budgetId} categories={categories} />
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {allocations.map((allocation) => (
          <BudgetAllocationCard
            key={allocation._id}
            allocation={allocation}
            categories={categories}
          />
        ))}
      </div>
    </div>
  )
}

export default BudgetAllocationList
