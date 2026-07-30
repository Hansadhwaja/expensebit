import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { cn, formatCurrency } from "@/lib/utils"
import { BudgetAllocation } from "@/lib/types/budgetAllocation.types"
import { useMemo } from "react"
import { categoryColors, categoryIcons } from "@/constants"
import { Category } from "@/lib/types/category.types"
import EditBudgetAllocationModal from "./Modal/EditBudgetAllocationModal"
import DeleteBudgetAllocationModal from "./Modal/DeleteBudgetAllocationModal"

interface Props {
  allocation: BudgetAllocation
  categories: Category[]
}

const BudgetAllocationCard = ({ allocation, categories }: Props) => {
  const isExceeded = allocation.status === "exceeded"

  const iconMap = useMemo(
    () =>
      Object.fromEntries(categoryIcons.map((icon) => [icon.value, icon.icon])),
    []
  )

  const colorMap = useMemo(
    () =>
      Object.fromEntries(
        categoryColors.map((item) => [item.value, item.class])
      ),
    []
  )

  const Icon = iconMap[allocation.category.icon]
  const itemColor = colorMap[allocation.category.color]

  return (
    <Card>
      <CardHeader className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className={cn(
              "flex size-10 items-center justify-center rounded-lg text-primary-foreground",
              itemColor
            )}
          >
            {Icon && <Icon className="size-5" />}
          </div>

          <CardTitle className="text-base">
            {allocation.category.name}
          </CardTitle>
        </div>

        <div className="flex w-fit items-center">
          <EditBudgetAllocationModal
            allocation={allocation}
            categories={categories}
          />
          <DeleteBudgetAllocationModal id={allocation._id} />
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-end justify-between">
            <p className="text-xl font-semibold">
              {formatCurrency(allocation.spent)}
            </p>

            <p className="text-sm text-muted-foreground">
              of {formatCurrency(allocation.limit)}
            </p>
          </div>

          <Progress value={Math.min(allocation.percentage, 100)} />
        </div>

        <div className="flex items-center justify-between text-sm">
          <p
            className={
              isExceeded ? "text-destructive" : "text-muted-foreground"
            }
          >
            {isExceeded
              ? `${formatCurrency(
                  Math.abs(allocation.remaining)
                )} over allocation`
              : `${formatCurrency(allocation.remaining)} remaining`}
          </p>

          <span className="font-medium">
            {allocation.percentage.toFixed(2)}%
          </span>
        </div>
      </CardContent>
    </Card>
  )
}

export default BudgetAllocationCard
