import { processRecurringExpensesService } from "@/lib/services/recurringExpense.services"
import { NextResponse } from "next/server"

export async function GET(request: Request) {
  try {
    const authHeader = request.headers.get("authorization")

    if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 401 }
      )
    }

    const result = await processRecurringExpensesService()

    return NextResponse.json({
      success: true,
      message: "Recurring expenses processed successfully",
      ...result,
    })
  } catch (error) {
    console.error("[CRON_RECURRING_EXPENSES]", error)

    return NextResponse.json(
      {
        success: false,
        message: "Failed to process recurring expenses",
      },
      { status: 500 }
    )
  }
}
