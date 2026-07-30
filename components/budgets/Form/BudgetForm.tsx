"use client"

import { useMemo } from "react"
import { ControllerRenderProps, Path, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { CalendarDays, IndianRupee, Wallet } from "lucide-react"

import { BudgetFormValues, budgetSchema } from "@/lib/schemas/budget.schemas"

import { FormField } from "@/components/common/Form/FormField"
import Loader from "@/components/common/Loader/Loader"

import { Button } from "@/components/ui/button"
import IconInput from "@/components/common/Input/IconInput"
import { QUICK_AMOUNTS } from "@/constants"
import { formatCurrency } from "@/lib/utils"

type BudgetField = {
  name: Path<BudgetFormValues>
  label: string
  render: (
    field: ControllerRenderProps<BudgetFormValues, Path<BudgetFormValues>>
  ) => React.ReactNode
}

type FieldGroup = {
  className?: string
  fields: BudgetField[]
}

interface Props {
  onSubmit: (values: BudgetFormValues) => void
  isLoading: boolean
  initialData?: BudgetFormValues
}

const BudgetForm = ({ onSubmit, isLoading, initialData }: Props) => {
  const currentMonth = new Intl.DateTimeFormat("en-IN", {
    month: "long",
    year: "numeric",
  }).format(new Date())

  const form = useForm<BudgetFormValues>({
    resolver: zodResolver(budgetSchema),
    mode: "onChange",
    defaultValues: {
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

  const onFormSubmit = async (values: BudgetFormValues) => {
    try {
      await onSubmit(values)
      reset()
    } catch (error) {
      console.log(error)
    }
  }

  const fieldGroups: FieldGroup[] = useMemo(() => {
    return [
      {
        fields: [
          {
            name: "limit",
            label: "Monthly Budget",
            render: (field) => (
              <div className="space-y-3">
                <IconInput
                  Icon={IndianRupee}
                  type="number"
                  value={field.value || ""}
                  placeholder="Enter monthly budget"
                  onChange={(value) => field.onChange(Number(value))}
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
  }, [budgetLimit, setValue])

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-5">
      <div className="flex items-start gap-3 rounded-lg border bg-muted/50 p-4">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
          <Wallet className="size-5 text-primary" />
        </div>

        <div className="space-y-1">
          <p className="font-medium">Set your monthly spending limit</p>

          <p className="text-sm text-muted-foreground">
            This budget helps you track and control your overall expenses.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <CalendarDays className="size-4" />
        Budget for{" "}
        <span className="font-medium text-foreground">{currentMonth}</span>
      </div>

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
          "Update Budget"
        ) : (
          "Set Monthly Budget"
        )}
      </Button>
    </form>
  )
}

export default BudgetForm
