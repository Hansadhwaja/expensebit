"use client"

import Link from "next/link"
import { Mail } from "lucide-react"
import { ForgotPasswordFormValues } from "@/lib/schemas/auth.schemas"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { useTransition } from "react"
import { forgotPasswordAction } from "@/lib/actions/auth.actions"
import { toast } from "sonner"
import ForgotPasswordForm from "./Form/ForgotPasswordForm"

const ForgotPasswordSection = () => {
  const [isPending, startTransition] = useTransition()

  const handleSubmit = async (data: ForgotPasswordFormValues) => {
    startTransition(async () => {
      try {
        const response = await forgotPasswordAction(data)

        if (!response.success) {
          toast.error(response.message)
          return
        }

        toast.success(
          response.message ??
            "If an account exists, we've sent a password reset link."
        )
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
          <Mail className="h-7 w-7 text-primary" />
        </div>

        <div>
          <CardTitle className="text-3xl font-bold">Forgot Password</CardTitle>

          <CardDescription className="mt-2">
            Enter your email address and we&apos;ll send you a password reset
            link.
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <ForgotPasswordForm onSubmit={handleSubmit} isLoading={isPending} />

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

export default ForgotPasswordSection
