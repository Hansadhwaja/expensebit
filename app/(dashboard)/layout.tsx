import DashboardShell from "@/components/dashboard/DashboardShell"
import { requireUser } from "@/lib/utils/auth/auth"
import { ReactNode } from "react"

const DashboardLayout = async ({ children }: { children: ReactNode }) => {
  const user = await requireUser()

  return (
    <DashboardShell userName={user.name ?? "User"}>{children}</DashboardShell>
  )
}

export default DashboardLayout
