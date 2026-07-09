import {
  ForgotPasswordFormValues,
  forgotPasswordSchema,
  LoginFormValues,
  loginSchema,
  ResetPasswordFormValues,
  resetPasswordSchema,
  SignupFormValues,
  signupSchema,
} from "../schemas/auth.schemas"

export function validateSignUpData(data: SignupFormValues) {
  return signupSchema.safeParse(data)
}

export function validateLoginData(data: LoginFormValues) {
  return loginSchema.safeParse(data)
}

export function validateForgotPasswordData(data: ForgotPasswordFormValues) {
  return forgotPasswordSchema.safeParse(data)
}

export function validateRestPasswordData(data: ResetPasswordFormValues) {
  return resetPasswordSchema.safeParse(data)
}
