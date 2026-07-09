"use server"

import {
  ForgotPasswordFormValues,
  LoginFormValues,
  ResetPasswordFormValues,
  SignupFormValues,
} from "../schemas/auth.schemas"
import {
  forgotPasswordService,
  loginService,
  logoutService,
  resetPasswordService,
  signupService,
} from "../services/auth.services"
import { ActionResponse } from "../types"
import {
  getSessionId,
  removeSessionId,
  setSessionId,
} from "../utils/auth/cookies"
import { getRequestMetadata } from "../utils/auth/request"
import {
  validateForgotPasswordData,
  validateLoginData,
  validateRestPasswordData,
  validateSignUpData,
} from "../validators/auth.validators"

export async function signupAction(
  data: SignupFormValues
): Promise<ActionResponse<void>> {
  try {
    const validatedData = validateSignUpData(data)

    if (!validatedData.success) {
      return {
        success: false,
        message:
          validatedData.error.issues[0].message ?? "Invalid Sign Up Form Data",
      }
    }

    await signupService(validatedData.data)

    return {
      success: true,
      message: "Signed Up Successfully",
    }
  } catch (error) {
    console.log("[SIGNUP_ACTION]", error)
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Error while signing up",
    }
  }
}

export async function loginAction(
  data: LoginFormValues
): Promise<ActionResponse<void>> {
  try {
    const validatedData = validateLoginData(data)

    if (!validatedData.success) {
      return {
        success: false,
        message:
          validatedData.error.issues[0].message ?? "Invalid Login Form Data",
      }
    }

    const metadata = await getRequestMetadata()
    const session = await loginService(validatedData.data, metadata)

    await setSessionId(session.sessionId, session.expiresAt)

    return {
      success: true,
      message: "Logged In Successfully",
    }
  } catch (error) {
    console.log("[LOGIN_ACTION]", error)
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Error while logging in",
    }
  }
}

export async function logoutAction(): Promise<ActionResponse<void>> {
  try {
    const sessionId = await getSessionId()

    if (!sessionId) {
      return {
        success: true,
        message: "Already logged out",
      }
    }

    await logoutService(sessionId)
    await removeSessionId()
    return {
      success: true,
      message: "Logged Out Successfully",
    }
  } catch (error) {
    console.log("[LOGOUT_ACTION]", error)
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Error while logging out",
    }
  }
}

export async function forgotPasswordAction(
  data: ForgotPasswordFormValues
): Promise<ActionResponse<void>> {
  try {
    const validatedData = validateForgotPasswordData(data)

    if (!validatedData.success) {
      return {
        success: false,
        message: validatedData?.error?.issues[0].message ?? "Invalid Form Data",
      }
    }
    await forgotPasswordService(validatedData.data)
    return {
      success: true,
      message: "If an account exists, we've sent a password reset link.",
    }
  } catch (error) {
    console.log("[FORGOT_PASSWORD_ACTION]", error)
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to process your password reset request.",
    }
  }
}

export async function resetPasswordAction({
  data,
  token,
}: {
  data: ResetPasswordFormValues
  token: string
}): Promise<ActionResponse<void>> {
  try {
    const validatedData = validateRestPasswordData(data)

    if (!validatedData.success) {
      return {
        success: false,
        message: validatedData?.error?.issues[0].message ?? "Invalid Form Data",
      }
    }
    await resetPasswordService({
      data: validatedData.data,
      token,
    })

    return {
      success:true,
      message:"Password Reset Successfully"
    }
  } catch (error) {
    console.log("[RESET_PASSWORD_ACTION]", error)
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Error while resetting your password.",
    }
  }
}
