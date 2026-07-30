"use client"

import { CalendarDays, Wallet } from "lucide-react"

import AddBudgetModal from "./Modal/AddBudgetModal"
import { useQueryParam } from "@/hooks/useQueryParam"

interface Props {
  canCreate: boolean
}

const BudgetEmptyState = ({ canCreate }: Props) => {
  const { getParam } = useQueryParam()

  const month = Number(getParam("month"))
  const year = Number(getParam("year"))

  const monthLabel = new Intl.DateTimeFormat("en-IN", {
    month: "long",
    year: "numeric",
  }).format(new Date(year, month - 1))

  return (
    <div className="flex min-h-100 flex-col items-center justify-center rounded-xl border border-dashed px-6 text-center">
      <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-primary/10">
        <Wallet className="size-7 text-primary" />
      </div>

      <h2 className="text-xl font-semibold">
        {canCreate
          ? "No monthly budget set"
          : "No budget was set for this month"}
      </h2>

      <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
        <CalendarDays className="size-4" />
        {monthLabel}
      </div>

      <p className="mt-3 max-w-md text-sm text-muted-foreground">
        Set a monthly spending limit to track your expenses and allocate your
        budget across categories.
      </p>

      {canCreate && (
        <div className="mt-6">
          <AddBudgetModal month={month} year={year} />
        </div>
      )}
    </div>
  )
}

export default BudgetEmptyState
