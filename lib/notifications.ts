export type NotificationType = "success" | "error" | "warning" | "info"

export interface Notification {
  id: string
  type: NotificationType
  title: string
  message: string
  timestamp: Date
  read: boolean
}

class NotificationManager {
  private listeners: ((notification: Notification) => void)[] = []
  private notifications: Notification[] = []

  subscribe(callback: (notification: Notification) => void) {
    this.listeners.push(callback)
    return () => {
      this.listeners = this.listeners.filter((listener) => listener !== callback)
    }
  }

  notify(type: NotificationType, title: string, message: string) {
    const notification: Notification = {
      id: `notif-${Date.now()}-${Math.random()}`,
      type,
      title,
      message,
      timestamp: new Date(),
      read: false,
    }

    this.notifications.unshift(notification)
    this.listeners.forEach((listener) => listener(notification))

    return notification
  }

  getAll(): Notification[] {
    return this.notifications
  }

  markAsRead(id: string) {
    const notification = this.notifications.find((n) => n.id === id)
    if (notification) {
      notification.read = true
    }
  }

  markAllAsRead() {
    this.notifications.forEach((n) => {
      n.read = false
    })
  }

  getUnreadCount(): number {
    return this.notifications.filter((n) => !n.read).length
  }
}

export const notificationManager = new NotificationManager()
