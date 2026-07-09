"use server"

import { getUserSessionsService } from "../services/sessions.services"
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
      message: "Error while fetching current user's sessions",
    }
  }
}
