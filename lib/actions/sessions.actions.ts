"use server"

import { revalidatePath } from "next/cache"
import {
  deleteSessionService,
  getUserSessionsService,
  logoutOtherSessionsService,
} from "../services/sessions.services"
import { ActionResponse } from "../types"
import { Session } from "../types/session.types"
import { requireUser } from "../utils/auth/auth"
import { getCurrentSession, parseUserAgent } from "../utils/auth/session"

export async function getUserSessionsAction(): Promise<
  ActionResponse<{ sessions: Session[] }>
> {
  try {
    const user = await requireUser()
    const userId = user._id
    const session = await getCurrentSession()
    const sessionId = session?.sessionId

    if (!sessionId) {
      return {
        success: false,
        message: "Current session not found",
      }
    }

    const allSessions = await getUserSessionsService(userId)

    const sessions = allSessions.map((session) => {
      const result = parseUserAgent(session?.userAgent)
      return {
        ...session,
        browser:
          `${result?.browser.name} ${result?.browser.version ?? ""}`.trim(),

        os: `${result?.os.name} ${result?.os.version ?? ""}`.trim(),

        device: result?.device.type ?? "Desktop",
        isCurrent: session.sessionId === sessionId,
      }
    })
    return {
      success: true,
      message: "Sessions fetched successfully",
      data: { sessions },
    }
  } catch (error) {
    console.log("[GET_USER_SESSIONS_ACTION]", error)
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Error while fetching current user's sessions",
    }
  }
}

export async function logoutOtherSessionsAction(): Promise<
  ActionResponse<void>
> {
  try {
    const user = await requireUser()
    const userId = user._id
    const session = await getCurrentSession()
    const sessionId = session?.sessionId

    if (!sessionId) {
      return {
        success: false,
        message: "Current session not found",
      }
    }

    await logoutOtherSessionsService({ userId, sessionId })
    revalidatePath("/settings")
    return {
      success: true,
      message: "Logged out from other devices successfully",
    }
  } catch (error) {
    console.log("[LOGOUT_OTHER_SESSIONS_ACTION]", error)
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Error while logging out other sessions",
    }
  }
}

export async function deleteSessionAction(
  sessionId: string
): Promise<ActionResponse<void>> {
  try {
    const user = await requireUser()
    const userId = user._id
    const currentSession = await getCurrentSession()

    if (!currentSession) {
      return {
        success: false,
        message: "Current session not found",
      }
    }

    if (currentSession.sessionId === sessionId) {
      return {
        success: false,
        message: "You can not delete your current session",
      }
    }

    await deleteSessionService({ userId, sessionId })
    revalidatePath("/settings")
    return {
      success: true,
      message: "Session deleted successfully",
    }
  } catch (error) {
    console.log("[DELETE_SESSION_ACTION]", error)
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Error while deleting session",
    }
  }
}
