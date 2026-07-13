"use client"

import { useTransition } from "react"
import { LogOut, MonitorSmartphone } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import SessionCard from "./SessionCard"
import { SectionError } from "../common/Error/SectionError"
import Loader from "@/components/common/Loader/Loader"

import { Session } from "@/lib/types/session.types"
import { logoutOtherSessionsAction } from "@/lib/actions/sessions.actions"
interface SessionsSectionProps {
  sessions?: Session[] | null
}

const SessionsSection = ({ sessions }: SessionsSectionProps) => {
  const [isPending, startTransition] = useTransition()

  if (!sessions) {
    return <SectionError title="Active Sessions" />
  }

  const handleLogoutOtherDevices = () => {
    startTransition(async () => {
      try {
        const response = await logoutOtherSessionsAction()

        if (!response.success) {
          toast.error(response.message)
          return
        }

        toast.success(response.message)
      } catch (error) {
        console.log(error)
        toast.error("Error while logging out other devices")
      }
    })
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between">
        <div className="space-y-1">
          <CardTitle className="flex items-center gap-2">
            <MonitorSmartphone className="size-5 text-primary" />
            Active Sessions
          </CardTitle>

          <CardDescription>
            Manage devices currently signed in to your account.
          </CardDescription>
        </div>

        <Button
          variant="destructive"
          size="sm"
          disabled={isPending || sessions.length <= 1}
          onClick={handleLogoutOtherDevices}
        >
          {isPending ? (
            <Loader />
          ) : (
            <>
              <LogOut className="mr-2 size-4" />
              Logout Other Devices
            </>
          )}
        </Button>
      </CardHeader>

      <CardContent className="space-y-4">
        {sessions.length === 0 ? (
          <div className="flex h-28 items-center justify-center rounded-lg border border-dashed">
            <p className="text-sm text-muted-foreground">
              No active sessions found.
            </p>
          </div>
        ) : (
          sessions.map((session) => (
            <SessionCard key={session._id} session={session} />
          ))
        )}
      </CardContent>
    </Card>
  )
}

export default SessionsSection
