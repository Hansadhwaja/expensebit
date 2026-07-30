import { Document, model, models, Schema, Types } from "mongoose"

export interface IBudgetAllocation extends Document {
  budgetId: Types.ObjectId
  categoryId: Types.ObjectId
  limit: number
  createdAt: Date
  updatedAt: Date
}

const budgetAllocationSchema = new Schema<IBudgetAllocation>(
  {
    budgetId: {
      type: Schema.Types.ObjectId,
      ref: "Budget",
      required: true,
      index: true,
    },
    categoryId: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    limit: {
      type: Number,
      required: true,
      min: 1,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
)

budgetAllocationSchema.index(
  {
    budgetId: 1,
    categoryId: 1,
  },
  {
    unique: true,
  }
)

const BudgetAllocation =
  models.BudgetAllocation ||
  model<IBudgetAllocation>("BudgetAllocation", budgetAllocationSchema)

export default BudgetAllocation
