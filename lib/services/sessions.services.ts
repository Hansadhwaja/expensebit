"use server"

import connectDB from "../db"
import Session, { ISession } from "../models/Session.model"
import { SessionType } from "../types/session.types"

export type SessionLean = ISession & { _id: string }

export async function getUserSessionsService(
  userId: string
): Promise<SessionType[]> {
  try {
    await connectDB()
    const sessions = await Session.find({ userId })
      .sort({ lastActivity: -1 })
      .lean<SessionLean[]>()

    if (!sessions) {
      throw new Error("Sessions not found")
    }
    return sessions.map((session) => ({
      ...session,
      _id: session._id.toString(),
      userId: session.userId.toString(),
    }))
  } catch (error) {
    console.log("[GET_USER_SESSIONS_SERVICE]", error)
    throw new Error(
      error instanceof Error
        ? error.message
        : "Error fetching current user's session"
    )
  }
}

export async function logoutOtherSessionsService({
  userId,
  sessionId,
}: {
  userId: string
  sessionId: string
}) {
  await connectDB()

  await Session.deleteMany({
    userId,
    sessionId: { $ne: sessionId },
  })
}

export async function deleteSessionService({
  userId,
  sessionId,
}: {
  userId: string
  sessionId: string
}) {
  await connectDB()
  const session = await Session.findOneAndDelete({
    userId,
    sessionId,
  })

  if (!session) {
    throw new Error("Session not found")
  }
}
