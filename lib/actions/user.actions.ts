"use server"

import { revalidatePath } from "next/cache"
import {
  ChangePasswordFormValues,
  ProfileFormValues,
} from "../schemas/user.schemas"
import {
  changePasswordService,
  editUserDetailsService,
  getCurrentUserService,
} from "../services/user.services"
import { ActionResponse } from "../types"
import { User } from "../types/user.types"
import { requireUser } from "../utils/auth/auth"
import {
  validateChangePasswordData,
  validateProfile,
} from "../validators/user.validators"
import { removeSessionId } from "../utils/auth/cookies"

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

export async function editUserDetailsAction(
  data: ProfileFormValues
): Promise<ActionResponse<void>> {
  try {
    const user = await requireUser()
    const userId = user._id
    const validatedData = validateProfile(data)

    if (!validatedData.success) {
      return {
        success: false,
        message: validatedData.error.issues[0]?.message ?? "Invalid form data",
      }
    }

    await editUserDetailsService({
      data: validatedData?.data,
      userId,
    })

    revalidatePath("/settings")
    return {
      success: true,
      message: "User Details Edited Successfully",
    }
  } catch (error) {
    console.log("[EDIT_USER_DETAILS_ACTION]", error)
    return {
      success: false,
      message: "Error while editing user details",
    }
  }
}

export async function changePasswordAction(
  data: ChangePasswordFormValues
): Promise<ActionResponse<void>> {
  try {
    const user = await requireUser()
    const userId = user._id
    const validatedData = validateChangePasswordData(data)

    if (!validatedData.success) {
      return {
        success: false,
        message: validatedData.error.issues[0]?.message ?? "Invalid form data",
      }
    }

    await changePasswordService({
      userId,
      data: validatedData.data,
    })

    await removeSessionId()

    return {
      success: true,
      message: "Password changed successfully",
    }
  } catch (error) {
    console.log("[CHANGE_PASSWORD_ACTION]", error)
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Error while changing user password",
    }
  }
}
