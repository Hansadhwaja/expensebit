import { redirect } from "next/navigation"
import { getCurrentSession } from "./session"
import crypto from "crypto"

export const requireUser = async () => {
  const session = await getCurrentSession()

  if (!session) redirect("/login")

  const user = session?.user
  return user
}

export const requireGuest = async () => {
  const session = await getCurrentSession()
  if (session) redirect("/")
}

export const generateSecureToken = () => {
  return crypto.randomBytes(32).toString("hex")
}

export const hashToken = (token: string) => {
  return crypto.createHash("sha256").update(token).digest("hex")
}

export const calculateExpiryTime = (minutes = 15) => {
  const expiry = new Date()
  expiry.setMinutes(expiry.getMinutes() + minutes)
  return expiry
}
