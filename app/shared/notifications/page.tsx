"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useAuthStore } from "@/lib/store"
import { 
  ArrowLeft, 
  Bell, 
  BellRing, 
  CheckCircle, 
  Clock, 
  AlertTriangle,
  Calendar,
  FileText,
  MessageCircle,
  Heart,
  Stethoscope,
  FlaskConical,
  Settings,
  User,
  Filter,
  MoreVertical
} from "lucide-react"

// Mock notification data
const mockNotifications = [
  {
    id: "1",
    title: "Appointment Reminder",
    message: "You have an upcoming appointment with Dr. Sarah Wilson tomorrow at 10:00 AM",
    recipientRole: "Patient",
    status: "unread",
    createdAt: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
    type: "appointment",
    avatar: "/placeholder.svg?height=40&width=40&text=SW"
  },
  {
    id: "2", 
    title: "New Patient Registration",
    message: "New patient John Doe has registered and requested an appointment",
    recipientRole: "Doctor",
    status: "unread",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
    type: "patient",
    avatar: "/placeholder.svg?height=40&width=40&text=JD"
  },
  {
    id: "3",
    title: "Lab Results Ready",
    message: "Blood test results for patient Michael Chen are now available",
    recipientRole: "Lab",
    status: "read",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 4), // 4 hours ago
    type: "results",
    avatar: "/placeholder.svg?height=40&width=40&text=MC"
  },
  {
    id: "4",
    title: "System Maintenance",
    message: "Scheduled system maintenance will occur tonight from 2:00 AM - 4:00 AM",
    recipientRole: "Admin",
    status: "read",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 6), // 6 hours ago
    type: "system",
    avatar: "/placeholder.svg?height=40&width=40&text=SYS"
  },
  {
    id: "5",
    title: "Prescription Update",
    message: "Your prescription for Lisinopril has been renewed by Dr. Sarah Wilson",
    recipientRole: "Patient",
    status: "unread",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 8), // 8 hours ago
    type: "prescription",
    avatar: "/placeholder.svg?height=40&width=40&text=SW"
  },
  {
    id: "6",
    title: "Consultation Request",
    message: "Patient Emma Rodriguez has requested an urgent consultation",
    recipientRole: "Doctor",
    status: "read",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 12), // 12 hours ago
    type: "consultation",
    avatar: "/placeholder.svg?height=40&width=40&text=ER"
  },
  {
    id: "7",
    title: "Test Sample Received",
    message: "Blood sample for order #LAB-001 has been received and processing started",
    recipientRole: "Lab",
    status: "unread",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 18), // 18 hours ago
    type: "sample",
    avatar: "/placeholder.svg?height=40&width=40&text=LAB"
  },
  {
    id: "8",
    title: "User Account Review",
    message: "5 new user accounts pending approval for verification",
    recipientRole: "Admin",
    status: "unread",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
    type: "users",
    avatar: "/placeholder.svg?height=40&width=40&text=ADM"
  },
  {
    id: "9",
    title: "Payment Confirmation",
    message: "Payment of $150 for consultation with Dr. Michael Brown has been processed",
    recipientRole: "Patient",
    status: "read",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 36), // 1.5 days ago
    type: "payment",
    avatar: "/placeholder.svg?height=40&width=40&text=MB"
  },
  {
    id: "10",
    title: "Equipment Maintenance",
    message: "PCR machine maintenance completed successfully. Equipment is now online",
    recipientRole: "Lab",
    status: "read",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48), // 2 days ago
    type: "equipment",
    avatar: "/placeholder.svg?height=40&width=40&text=EQP"
  }
]

