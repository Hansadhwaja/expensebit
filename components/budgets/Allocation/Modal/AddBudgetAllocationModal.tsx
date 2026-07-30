"use client"

import { useState, useTransition } from "react"
import { Plus } from "lucide-react"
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
import { Category } from "@/lib/types/category.types"
import { BudgetAllocationFormValues } from "@/lib/schemas/budgetAllocation.schemas"
import { createBudgetAllocationAction } from "@/lib/actions/budgetAllocation.actions"

interface Props {
  budgetId: string
  categories: Category[]
}

const AddBudgetAllocationModal = ({ budgetId, categories }: Props) => {
  const [open, setOpen] = useState(false)
  const [isPending, startTransition] = useTransition()

  const handleSubmit = (data: BudgetAllocationFormValues) => {
    startTransition(async () => {
      try {
        console.log(data)
        const response = await createBudgetAllocationAction({
          budgetId,
          categoryId: data.categoryId,
          limit: data.limit,
        })

        if (!response.success) {
          toast.error(response.message)
          return
        }
        setOpen(false)
        toast.success("Budget allocated successfully")
      } catch (error) {
        console.log(error)
        toast.error("Error while allocating budget")
      }
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Plus />
          Allocate Budget
        </Button>
      </DialogTrigger>

      <DialogContent className="max-h-[95vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Allocate Budget</DialogTitle>

          <DialogDescription>
            Assign part of your monthly budget to a category.
          </DialogDescription>
        </DialogHeader>

        <BudgetAllocationForm
          onSubmit={handleSubmit}
          isLoading={isPending}
          categories={categories}
        />
      </DialogContent>
    </Dialog>
  )
}

export default AddBudgetAllocationModal
