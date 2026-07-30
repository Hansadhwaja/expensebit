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
import BudgetForm from "../Form/BudgetForm"
import { BudgetFormValues } from "@/lib/schemas/budget.schemas"
import { createBudgetAction } from "@/lib/actions/budget.actions"

interface Props {
  month: number
  year: number
}

const AddBudgetModal = ({ month, year }: Props) => {
  const [open, setOpen] = useState(false)
  const [isPending, startTransition] = useTransition()

  const handleSubmit = (data: BudgetFormValues) => {
    startTransition(async () => {
      try {
        console.log(data)
        await createBudgetAction({ limit: data.limit, month, year })
        setOpen(false)
        toast.success("Budget added successfully")
      } catch (error) {
        console.log(error)
        toast.error("Error while adding budget")
      }
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus />
          Add Budget
        </Button>
      </DialogTrigger>

      <DialogContent className="max-h-[95vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Budget</DialogTitle>

          <DialogDescription>
            Set your overall spending limit for the current month.
          </DialogDescription>
        </DialogHeader>

        <BudgetForm onSubmit={handleSubmit} isLoading={isPending} />
      </DialogContent>
    </Dialog>
  )
}

export default AddBudgetModal
