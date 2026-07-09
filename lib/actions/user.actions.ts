"use server"

import { getCurrentUserService } from "../services/user.services"
import { ActionResponse } from "../types"
import { User } from "../types/user.types"
import { requireUser } from "../utils/auth/auth"

export async function getCurrentUserAction(): Promise<
  ActionResponse<{ currentUser: User }>
> {
  try {
    const user = await requireUser()
    const userId = user._id
    const currentUser = await getCurrentUserService(userId)
    return {
      success: true,
      message: "Current User Fetched Successfully",
      data: { currentUser },
    }
  } catch (error) {
    console.log("[GET_CURRENT_USER_ACTION]", error)
    return {
      success: false,
      message: "Error while fetching current user",
    }
  }
}
