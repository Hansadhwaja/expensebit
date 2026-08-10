"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useState, useTransition } from "react"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { toast } from "sonner"
import { Category } from "@/lib/types/category.types"
import RecurringExpenseForm from "../Form/RecurringExpenseForm"
import { RecurringExpenseFormValues } from "@/lib/schemas/recurringExpense.schemas"
import { addRecurringExpenseAction } from "@/lib/actions/recurringExpense.action"

interface Props {
  categories: Category[]
}

const AddRecurringExpenseModal = ({ categories }: Props) => {
  const [open, setOpen] = useState(false)
  const [isPending, startTransition] = useTransition()

  const handleSubmit = (data: RecurringExpenseFormValues) => {
    startTransition(async () => {
      console.log("Recurring Expense Data", data)
      try {
        const response = await addRecurringExpenseAction(data)

        if (!response.success) {
          toast.error(response.message)
          return
        }

        setOpen(false)
        toast.success(
          response.message ?? "Recurring Expense added Successfully"
        )
      } catch (error) {
        console.log(error)
        toast.error("Error while adding recurring expense")
      }
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus />
          Add Recurring Expense
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[95vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Recurring Expense</DialogTitle>
          <DialogDescription>
            Set up an expense that will be automatically created on a recurring
            schedule.
          </DialogDescription>
        </DialogHeader>
        <RecurringExpenseForm
          categories={categories}
          onSubmit={handleSubmit}
          isLoading={isPending}
        />
      </DialogContent>
    </Dialog>
  )
}

export default AddRecurringExpenseModal
