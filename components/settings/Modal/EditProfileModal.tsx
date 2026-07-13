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
import ProfileForm from "../Form/ProfileForm"
import { User } from "@/lib/types/user.types"
import { ProfileFormValues } from "@/lib/schemas/user.schemas"
import { editUserDetailsAction } from "@/lib/actions/user.actions"

interface Props {
  user: User
}

const EditProfileModal = ({ user }: Props) => {
  const [open, setOpen] = useState(false)
  const [isPending, startTransition] = useTransition()

  const handleSubmit = (data: ProfileFormValues) => {
    startTransition(async () => {
      try {
        const response = await editUserDetailsAction(data)

        if (!response.success) {
          toast.error(response.message)
          return
        }

        setOpen(false)
        toast.success(response.message ?? "Profile updated successfully")
      } catch (error) {
        console.log(error)
        toast.error("Error while updating profile")
      }
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Pencil />
          Edit Profile
        </Button>
      </DialogTrigger>

      <DialogContent className="max-h-[95vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Personal Details</DialogTitle>

          <DialogDescription>
            Update your personal information and preferred currency.
          </DialogDescription>
        </DialogHeader>

        <ProfileForm
          initialData={user}
          onSubmit={handleSubmit}
          isLoading={isPending}
        />
      </DialogContent>
    </Dialog>
  )
}

export default EditProfileModal
