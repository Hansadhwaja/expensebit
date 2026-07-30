import { Badge } from "@/components/ui/badge"
import { categoryColors, categoryIcons } from "@/constants"
import { Category } from "@/lib/types/category.types"
import { cn } from "@/lib/utils"

export const CategoryBadge = ({ category }: { category: Category }) => {
  if (!category || typeof category === "string") return "-"

  const color = categoryColors.find((c) => c.value === category.color)
  const iconObj = categoryIcons.find((i) => i.value === category.icon)
  const Icon = iconObj?.icon

  return (
    <div className="flex items-center gap-1">
      <Badge className={cn("rounded-full", color?.class)}>
        {Icon && <Icon />}
      </Badge>
      <span className="max-w-30 truncate text-xs">{category.name}</span>
    </div>
  )
}
