import { Schema, model, models, Types } from "mongoose"

export interface IPasswordResetToken {
  userId: Types.ObjectId
  tokenHash: string
  expiresAt: Date
  createdAt: Date
  updatedAt: Date
}

const passwordResetTokenSchema = new Schema<IPasswordResetToken>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    tokenHash: {
      type: String,
      required: true,
    },
    expiresAt: {
      type: Date,
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
)
const PasswordResetToken =
  models.PasswordResetToken ||
  model<IPasswordResetToken>("PasswordResetToken", passwordResetTokenSchema)

export default PasswordResetToken
