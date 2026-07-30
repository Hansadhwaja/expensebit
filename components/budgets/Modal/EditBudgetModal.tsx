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

import BudgetForm from "../Form/BudgetForm"

import { BudgetFormValues } from "@/lib/schemas/budget.schemas"
import { editBudgetAction } from "@/lib/actions/budget.actions"
import { Budget } from "@/lib/types/budget.types"

interface Props {
  budget: Budget
}

const EditBudgetModal = ({ budget }: Props) => {
  const [open, setOpen] = useState(false)
  const [isPending, startTransition] = useTransition()

  const handleSubmit = (data: BudgetFormValues) => {
    startTransition(async () => {
      try {
        await editBudgetAction({
          data: {
            ...data,
            month: budget.month,
            year: budget.year,
          },
          budgetId: budget._id,
        })

        setOpen(false)
        toast.success("Budget updated successfully")
      } catch (error) {
        console.log(error)
        toast.error("Error while updating budget")
      }
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Pencil />
          Edit <span className="max-sm:hidden">Budget</span>
        </Button>
      </DialogTrigger>

      <DialogContent className="max-h-[95vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Monthly Budget</DialogTitle>

          <DialogDescription>
            Update your spending limit for the current month.
          </DialogDescription>
        </DialogHeader>

        <BudgetForm
          initialData={{ limit: budget.limit }}
          onSubmit={handleSubmit}
          isLoading={isPending}
        />
      </DialogContent>
    </Dialog>
  )
}

export default EditBudgetModal
