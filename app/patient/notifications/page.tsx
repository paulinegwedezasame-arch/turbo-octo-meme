"use client"
import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Heart,
  Bell,
  Calendar,
  Pill,
  MessageCircle,
  Settings,
  Trash2,
  CheckCircle,
  Info,
  Clock,
  User,
} from "lucide-react"
import { SmartBackButton } from "@/components/navigation/smart-back-button"

const notifications = [
  {
    id: 1,
    type: "appointment",
    title: "Upcoming Appointment Reminder",
    message: "You have an appointment with Dr. Sarah Wilson tomorrow at 2:30 PM",
    time: "2 hours ago",
    isRead: false,
    priority: "high",
    icon: Calendar,
    color: "text-blue-600 bg-blue-50",
  },
  {
    id: 2,
    type: "medication",
    title: "Medication Reminder",
    message: "Time to take your Lisinopril 10mg - Daily dose",
    time: "4 hours ago",
    isRead: false,
    priority: "medium",
    icon: Pill,
    color: "text-purple-600 bg-purple-50",
  },
  {
    id: 3,
    type: "message",
    title: "New Message from Dr. Michael Brown",
    message: "Your test results are ready. Please review them in your patient portal.",
    time: "6 hours ago",
    isRead: true,
    priority: "high",
    icon: MessageCircle,
    color: "text-green-600 bg-green-50",
  },
  {
    id: 4,
    type: "system",
    title: "Profile Update Required",
    message: "Please complete your medical history to improve your care experience",
    time: "1 day ago",
    isRead: false,
    priority: "low",
    icon: User,
    color: "text-orange-600 bg-orange-50",
  },
  {
    id: 5,
    type: "appointment",
    title: "Appointment Confirmed",
    message: "Your appointment with Dr. Jennifer Lee has been confirmed for Dec 15, 2024",
    time: "2 days ago",
    isRead: true,
    priority: "medium",
    icon: CheckCircle,
    color: "text-green-600 bg-green-50",
  },
  {
    id: 6,
    type: "medication",
    title: "Prescription Refill Available",
    message: "Your Metformin prescription is ready for refill. Only 8 pills remaining.",
    time: "3 days ago",
    isRead: false,
    priority: "high",
    icon: Pill,
    color: "text-red-600 bg-red-50",
  },
  {
    id: 7,
    type: "system",
    title: "Health Tip",
    message: "Remember to stay hydrated! Aim for 8 glasses of water daily for optimal health.",
    time: "1 week ago",
    isRead: true,
    priority: "low",
    icon: Info,
    color: "text-blue-600 bg-blue-50",
  },
]

export default function PatientNotificationsPage() {
  const [notificationList, setNotificationList] = useState(notifications)
  const [activeTab, setActiveTab] = useState("all")

  const unreadCount = notificationList.filter((n) => !n.isRead).length

  const markAsRead = (id: number) => {
    setNotificationList((prev) =>
      prev.map((notification) => (notification.id === id ? { ...notification, isRead: true } : notification)),
    )
  }

  const markAllAsRead = () => {
    setNotificationList((prev) => prev.map((notification) => ({ ...notification, isRead: true })))
  }

  const deleteNotification = (id: number) => {
    setNotificationList((prev) => prev.filter((notification) => notification.id !== id))
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getFilteredNotifications = () => {
    switch (activeTab) {
      case "unread":
        return notificationList.filter((n) => !n.isRead)
      case "appointments":
        return notificationList.filter((n) => n.type === "appointment")
      case "medications":
        return notificationList.filter((n) => n.type === "medication")
      case "messages":
        return notificationList.filter((n) => n.type === "message")
      default:
        return notificationList
    }
  }

  const filteredNotifications = getFilteredNotifications()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <SmartBackButton className="text-green-600 hover:text-green-700 mr-4" />
              <span className="ml-2 text-lg sm:text-xl font-bold text-gray-900">Notifications</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900 flex items-center">
                <Bell className="h-5 w-5 sm:h-6 sm:w-6 mr-2" />
                Notifications
                {unreadCount > 0 && <Badge className="ml-2 bg-red-500 text-white text-xs">{unreadCount} unread</Badge>}
              </h1>
              <p className="text-sm sm:text-base text-gray-600">Stay updated with your health information and appointments</p>
            </div>
            {unreadCount > 0 && (
              <Button
                onClick={markAllAsRead}
                variant="outline"
                size="sm"
                className="text-green-600 hover:text-green-700 bg-transparent self-start sm:self-auto"
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Mark all as read</span>
                <span className="sm:hidden">Mark read</span>
              </Button>
            )}
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-5 gap-1">
            <TabsTrigger value="all" className="text-xs sm:text-sm">All</TabsTrigger>
            <TabsTrigger value="unread" className="text-xs sm:text-sm">Unread{unreadCount > 0 && ` (${unreadCount})`}</TabsTrigger>
            <TabsTrigger value="appointments" className="text-xs sm:text-sm col-span-1 sm:col-span-1">Appts</TabsTrigger>
            <TabsTrigger value="medications" className="text-xs sm:text-sm">Meds</TabsTrigger>
            <TabsTrigger value="messages" className="text-xs sm:text-sm col-span-2 sm:col-span-1">Messages</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-6">
            <div className="space-y-4">
              {filteredNotifications.length === 0 ? (
                <Card className="border border-gray-200">
                  <CardContent className="p-8 text-center">
                    <Bell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No notifications</h3>
                    <p className="text-gray-600">
                      {activeTab === "unread"
                        ? "You're all caught up! No unread notifications."
                        : "No notifications in this category."}
                    </p>
                  </CardContent>
                </Card>
              ) : (
                filteredNotifications.map((notification) => (
                  <Card
                    key={notification.id}
                    className={`border transition-all hover:shadow-md ${
                      notification.isRead ? "border-gray-200 bg-white" : "border-green-200 bg-green-50"
                    }`}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center ${notification.color}`}
                        >
                          <notification.icon className="h-5 w-5" />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-2">
                            <h3
                              className={`font-medium ${notification.isRead ? "text-gray-900" : "text-gray-900 font-semibold"}`}
                            >
                              {notification.title}
                            </h3>
                            <div className="flex items-center space-x-2">
                              <Badge className={`text-xs ${getPriorityColor(notification.priority)}`}>
                                {notification.priority}
                              </Badge>
                              {!notification.isRead && <div className="w-2 h-2 bg-green-500 rounded-full"></div>}
                            </div>
                          </div>

                          <p className={`text-sm mb-3 ${notification.isRead ? "text-gray-600" : "text-gray-700"}`}>
                            {notification.message}
                          </p>

                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0">
                            <div className="flex items-center text-xs text-gray-500">
                              <Clock className="h-3 w-3 mr-1" />
                              {notification.time}
                            </div>

                            <div className="flex items-center space-x-2">
                              {!notification.isRead && (
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => markAsRead(notification.id)}
                                  className="text-green-600 hover:text-green-700 h-8 px-3 text-xs"
                                >
                                  <CheckCircle className="h-3 w-3 mr-1" />
                                  <span className="hidden sm:inline">Mark as read</span>
                                  <span className="sm:hidden">Read</span>
                                </Button>
                              )}
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => deleteNotification(notification.id)}
                                className="text-red-600 hover:text-red-700 h-8 px-3 text-xs"
                              >
                                <Trash2 className="h-3 w-3 mr-1" />
                                <span className="hidden sm:inline">Delete</span>
                                <span className="sm:hidden">Del</span>
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>
        </Tabs>

      </div>
    </div>
  )
}
