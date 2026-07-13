import {
  ChangePasswordFormValues,
  changePasswordSchema,
  ProfileFormValues,
  profileSchema,
} from "../schemas/user.schemas"

export function validateProfile(data: ProfileFormValues) {
  return profileSchema.safeParse(data)
}

export function validateChangePasswordData(data: ChangePasswordFormValues) {
  return changePasswordSchema.safeParse(data)
}
