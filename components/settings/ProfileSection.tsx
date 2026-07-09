"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { User as ProfileUser } from "@/lib/types/user.types"
import { CalendarDays, Mail, Pencil, User } from "lucide-react"
import { SectionError } from "../common/Error/SectionError"
import { formatDate } from "@/lib/utils/date"


interface ProfileSectionProps {
  user?: ProfileUser
}

const ProfileSection = ({ user }: ProfileSectionProps) => {
  if (!user) {
    return (
      <SectionError
        title="Profile"
        message="Unable to load profile information."
      />
    )
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between space-y-0">
        <div className="space-y-1">
          <CardTitle className="flex items-center gap-2">
            <User className="size-5 text-primary" />
            Profile
          </CardTitle>

          <CardDescription>
            Manage your personal account information.
          </CardDescription>
        </div>

        <Button variant="outline">
          <Pencil className="mr-2 size-4" />
          Edit Profile
        </Button>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">
              Full Name
            </p>

            <div className="rounded-lg border bg-muted/30 px-4 py-3 font-medium">
              {user.name}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">
              Email Address
            </p>

            <div className="flex items-center gap-2 rounded-lg border bg-muted/30 px-4 py-3">
              <Mail className="size-4 text-muted-foreground" />
              <span>{user.email}</span>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">
              Preferred Currency
            </p>

            <Badge variant="secondary" className="rounded-md px-3 py-1 text-sm">
              {user.currency}
            </Badge>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">
              Member Since
            </p>

            <div className="flex items-center gap-2 rounded-lg border bg-muted/30 px-4 py-3">
              <CalendarDays className="size-4 text-muted-foreground" />
              <span>{formatDate(user.createdAt)}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default ProfileSection
