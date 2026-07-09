"use client"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { KeyRound, Pencil, ShieldCheck } from "lucide-react"

const SecuritySection = () => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between space-y-0">
        <div className="space-y-1">
          <CardTitle className="flex items-center gap-2">
            <ShieldCheck className="size-5 text-primary" />
            Security
          </CardTitle>

          <CardDescription>
            Manage your password and account security.
          </CardDescription>
        </div>

        <Button variant="outline">
          <Pencil className="mr-2 size-4" />
          Change Password
        </Button>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">
              Password
            </p>

            <div className="flex items-center gap-2 rounded-lg border bg-muted/30 px-4 py-3">
              <KeyRound className="size-4 text-muted-foreground" />
              <span className="tracking-[0.35em]">••••••••••••</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default SecuritySection
