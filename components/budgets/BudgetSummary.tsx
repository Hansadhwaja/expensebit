import { CircleDollarSign, PiggyBank, Wallet, WalletCards } from "lucide-react"

import StatCards from "../common/Stats/StatCards"
import { formatCurrency } from "@/lib/utils"
import { getBudgetSummaryAction } from "@/lib/actions/budget.actions"

interface Props {
  budgetId: string
}

const BudgetSummary = async ({ budgetId }: Props) => {
  const budgetSummaryRes = await getBudgetSummaryAction({ budgetId })
  const budgetSummary = budgetSummaryRes?.data?.summary

  const summary = [
    {
      title: "Total Budget",
      value: formatCurrency(budgetSummary?.totalBudget ?? 0),
      description: "Monthly spending limit",
      icon: Wallet,
    },
    {
      title: "Allocated",
      value: formatCurrency(budgetSummary?.totalAllocated ?? 0),
      description: "Assigned to categories",
      icon: WalletCards,
    },
    {
      title: "Unallocated",
      value: formatCurrency(budgetSummary?.unallocated ?? 0),
      description: "Available for allocation",
      icon: PiggyBank,
    },
    {
      title: "Total Spent",
      value: formatCurrency(budgetSummary?.totalSpent ?? 0),
      description: "Spent this month",
      icon: CircleDollarSign,
    },
  ]

  return <StatCards stats={summary} />
}

export default BudgetSummary
