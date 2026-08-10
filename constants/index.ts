import { Currency } from "@/lib/types/auth.types"
import { PaymentMethod } from "@/lib/types/expense.types"
import {
  LayoutDashboard,
  Receipt,
  Tags,
  Wallet,
  ChartColumn,
  Repeat,
  FileText,
  Settings,
  Utensils,
  Car,
  ShoppingBag,
  Home,
  HeartPulse,
  GraduationCap,
  Smartphone,
  Briefcase,
  Film,
  Gift,
  CreditCard,
  Landmark,
  CircleEllipsis,
  ShoppingCart,
  Gamepad2,
  Banknote,
  Wifi,
  LucideIcon,
} from "lucide-react"

export const navLinks = [
  {
    label: "Dashboard",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    label: "Expenses",
    href: "/expenses",
    icon: Receipt,
  },
  {
    label: "Categories",
    href: "/categories",
    icon: Tags,
  },
  {
    label: "Budgets",
    href: "/budgets",
    icon: Wallet,
  },
  {
    label: "Analytics",
    href: "/analytics",
    icon: ChartColumn,
  },
  {
    label: "Recurring",
    href: "/recurring",
    icon: Repeat,
  },
  // {
  //   label: "Reports",
  //   href: "/reports",
  //   icon: FileText,
  // },
  {
    label: "Settings",
    href: "/settings",
    icon: Settings,
  },
]

export const paymentMethods: {
  label: string
  value: PaymentMethod
  icon: LucideIcon
}[] = [
  {
    label: "Cash",
    value: "cash",
    icon: Wallet,
  },
  {
    label: "UPI",
    value: "upi",
    icon: Smartphone,
  },
  {
    label: "Card",
    value: "card",
    icon: CreditCard,
  },
  {
    label: "Bank Transfer",
    value: "bank",
    icon: Landmark,
  },
  {
    label: "Other",
    value: "other",
    icon: CircleEllipsis,
  },
]

export const USER = {
  id: "123",
  name: "User",
}

export const categories = [
  {
    label: "Food & Dining",
    value: "food",
    icon: Utensils,
  },
  {
    label: "Travel",
    value: "travel",
    icon: Car,
  },
  {
    label: "Shopping",
    value: "shopping",
    icon: ShoppingBag,
  },
  {
    label: "Housing",
    value: "housing",
    icon: Home,
  },
  {
    label: "Bills & Utilities",
    value: "utilities",
    icon: Receipt,
  },
  {
    label: "Healthcare",
    value: "healthcare",
    icon: HeartPulse,
  },
  {
    label: "Education",
    value: "education",
    icon: GraduationCap,
  },
  {
    label: "Mobile & Internet",
    value: "internet",
    icon: Smartphone,
  },
  {
    label: "Business",
    value: "business",
    icon: Briefcase,
  },
  {
    label: "Entertainment",
    value: "entertainment",
    icon: Film,
  },
  {
    label: "Gifts & Donations",
    value: "gifts",
    icon: Gift,
  },
  {
    label: "Other",
    value: "other",
    icon: Wallet,
  },
]

export const categoryColors = [
  {
    value: "red",
    label: "Red",
    class: "bg-red-600",
  },
  {
    value: "blue",
    label: "Blue",
    class: "bg-blue-600",
  },
  {
    value: "green",
    label: "Green",
    class: "bg-green-600",
  },
  {
    value: "yellow",
    label: "Yellow",
    class: "bg-yellow-600",
  },
  {
    value: "purple",
    label: "Purple",
    class: "bg-purple-600",
  },
  {
    value: "pink",
    label: "Pink",
    class: "bg-pink-600",
  },
  {
    value: "orange",
    label: "Orange",
    class: "bg-orange-600",
  },
  {
    value: "gray",
    label: "Gray",
    class: "bg-gray-600",
  },
] as const

export const categoryIcons = [
  {
    value: "shopping",
    label: "Shopping",
    icon: ShoppingCart,
  },
  {
    value: "food",
    label: "Food",
    icon: Utensils,
  },
  {
    value: "transport",
    label: "Transport",
    icon: Car,
  },
  {
    value: "home",
    label: "Home",
    icon: Home,
  },
  {
    value: "business",
    label: "Business",
    icon: Briefcase,
  },
  {
    value: "health",
    label: "Health",
    icon: HeartPulse,
  },
  {
    value: "entertainment",
    label: "Entertainment",
    icon: Gamepad2,
  },
  {
    value: "education",
    label: "Education",
    icon: GraduationCap,
  },
  {
    value: "finance",
    label: "Finance",
    icon: Banknote,
  },
  {
    value: "internet",
    label: "Internet",
    icon: Wifi,
  },
] as const

export const sortOptions = [
  {
    label: "Latest First",
    value: "latest",
  },
  {
    label: "Oldest First",
    value: "oldest",
  },
  {
    label: "Amount High → Low",
    value: "amount_desc",
  },
  {
    label: "Amount Low → High",
    value: "amount_asc",
  },
] as const

export const groupByOptions = [
  {
    label: "Day",
    value: "day",
  },
  {
    label: "Week",
    value: "week",
  },
  {
    label: "Month",
    value: "month",
  },
] as const

export const PERIODS = [
  {
    label: "Today",
    value: "today",
  },
  {
    label: "Yesterday",
    value: "yesterday",
  },
  {
    label: "Last 7 Days",
    value: "7d",
  },
  {
    label: "Last 30 Days",
    value: "30d",
  },
  {
    label: "This Month",
    value: "month",
  },
  {
    label: "This Year",
    value: "year",
  },
]

export const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
]

export const WeekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

export const currenciesOptions = [
  {
    label: "🇮🇳 INR",
    value: "INR",
  },
  {
    label: "🇺🇸 USD",
    value: "USD",
  },
  {
    label: "🇪🇺 EUR",
    value: "EUR",
  },
  {
    label: "🇦🇪 AED",
    value: "AED",
  },
]

export const CURRENCIES = currenciesOptions.map(
  (currency) => currency.value
) as [Currency, ...Currency[]]

export const QUICK_AMOUNTS = [1000, 5000, 10000, 15000, 20000]

export const frequencyList = [
  {
    label: "Daily",
    value: "day",
  },
  {
    label: "Weekly",
    value: "week",
  },
  {
    label: "Monthly",
    value: "month",
  },
  {
    label: "Yearly",
    value: "year",
  },
]
