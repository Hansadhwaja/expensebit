import { Document, model, models, Schema, Types } from "mongoose"

export interface IBudget extends Document {
  limit: number
  month: number
  year: number
  userId: Types.ObjectId
  createdAt: Date
  updatedAt: Date
}

const budgetSchema = new Schema<IBudget>(
  {
    limit: {
      type: Number,
      required: true,
      min: 1,
    },
    month: {
      type: Number,
      required: true,
      min: 1,
      max: 12,
    },
    year: {
      type: Number,
      required: true,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
)

budgetSchema.index(
  {
    userId: 1,
    month: 1,
    year: 1,
  },
  {
    unique: true,
  }
)

const Budget = models.Budget || model<IBudget>("Budget", budgetSchema)

export default Budget
