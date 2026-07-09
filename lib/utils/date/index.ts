import { format, formatDistanceToNow } from "date-fns"

export const formatDate = (date: Date | string) => {
  return format(new Date(date), "dd MMM yyyy")
}

export const formatDateTime = (date: Date | string) => {
  return format(new Date(date), "dd MMM yyyy, hh:mm a")
}

export const formatTime = (date: Date | string) => {
  return format(new Date(date), "hh:mm a")
}

export const formatRelativeTime = (date: Date | string) => {
  return formatDistanceToNow(new Date(date), {
    addSuffix: true,
  })
}