export default function NotificationsPage() {
  const { user } = useAuthStore()
  const [activeTab, setActiveTab] = useState("all")
  const [notifications, setNotifications] = useState(mockNotifications)
  
  // Get current user role and map it to notification role
  const getCurrentUserRole = () => {
    if (!user) return "patient" // default fallback
    switch (user.role) {
      case "practitioner":
        return "doctor"
      case "patient":
        return "patient"
      case "admin":
        return "admin"
      case "ancillary":
        return "lab"
      default:
        return "patient"
    }
  }
  
  const currentUserRole = getCurrentUserRole()
  
  // Filter notifications to only show those relevant to current user's role
  const userRelevantNotifications = useMemo(() => {
    return notifications.filter(notification => 
      notification.recipientRole.toLowerCase() === currentUserRole.toLowerCase()
    )
  }, [notifications, currentUserRole])

  // Get notification icon based on type
  const getNotificationIcon = (type: string, isRead: boolean) => {
    const iconClass = `h-5 w-5 ${isRead ? 'text-gray-400' : 'text-green-600'}`
    
    switch (type) {
      case 'appointment':
        return <Calendar className={iconClass} />
      case 'results':
      case 'sample':
        return <FlaskConical className={iconClass} />
      case 'consultation':
      case 'patient':
        return <Stethoscope className={iconClass} />
      case 'prescription':
        return <Heart className={iconClass} />
      case 'system':
      case 'equipment':
        return <Settings className={iconClass} />
      case 'users':
        return <User className={iconClass} />
      case 'payment':
        return <FileText className={iconClass} />
      default:
        return <Bell className={iconClass} />
    }
  }

  // Get role badge color
  const getRoleBadgeColor = (role: string) => {
    switch (role.toLowerCase()) {
      case 'patient':
        return 'bg-blue-100 text-blue-800'
      case 'doctor':
        return 'bg-green-100 text-green-800'
      case 'lab':
        return 'bg-purple-100 text-purple-800'
      case 'admin':
        return 'bg-orange-100 text-orange-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  // Filter notifications based on status (read/unread)
  const filteredNotifications = useMemo(() => {
    if (activeTab === "all") return userRelevantNotifications
    return userRelevantNotifications.filter(n => n.status === activeTab)
  }, [userRelevantNotifications, activeTab])

  // Get unread count
  const getUnreadCount = (status: string) => {
    if (status === "all") {
      return userRelevantNotifications.filter(n => n.status === "unread").length
    }
    return userRelevantNotifications.filter(n => n.status === status).length
  }

  // Mark notification as read/unread
  const toggleNotificationStatus = (id: string) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id 
          ? { ...notification, status: notification.status === "read" ? "unread" : "read" }
          : notification
      )
    )
  }

  // Mark all notifications as read for current tab
  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notification => {
        // Only mark notifications relevant to current user's role
        if (notification.recipientRole.toLowerCase() === currentUserRole.toLowerCase()) {
          if (activeTab === "all" || notification.status === "unread") {
            return { ...notification, status: "read" }
          }
        }
        return notification
      })
    )
  }

  // Format time ago
  const formatTimeAgo = (date: Date) => {
    const now = new Date()
    const diffInMilliseconds = now.getTime() - date.getTime()
    const diffInMinutes = Math.floor(diffInMilliseconds / (1000 * 60))
    const diffInHours = Math.floor(diffInMinutes / 60)
    const diffInDays = Math.floor(diffInHours / 24)

    if (diffInMinutes < 60) {
      return `${diffInMinutes}m ago`
    } else if (diffInHours < 24) {
      return `${diffInHours}h ago`
    } else {
      return `${diffInDays}d ago`
    }
  }

  const unreadCount = getUnreadCount("all")

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/patient/dashboard" className="text-gray-600 hover:text-gray-900">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="h-5 w-5" />
                </Button>
              </Link>
              <div className="h-6 w-px bg-gray-300" />
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <Bell className="h-6 w-6 text-gray-700" />
                  {unreadCount > 0 && (
                    <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 bg-red-500 text-white text-xs">
                      {unreadCount}
                    </Badge>
                  )}
                </div>
                <h1 className="text-xl font-semibold text-gray-900">Notifications</h1>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              {filteredNotifications.some(n => n.status === "unread") && (
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={markAllAsRead}
                  className="bg-transparent"
                >
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Mark All Read
                </Button>
              )}
              <Button variant="ghost" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="all" className="text-sm relative">
              All ({userRelevantNotifications.length})
              {getUnreadCount("unread") > 0 && (
                <Badge className="ml-2 h-5 w-5 flex items-center justify-center p-0 bg-red-500 text-white text-xs">
                  {getUnreadCount("unread")}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="unread" className="text-sm relative">
              Unread ({getUnreadCount("unread")})
            </TabsTrigger>
            <TabsTrigger value="read" className="text-sm relative">
              Read ({getUnreadCount("read")})
            </TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="space-y-4">
            {filteredNotifications.length === 0 ? (
              <Card>
                <CardContent className="p-12">
                  <div className="text-center">
                    <Bell className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No notifications</h3>
                    <p className="text-gray-600">
                      {activeTab === "all" 
                        ? "You're all caught up! No new notifications."
                        : `No ${activeTab} notifications found.`
                      }
                    </p>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="p-0">
                  <ScrollArea className="max-h-[600px]">
                    <div className="space-y-0">
                      {filteredNotifications.map((notification, index) => (
                        <div
                          key={notification.id}
                          className={`p-4 hover:bg-gray-50 transition-colors cursor-pointer border-l-4 ${
                            notification.status === "unread" 
                              ? "bg-green-50 border-l-green-500" 
                              : "border-l-transparent"
                          } ${index !== filteredNotifications.length - 1 ? "border-b border-gray-100" : ""}`}
                          onClick={() => toggleNotificationStatus(notification.id)}
                        >
                          <div className="flex items-start space-x-4">
                            <div className="relative">
                              <Avatar className="h-10 w-10">
                                <AvatarImage src={notification.avatar} alt="Notification" />
                                <AvatarFallback className="bg-gray-100 text-gray-600">
                                  {getNotificationIcon(notification.type, notification.status === "read")}
                                </AvatarFallback>
                              </Avatar>
                              {notification.status === "unread" && (
                                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                              )}
                            </div>
                            
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between mb-1">
                                <h3 className={`text-sm font-medium truncate ${
                                  notification.status === "unread" ? "text-gray-900" : "text-gray-600"
                                }`}>
                                  {notification.title}
                                </h3>
                                <div className="flex items-center space-x-2 ml-2">
                                  <Badge className={getRoleBadgeColor(notification.recipientRole)}>
                                    {notification.recipientRole}
                                  </Badge>
                                  <span className="text-xs text-gray-500 flex items-center">
                                    <Clock className="h-3 w-3 mr-1" />
                                    {formatTimeAgo(notification.createdAt)}
                                  </span>
                                </div>
                              </div>
                              <p className={`text-sm ${
                                notification.status === "unread" ? "text-gray-700" : "text-gray-500"
                              }`}>
                                {notification.message}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
