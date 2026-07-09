"use server"

import connectDB from "../db"
import User, { IUser } from "../models/User.model"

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
