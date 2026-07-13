"use client"

import { useMemo } from "react"
import { ControllerRenderProps, Path, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import {
  ChangePasswordFormValues,
  changePasswordSchema,
} from "@/lib/schemas/user.schemas"

import { FormField } from "@/components/common/Form/FormField"
import Loader from "@/components/common/Loader/Loader"

import { Button } from "@/components/ui/button"
import PasswordInput from "@/components/common/Input/PasswordInput"

type ChangePasswordField = {
  name: Path<ChangePasswordFormValues>
  label: string
  render: (
    field: ControllerRenderProps<
      ChangePasswordFormValues,
      Path<ChangePasswordFormValues>
    >
  ) => React.ReactNode
}

const ChangePasswordForm = ({
  onSubmit,
  isLoading,
}: {
  onSubmit: (values: ChangePasswordFormValues) => void | Promise<void>
  isLoading: boolean
}) => {
  const form = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordSchema),
    mode: "onChange",
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  })

  const {
    control,
    handleSubmit,
    reset,
    formState: { isValid },
  } = form

  const onFormSubmit = async (values: ChangePasswordFormValues) => {
    try {
      await onSubmit(values)
      reset()
    } catch (error) {
      console.log(error)
    }
  }

  const fields: ChangePasswordField[] = useMemo(
    () => [
      {
        name: "currentPassword",
        label: "Current Password",
        render: (field) => (
          <PasswordInput {...field} placeholder="Enter current password" />
        ),
      },
      {
        name: "newPassword",
        label: "New Password",
        render: (field) => (
          <PasswordInput {...field} placeholder="Enter new password" />
        ),
      },
      {
        name: "confirmPassword",
        label: "Confirm Password",
        render: (field) => (
          <PasswordInput {...field} placeholder="Confirm new password" />
        ),
      },
    ],
    []
  )

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
      {fields.map((field) => (
        <FormField
          key={field.name}
          control={control}
          name={field.name}
          label={field.label}
          render={field.render}
        />
      ))}

      <Button type="submit" disabled={!isValid || isLoading} className="w-full">
        {isLoading ? <Loader /> : "Change Password"}
      </Button>
    </form>
  )
}

export default ChangePasswordForm
