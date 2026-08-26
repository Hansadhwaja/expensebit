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
import { Edit } from "lucide-react"
import { toast } from "sonner"
import { RecurringExpense } from "@/lib/types/recurringExpense.types"
import { editRecurringExpenseAction } from "@/lib/actions/recurringExpense.action"
import RecurringExpenseForm from "../Form/RecurringExpenseForm"
import { RecurringExpenseFormValues } from "@/lib/schemas/recurringExpense.schemas"
import { Category } from "@/lib/types/category.types"

interface Props {
  recurringExpense: RecurringExpense
  categories: Category[]
}

const EditRecurringExpenseModal = ({ recurringExpense, categories }: Props) => {
  const [open, setOpen] = useState(false)
  const [isPending, startTransition] = useTransition()

  const handleSubmit = (data: RecurringExpenseFormValues) => {
    startTransition(async () => {
      try {
        const response = await editRecurringExpenseAction({
          recurringExpenseId: recurringExpense._id,
          data,
        })

        if (!response.success) {
          toast.error(response.message)
          return
        }

        setOpen(false)
        toast.success(response.message ?? "Expense edited Successfully")
      } catch (error) {
        console.log(error)
        toast.error("Error while editing expense")
      }
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="text-blue-500">
          <Edit />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[95vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Recurring Expense</DialogTitle>
          <DialogDescription>
            Track business expenses and maintain accurate financial records.
          </DialogDescription>
        </DialogHeader>
        <RecurringExpenseForm
          initialData={recurringExpense}
          onSubmit={handleSubmit}
          isLoading={isPending}
          categories={categories}
        />
      </DialogContent>
    </Dialog>
  )
}

export default EditRecurringExpenseModal
