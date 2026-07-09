export type Session = {
  _id: string
  sessionId: string
  device: string
  browser: string
  os: string
  ipAddress: string
  createdAt: Date
  lastActivity: Date
  isCurrent: boolean
}

export type SessionType = {
  _id: string
  sessionId: string
  userAgent?: string
  ipAddress: string
  createdAt: Date
  lastActivity: Date
}
