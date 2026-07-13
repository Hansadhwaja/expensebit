"use client"

import { useMemo } from "react"
import { ControllerRenderProps, Path, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import { ProfileFormValues, profileSchema } from "@/lib/schemas/user.schemas"

import { FormField } from "@/components/common/Form/FormField"
import Loader from "@/components/common/Loader/Loader"

import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { currenciesOptions } from "@/constants"

type ProfileField = {
  name: Path<ProfileFormValues>
  label: string
  render: (
    field: ControllerRenderProps<ProfileFormValues, Path<ProfileFormValues>>
  ) => React.ReactNode
}

type FieldGroup = {
  className?: string
  fields: ProfileField[]
}

interface Props {
  onSubmit: (values: ProfileFormValues) => void | Promise<void>
  isLoading: boolean
  initialData?: ProfileFormValues
}

const ProfileForm = ({ onSubmit, isLoading, initialData }: Props) => {
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    mode: "onChange",
    defaultValues: {
      name: initialData?.name ?? "",
      currency: initialData?.currency ?? "INR",
    },
  })

  const {
    control,
    handleSubmit,
    formState: { isValid },
  } = form

  const onFormSubmit = async (values: ProfileFormValues) => {
    try {
      await onSubmit(values)
    } catch (error) {
      console.log(error)
    }
  }

  const fieldGroups: FieldGroup[] = useMemo(
    () => [
      {
        fields: [
          {
            name: "name",
            label: "Full Name",
            render: (field) => (
              <Input
                {...field}
                value={field.value as string}
                placeholder="Enter your full name"
              />
            ),
          },
        ],
      },
      {
        fields: [
          {
            name: "currency",
            label: "Currency",
            render: (field) => (
              <Select
                value={field.value as string}
                onValueChange={field.onChange}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select currency" />
                </SelectTrigger>

                <SelectContent>
                  {currenciesOptions.map((currency) => (
                    <SelectItem key={currency.value} value={currency.value}>
                      {currency.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ),
          },
        ],
      },
    ],
    []
  )

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
      {fieldGroups.map((group, groupIndex) => (
        <div key={groupIndex} className={group.className}>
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
        {isLoading ? <Loader /> : "Save Changes"}
      </Button>
    </form>
  )
}

export default ProfileForm
