"use server"

import connectDB from "../db"
import Session from "../models/Session.model"
import User, { IUser } from "../models/User.model"
import {
  ChangePasswordFormValues,
  ProfileFormValues,
} from "../schemas/user.schemas"
import { comparePassword, hashPassword } from "../utils/auth/password"

export type UserLean = IUser & { _id: string }

export async function getCurrentUserService(userId: string) {
  try {
    await connectDB()
    const user = await User.findById(userId).lean<UserLean>()
    if (!user) {
      throw new Error("User not found")
    }
    return {
      _id: user?._id.toString(),
      name: user?.name,
      email: user?.email,
      currency: user?.currency,
      createdAt: user?.createdAt,
    }
  } catch (error) {
    console.log("[GET_CURRENT_USER_SERVICE]", error)
    throw new Error(
      error instanceof Error ? error.message : "Error fetching current user"
    )
  }
}

export async function editUserDetailsService({
  userId,
  data,
}: {
  userId: string
  data: ProfileFormValues
}) {
  await connectDB()

  const updatedUser = await User.findByIdAndUpdate(
    userId,
    {
      $set: {
        name: data.name,
        currency: data.currency,
      },
    },
    {
      returnDocument: "after",
      runValidators: true,
    }
  )

  if (!updatedUser) {
    throw new Error("User not found")
  }
}

export async function changePasswordService({
  userId,
  data,
}: {
  userId: string
  data: ChangePasswordFormValues
}) {
  await connectDB()

  //find user by userId
  const user = await User.findById(userId).select("+passwordHash")

  if (!user) {
    throw new Error("User not found")
  }

  //compare existing password
  const isPasswordMatch = await comparePassword(
    data.currentPassword,
    user.passwordHash
  )

  if (!isPasswordMatch) {
    throw new Error("Current password is incorrect")
  }

  //hash new Password
  const hashedPassword = await hashPassword(data.newPassword)

  //save hashed password
  user.passwordHash = hashedPassword
  await user.save()

  //delete all sessions
  await Session.deleteMany({ userId })
}
