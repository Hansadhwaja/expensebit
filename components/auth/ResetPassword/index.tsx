"use client"

import Link from "next/link"
import { KeyRound } from "lucide-react"
import { ResetPasswordFormValues } from "@/lib/schemas/auth.schemas"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { useTransition } from "react"
import {
  forgotPasswordAction,
  resetPasswordAction,
} from "@/lib/actions/auth.actions"
import { toast } from "sonner"
import ResetPasswordForm from "./Form/ResetPasswordForm"
import { useQueryParam } from "@/hooks/useQueryParam"
import { useRouter } from "next/navigation"

const ResetPasswordSection = () => {
  const [isPending, startTransition] = useTransition()
  const { getParam } = useQueryParam()
  const token = getParam("token")
  const router = useRouter()

  const handleSubmit = async (data: ResetPasswordFormValues) => {
    startTransition(async () => {
      try {
        if (!token) {
          toast.error("Invalid reset link.")
          return
        }
        const response = await resetPasswordAction({
          data,
          token,
        })

        if (!response.success) {
          toast.error(response.message)
          return
        }

        toast.success(
          response.message ?? "Your password has been reset successfully."
        )
        router.replace("/login")
      } catch (error) {
        console.error(error)
        toast.error("Something went wrong. Please try again.")
      }
    })
  }

  return (
    <Card className="border bg-background/75 shadow-2xl backdrop-blur-xl">
      <CardHeader className="space-y-4 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
          <KeyRound className="h-7 w-7 text-primary" />
        </div>

        <div>
          <CardTitle className="text-3xl font-bold">Reset Password</CardTitle>

          <CardDescription className="mt-2">
            Enter your new password below to reset your password.
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <ResetPasswordForm onSubmit={handleSubmit} isLoading={isPending} />

        <p className="text-center text-sm text-muted-foreground">
          Remember your password?{" "}
          <Link
            href="/login"
            className="font-medium text-primary hover:underline"
          >
            Sign In
          </Link>
        </p>
      </CardContent>
    </Card>
  )
}

export default ResetPasswordSection
