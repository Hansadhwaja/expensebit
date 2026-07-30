"use client"

import { useState, useTransition } from "react"
import { Pencil } from "lucide-react"
import { toast } from "sonner"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import BudgetAllocationForm from "../Form/BudgetAllocationForm"
import { BudgetAllocation } from "@/lib/types/budgetAllocation.types"
import { Category } from "@/lib/types/category.types"
import { BudgetAllocationFormValues } from "@/lib/schemas/budgetAllocation.schemas"
import { editBudgetAllocationAction } from "@/lib/actions/budgetAllocation.actions"

interface Props {
  allocation: BudgetAllocation
  categories: Category[]
}

const EditBudgetAllocationModal = ({ allocation, categories }: Props) => {
  const [open, setOpen] = useState(false)
  const [isPending, startTransition] = useTransition()

  const handleSubmit = (data: BudgetAllocationFormValues) => {
    startTransition(async () => {
      try {
        await editBudgetAllocationAction({
          data: {
            ...data,
            budgetId: allocation.budgetId,
          },
          allocationId: allocation._id,
        })

        setOpen(false)
        toast.success("Budget allocation updated successfully")
      } catch (error) {
        console.log(error)
        toast.error("Error while updating budget allocation")
      }
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="icon" variant="ghost">
          <Pencil />
        </Button>
      </DialogTrigger>

      <DialogContent className="max-h-[95vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Budget Allocation</DialogTitle>

          <DialogDescription>
            Update the spending limit for this category in your current budget.
          </DialogDescription>
        </DialogHeader>

        <BudgetAllocationForm
          categories={categories}
          initialData={{
            limit: allocation.limit,
            categoryId: allocation.categoryId,
          }}
          onSubmit={handleSubmit}
          isLoading={isPending}
        />
      </DialogContent>
    </Dialog>
  )
}

export default EditBudgetAllocationModal
