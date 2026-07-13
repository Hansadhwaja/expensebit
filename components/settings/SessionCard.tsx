"use client"

import { useTransition } from "react"
import { toast } from "sonner"

import { Session } from "@/lib/types/session.types"

import { Badge } from "../ui/badge"
import { Button } from "../ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card"

import Loader from "@/components/common/Loader/Loader"

import {
  CalendarDays,
  Clock3,
  Laptop,
  LogOut,
  MapPin,
  ShieldCheck,
} from "lucide-react"

import { formatDateTime, formatRelativeTime } from "@/lib/utils/date"
import { deleteSessionAction } from "@/lib/actions/sessions.actions"

interface Props {
  session: Session
}

const SessionCard = ({ session }: Props) => {
  const [isPending, startTransition] = useTransition()

  const handleLogout = () => {
    startTransition(async () => {
      try {
        const response = await deleteSessionAction(session.sessionId)

        if (!response.success) {
          toast.error(response.message)
          return
        }

        toast.success(response.message)
      } catch (error) {
        console.log(error)
        toast.error("Error while logging out session")
      }
    })
  }

  return (
    <Card className="transition-shadow hover:shadow-sm">
      <CardHeader className="flex flex-row items-start justify-between space-y-0">
        <div className="flex items-center gap-4">
          <div className="rounded-lg bg-primary/10 p-3">
            <Laptop className="size-5 text-primary" />
          </div>

          <div className="space-y-1">
            <CardTitle className="text-base">
              {session.browser} • {session.os}
            </CardTitle>

            <CardDescription>{session.device}</CardDescription>
          </div>
        </div>

        {session.isCurrent ? (
          <Badge>
            <ShieldCheck className="mr-1 size-3" />
            Current Session
          </Badge>
        ) : (
          <Button
            variant="outline"
            size="sm"
            disabled={isPending}
            onClick={handleLogout}
          >
            {isPending ? (
              <Loader />
            ) : (
              <>
                <LogOut className="mr-2 size-4" />
                Logout
              </>
            )}
          </Button>
        )}
      </CardHeader>

      <CardContent>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 size-4 text-muted-foreground" />

            <div>
              <p className="text-sm font-medium">IP Address</p>
              <p className="text-sm text-muted-foreground">
                {session.ipAddress}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <CalendarDays className="mt-0.5 size-4 text-muted-foreground" />

            <div>
              <p className="text-sm font-medium">Signed In</p>
              <p className="text-sm text-muted-foreground">
                {formatDateTime(session.createdAt)}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock3 className="mt-0.5 size-4 text-muted-foreground" />

            <div>
              <p className="text-sm font-medium">Last Activity</p>
              <p className="text-sm text-muted-foreground">
                {formatRelativeTime(session.lastActivity)}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default SessionCard
