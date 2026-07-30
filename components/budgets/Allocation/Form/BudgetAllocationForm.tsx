"use client"

import { useMemo } from "react"
import { ControllerRenderProps, Path, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { IndianRupee } from "lucide-react"
import { FormField } from "@/components/common/Form/FormField"
import Loader from "@/components/common/Loader/Loader"

import { Button } from "@/components/ui/button"
import IconInput from "@/components/common/Input/IconInput"
import { categoryIcons, QUICK_AMOUNTS } from "@/constants"
import { formatCurrency } from "@/lib/utils"
import {
  BudgetAllocationFormValues,
  budgetAllocationSchema,
} from "@/lib/schemas/budgetAllocation.schemas"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Category } from "@/lib/types/category.types"

type BudgetAllocationField = {
  name: Path<BudgetAllocationFormValues>
  label: string
  render: (
    field: ControllerRenderProps<
      BudgetAllocationFormValues,
      Path<BudgetAllocationFormValues>
    >
  ) => React.ReactNode
}

type FieldGroup = {
  className?: string
  fields: BudgetAllocationField[]
}

interface Props {
  onSubmit: (values: BudgetAllocationFormValues) => void
  isLoading: boolean
  initialData?: BudgetAllocationFormValues
  categories: Category[]
}

const BudgetAllocationForm = ({
  onSubmit,
  isLoading,
  initialData,
  categories,
}: Props) => {
  const form = useForm<BudgetAllocationFormValues>({
    resolver: zodResolver(budgetAllocationSchema),
    mode: "onChange",
    defaultValues: {
      categoryId: initialData?.categoryId ?? "",
      limit: initialData?.limit ?? 0,
    },
  })

  const {
    control,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { isValid },
  } = form

  const budgetLimit = watch("limit")

  const onFormSubmit = async (values: BudgetAllocationFormValues) => {
    try {
      await onSubmit(values)
      reset()
    } catch (error) {
      console.log(error)
    }
  }

  const iconMap = useMemo(
    () =>
      Object.fromEntries(categoryIcons.map((icon) => [icon.value, icon.icon])),
    []
  )

  const fieldGroups: FieldGroup[] = useMemo(() => {
    return [
      {
        className: "space-y-4",
        fields: [
          {
            name: "categoryId",
            label: "Category",
            render: (field) => (
              <Select
                value={field.value as string}
                onValueChange={field.onChange}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>

                <SelectContent>
                  {categories.map((c) => {
                    const Icon = iconMap[c.icon]
                    if (!Icon) return

                    return (
                      <SelectItem key={c._id} value={c._id}>
                        <Icon />
                        {c.name}
                      </SelectItem>
                    )
                  })}
                </SelectContent>
              </Select>
            ),
          },
          {
            name: "limit",
            label: "Allocated Amount",
            render: (field) => (
              <div className="space-y-3">
                <IconInput
                  Icon={IndianRupee}
                  type="number"
                  value={field.value || ""}
                  placeholder="Enter allocated amount"
                  onChange={(value) =>
                    field.onChange(value === "" ? undefined : Number(value))
                  }
                />

                <div className="flex flex-wrap gap-2">
                  {QUICK_AMOUNTS.map((amount) => (
                    <Button
                      key={amount}
                      type="button"
                      variant={budgetLimit === amount ? "default" : "outline"}
                      size="sm"
                      onClick={() =>
                        setValue("limit", amount, {
                          shouldValidate: true,
                        })
                      }
                    >
                      {formatCurrency(amount)}
                    </Button>
                  ))}
                </div>
              </div>
            ),
          },
        ],
      },
    ]
  }, [budgetLimit, setValue, categories, iconMap])

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-5">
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
        {isLoading ? (
          <Loader />
        ) : initialData ? (
          "Update Budget Allocation"
        ) : (
          "Allocate Budget"
        )}
      </Button>
    </form>
  )
}

export default BudgetAllocationForm
