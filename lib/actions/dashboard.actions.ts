"use server"

import { ActionResponse } from "../types"
import { DashboardSummary } from "../types/dashboard.types"
import { getDashboardSummaryService } from "../services/dashboard.services"
import { requireUser } from "../utils/auth/auth"

export async function getDashboardSummaryAction(): Promise<
  ActionResponse<{ summary: DashboardSummary }>
> {
  try {
    const user = await requireUser()
    const userId = user._id
    const summary = await getDashboardSummaryService(userId)

    return {
      success: true,
      message: "Dashboard Summary Fetched Successfully",
      data: { summary },
    }
  } catch (error) {
    console.log("[GET_DASHBOARD_SUMMARY_ACTION]", error)
    return {
      success: false,
      message: "Error while fetching dashboard summary",
    }
  }
}
