"use client"

import { useMemo } from "react"
import { ControllerRenderProps, Path, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import {
  resetPasswordSchema,
  ResetPasswordFormValues,
} from "@/lib/schemas/auth.schemas"
import { FormField } from "@/components/common/Form/FormField"
import { Button } from "@/components/ui/button"
import Loader from "@/components/common/Loader/Loader"
import PasswordInput from "@/components/common/Input/PasswordInput"

type ResetPasswordField = {
  name: Path<ResetPasswordFormValues>
  label: string
  render: (
    field: ControllerRenderProps<
      ResetPasswordFormValues,
      Path<ResetPasswordFormValues>
    >
  ) => React.ReactNode
}

type FieldGroup = {
  className?: string
  fields: ResetPasswordField[]
}

interface Props {
  onSubmit: (values: ResetPasswordFormValues) => Promise<void>
  isLoading: boolean
}

const ResetPasswordForm = ({ onSubmit, isLoading }: Props) => {
  const form = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    mode: "onChange",
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  })

  const {
    control,
    handleSubmit,
    reset,
    formState: { isValid },
  } = form

  const onFormSubmit = async (values: ResetPasswordFormValues) => {
    try {
      await onSubmit(values)
      reset()
    } catch (error) {
      console.error(error)
    }
  }

  const fieldGroups: FieldGroup[] = useMemo(
    () => [
      {
        fields: [
          {
            name: "password",
            label: "Password",
            render: (field) => (
              <PasswordInput {...field} placeholder="Enter password" />
            ),
          },
        ],
      },
      {
        fields: [
          {
            name: "confirmPassword",
            label: "Confirm Password",
            render: (field) => (
              <PasswordInput {...field} placeholder="Enter confirm password" />
            ),
          },
        ],
      },
    ],
    []
  )

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-5">
      {fieldGroups.map((group, index) => (
        <div key={index} className={group.className}>
          {group.fields.map((field) => (
            <FormField
              key={field.name}
              control={control}
              name={field.name}
              label={field.label}
              render={field.render}
            />
          ))}
        </div>
      ))}

      <Button type="submit" disabled={!isValid || isLoading} className="w-full">
        {isLoading ? <Loader /> : "Reset Password"}
      </Button>
    </form>
  )
}

export default ResetPasswordForm
