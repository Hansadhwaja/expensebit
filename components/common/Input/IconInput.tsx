import { Input } from "@/components/ui/input"
import { LucideIcon } from "lucide-react"

interface Props {
  Icon: LucideIcon
  type?: React.HTMLInputTypeAttribute
  placeholder?: string
  value?: string | number
  defaultValue?: string | number
  onChange: (v: string) => void
}

const IconInput = ({
  Icon,
  type = "text",
  placeholder = "Search expenses...",
  value,
  defaultValue,
  onChange,
}: Props) => {
  return (
    <div className="relative">
      <Icon
        size={16}
        className="absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground"
      />

      <Input
        type={type}
        placeholder={placeholder}
        className="rounded-xl pl-9"
        value={value}
        defaultValue={defaultValue}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}

export default IconInput
