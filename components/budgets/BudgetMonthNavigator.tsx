"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useQueryParam } from "@/hooks/useQueryParam"

const BudgetMonthNavigator = () => {
  const { getParam, setMultipleParams } = useQueryParam()

  const now = new Date()

  const currentMonth = now.getMonth() + 1
  const currentYear = now.getFullYear()

  const month = Number(getParam("month")) || currentMonth
  const year = Number(getParam("year")) || currentYear

  const isCurrentMonth = month === currentMonth && year === currentYear

  const monthLabel = new Intl.DateTimeFormat("en-IN", {
    month: "long",
    year: "numeric",
  }).format(new Date(year, month - 1))

  const handlePrevious = () => {
    const date = new Date(year, month - 2)

    setMultipleParams({
      month: date.getMonth() + 1,
      year: date.getFullYear(),
    })
  }

  const handleNext = () => {
    if (isCurrentMonth) return

    const date = new Date(year, month)

    setMultipleParams({
      month: date.getMonth() + 1,
      year: date.getFullYear(),
    })
  }

  return (
    <div className="flex items-center justify-center gap-3">
      <Button variant="outline" size="icon" onClick={handlePrevious}>
        <ChevronLeft className="size-4" />
      </Button>

      <div className="min-w-40 text-center">
        <p className="font-semibold">{monthLabel}</p>

        {isCurrentMonth && (
          <p className="text-xs text-muted-foreground">Current month</p>
        )}
      </div>

      <Button
        variant="outline"
        size="icon"
        disabled={isCurrentMonth}
        onClick={handleNext}
      >
        <ChevronRight className="size-4" />
      </Button>
    </div>
  )
}

export default BudgetMonthNavigator
