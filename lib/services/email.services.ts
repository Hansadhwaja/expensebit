import { resend } from "../utils/email/resend"
import ResetPasswordEmail from "../utils/email/templates/reset-password"

export async function sendPasswordResetEmail(email: string, resetLink: string) {
  await resend.emails.send({
    from: process.env.EMAIL_FROM!,
    to: email,
    subject: "Reset your password",
    react: ResetPasswordEmail({
      resetLink,
    }),
  })
}
