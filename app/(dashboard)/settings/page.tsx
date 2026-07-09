import PageHeader from "@/components/common/Header/PageHeader"
import ProfileSection from "@/components/settings/ProfileSection"
import SecuritySection from "@/components/settings/SecuritySection"
import SessionsSection from "@/components/settings/SessionsSection"
import { getUserSessionsAction } from "@/lib/actions/sessions.actions"
import { getCurrentUserAction } from "@/lib/actions/user.actions"

const SettingsPage = async () => {
  const [userRes, sessionRes] = await Promise.all([
    getCurrentUserAction(),
    getUserSessionsAction(),
  ])
  const currentUser = userRes?.data?.currentUser
  const sessions = sessionRes?.data?.sessions ?? []

  return (
    <div className="space-y-4">
      <PageHeader
        title="Settings"
        description="Manage your account, security, sessions, and application preferences."
      />
      <ProfileSection user={currentUser} />
      <SecuritySection />
      <SessionsSection sessions={sessions} />
    </div>
  )
}

export default SettingsPage
