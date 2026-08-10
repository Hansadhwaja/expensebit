import mongoose, { Schema, Document, Model } from "mongoose"
import { PaymentMethod } from "../types/expense.types"
import { RecurringFrequency } from "../types/recurringExpense.types"

export interface IRecurringExpense extends Document {
  userId: mongoose.Types.ObjectId

  title: string
  amount: number
  category: mongoose.Types.ObjectId
  paymentMethod: PaymentMethod
  note?: string

  frequency: RecurringFrequency
  startDate: Date
  nextOccurrence: Date

  isActive: boolean

  createdAt: Date
  updatedAt: Date
}

const recurringExpenseSchema = new Schema<IRecurringExpense>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    amount: {
      type: Number,
      required: true,
      min: 0,
    },

    category: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },

    paymentMethod: {
      type: String,
      required: true,
      enum: ["cash", "upi", "card", "bank", "other"],
    },

    note: {
      type: String,
      trim: true,
    },

    frequency: {
      type: String,
      enum: ["day", "week", "month", "year"],
      required: true,
    },

    startDate: {
      type: Date,
      required: true,
    },

    nextOccurrence: {
      type: Date,
      required: true,
      index: true,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
)

const RecurringExpense: Model<IRecurringExpense> =
  mongoose.models.RecurringExpense ||
  mongoose.model<IRecurringExpense>("RecurringExpense", recurringExpenseSchema)

export default RecurringExpense
