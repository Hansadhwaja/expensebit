import { Document, model, models, Schema, Types } from "mongoose"
import { PaymentMethod } from "../types/expense.types"

export interface IExpense extends Document {
  title: string
  amount: number
  category: Types.ObjectId
  paymentMethod: PaymentMethod
  note?: string
  date: Date
  receiptImage?: string
  recurringExpenseId?: Types.ObjectId
  userId: Types.ObjectId
  createdAt: Date
  updatedAt: Date
}

const expenseSchema = new Schema<IExpense>(
  {
    title: {
      type: String,
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    category: {
      type: Types.ObjectId,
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
    },
    date: {
      type: Date,
      required: true,
      index: true,
    },
    receiptImage: {
      type: String,
    },
    recurringExpenseId: {
      type: Schema.Types.ObjectId,
      ref: "RecurringExpense",
      index: true,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
  },
  { timestamps: true, versionKey: false }
)

const Expense = models.Expense || model<IExpense>("Expense", expenseSchema)

export default Expense
