"use server"

import connectDB from "../db"
import PasswordResetToken from "../models/PasswordResetToken.model"
import Session from "../models/Session.model"
import User from "../models/User.model"
import {
  ForgotPasswordFormValues,
  LoginFormValues,
  ResetPasswordFormValues,
  SignupFormValues,
} from "../schemas/auth.schemas"
import {
  calculateExpiryTime,
  generateSecureToken,
  hashToken,
} from "../utils/auth/auth"
import { comparePassword, hashPassword } from "../utils/auth/password"
import { createSessionData } from "../utils/auth/session"
import { sendPasswordResetEmail } from "./email.services"

type LoginMetadata = {
  ipAddress: string
  userAgent: string
}

export async function signupService(data: SignupFormValues) {
  await connectDB()
  const existingUser = await User.findOne({ email: data.email })

  if (existingUser) {
    throw new Error("Email already exists")
  }

  const hashedPassword = await hashPassword(data.password)

  const newUser = {
    name: data.name,
    email: data.email,
    passwordHash: hashedPassword,
    currency: data.currency,
  }

  await User.create(newUser)
}

export async function loginService(
  data: LoginFormValues,
  metadata: LoginMetadata
): Promise<{
  sessionId: string
  expiresAt: Date
}> {
  await connectDB()
  const existingUser = await User.findOne({ email: data.email }).select(
    "+passwordHash"
  )

  if (!existingUser) {
    throw new Error("Invalid Credentials")
  }

  const isPasswordMatched = await comparePassword(
    data.password,
    existingUser.passwordHash
  )

  if (!isPasswordMatched) {
    throw new Error("Invalid Credentials")
  }

  const sessionData = createSessionData({
    userId: existingUser._id,
    ...metadata,
  })

  const session = await Session.create(sessionData)

  return {
    sessionId: session.sessionId,
    expiresAt: session.expiresAt,
  }
}

export async function logoutService(sessionId: string): Promise<void> {
  await connectDB()

  await Session.deleteOne({ sessionId })
}

export async function forgotPasswordService(data: ForgotPasswordFormValues) {
  await connectDB()

  //Check if email Exist
  const user = await User.findOne({ email: data.email })
  if (!user) return

  //Delete Previous Tokens
  await PasswordResetToken.deleteMany({
    userId: user._id,
  })

  //Generate secure token
  const token = generateSecureToken()

  //Hash Token
  const hashedToken = hashToken(token)

  //Store in DB (hash value of token)
  await PasswordResetToken.create({
    userId: user._id,
    tokenHash: hashedToken,
    expiresAt: calculateExpiryTime(
      Number(process.env.PASSWORD_RESET_EXPIRY_MINUTES ?? 15)
    ),
  })

  //Send email raw token
  const resetLink = `${process.env.NEXT_PUBLIC_APP_URL}/reset-password?token=${token}`
  await sendPasswordResetEmail(user.email, resetLink)
}

export async function resetPasswordService({
  data,
  token,
}: {
  data: ResetPasswordFormValues
  token: string
}) {
  await connectDB()

  //hash token
  const hashedToken = hashToken(token)

  //find password reset token with this hash token
  const existingResetToken = await PasswordResetToken.findOne({
    tokenHash: hashedToken,
    expiresAt: { $gt: new Date() },
  })

  //check token exists or not and check token expired or not
  if (!existingResetToken) {
    throw new Error("Invalid or expired reset link.")
  }

  //find user
  const requestedUser = await User.findById(existingResetToken.userId)

  if (!requestedUser) {
    throw new Error("User not found")
  }

  //hash new password
  const hashedPassword = await hashPassword(data.password)

  //update user password
  requestedUser.passwordHash = hashedPassword
  await requestedUser.save()

  //Delete all sessions
  await Session.deleteMany({ userId: requestedUser._id })

  //Delete Password reset token
  await PasswordResetToken.findByIdAndDelete(existingResetToken._id)
}
