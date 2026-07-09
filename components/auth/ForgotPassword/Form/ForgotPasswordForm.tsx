"use client"

import { useMemo } from "react"
import { ControllerRenderProps, Path, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import {
  forgotPasswordSchema,
  ForgotPasswordFormValues,
} from "@/lib/schemas/auth.schemas"
import { FormField } from "@/components/common/Form/FormField"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import Loader from "@/components/common/Loader/Loader"

type ForgotPasswordField = {
  name: Path<ForgotPasswordFormValues>
  label: string
  render: (
    field: ControllerRenderProps<ForgotPasswordFormValues, Path<ForgotPasswordFormValues>>
  ) => React.ReactNode
}

type FieldGroup = {
  className?: string
  fields: ForgotPasswordField[]
}

interface Props {
  onSubmit: (values: ForgotPasswordFormValues) => Promise<void>
  isLoading: boolean
}

const ForgotPasswordForm = ({ onSubmit, isLoading }: Props) => {
  const form = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    mode: "onChange",
    defaultValues: {
      email: "",
    },
  })

  const {
    control,
    handleSubmit,
    reset,
    formState: { isValid },
  } = form

  const onFormSubmit = async (values: ForgotPasswordFormValues) => {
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
            name: "email",
            label: "Email",
            render: (field) => (
              <Input {...field} type="email" placeholder="Enter your email" />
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
        {isLoading ? <Loader /> : "Send Email"}
      </Button>
    </form>
  )
}

export default ForgotPasswordForm
