"use client"

import { useState, useTransition } from "react"
import { KeyRound } from "lucide-react"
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

import ChangePasswordForm from "../Form/ChangePasswordForm"

import { ChangePasswordFormValues } from "@/lib/schemas/user.schemas"
import { changePasswordAction } from "@/lib/actions/user.actions"
import { useRouter } from "next/navigation"

const ChangePasswordModal = () => {
  const [open, setOpen] = useState(false)
  const [isPending, startTransition] = useTransition()
  const router=useRouter();

  const handleSubmit = (data: ChangePasswordFormValues) => {
    startTransition(async () => {
      try {
        const response = await changePasswordAction(data)

        if (!response.success) {
          toast.error(response.message)
          return
        }

        setOpen(false)
        toast.success(
          response.message ?? "Password changed successfully"
        )
        router.replace("/login")
      } catch (error) {
        console.log(error)
        toast.error("Error while changing password")
      }
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <KeyRound />
          Change Password
        </Button>
      </DialogTrigger>

      <DialogContent className="max-h-[95vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Change Password</DialogTitle>

          <DialogDescription>
            Update your password to keep your account secure.
          </DialogDescription>
        </DialogHeader>

        <ChangePasswordForm
          onSubmit={handleSubmit}
          isLoading={isPending}
        />
      </DialogContent>
    </Dialog>
  )
}

export default ChangePasswordModal