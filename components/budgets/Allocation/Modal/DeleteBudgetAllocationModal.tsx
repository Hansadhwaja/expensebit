"use client"

import DeleteAlert from "@/components/common/Alert/DeleteAlert"
import { Button } from "@/components/ui/button"
import { deleteBudgetAllocationAction } from "@/lib/actions/budgetAllocation.actions"
import { Trash2 } from "lucide-react"
import { toast } from "sonner"

const DeleteBudgetAllocationModal = ({ id }: { id: string }) => {
  const handleDelete = async () => {
    try {
      const res = await deleteBudgetAllocationAction(id)
      if (!res.success) {
        toast.error(res.message)
        return
      }
      toast.success("Budget allocation deleted successfully")
    } catch (error) {
      console.log(error)
      toast.error("Error while deleting budget allocation")
    }
  }

  return (
    <DeleteAlert
      trigger={
        <Button variant={"ghost"} size="icon" className="text-destructive">
          <Trash2 />
        </Button>
      }
      title="Delete this budget allocation?"
      description="This action cannot be undone."
      onConfirm={handleDelete}
    />
  )
}

export default DeleteBudgetAllocationModal
