"use client"
import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useAuthStore, useUIStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Calendar,
  Users,
  Activity,
  Settings,
  Bell,
  LogOut,
  X,
  Heart,
  Stethoscope,
  Pill,
  ShoppingBag,
  BarChart3,
  UserCheck,
  Truck,
  Monitor,
  FileText,
  CreditCard,
  Shield,
  Home,
  MessageSquare,
  HelpCircle,
  Menu,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { ThemeToggle } from "@/components/ui/theme-toggle"

interface SidebarProps {
  userRole: "patient" | "practitioner" | "admin" | "ancillary" | "lab"
}

const navigationItems = {
  patient: [
    { name: "Dashboard", href: "/patient/dashboard", icon: Activity },
    { name: "Appointments", href: "/patient/appointments", icon: Calendar },
    { name: "Find Doctors", href: "/patient/doctors", icon: Stethoscope },
    { name: "Prescriptions", href: "/patient/prescriptions", icon: Pill },
    { name: "Medical Records", href: "/patient/records", icon: FileText },
    { name: "Pharmacy", href: "/patient/pharmacy", icon: ShoppingBag },
    { name: "Marketplace", href: "/patient/marketplace", icon: ShoppingBag },
    { name: "Smart Devices", href: "/patient/devices", icon: Monitor },
    { name: "Payments", href: "/patient/payments", icon: CreditCard },
    { name: "Notifications", href: "/notifications", icon: Bell },
    { name: "Settings", href: "/patient/settings", icon: Settings },
  ],
  practitioner: [
    { name: "Dashboard", href: "/doctor/dashboard", icon: Home },
    { name: "Appointments", href: "/doctor/appointments", icon: Calendar },
    { name: "Patients", href: "/doctor/patients", icon: Users },
    { name: "Consultations", href: "/consultations", icon: MessageSquare },
    { name: "Labs", href: "/doctor/labs", icon: Activity },
    { name: "Documents", href: "/doctor/documents", icon: FileText },
    { name: "Analytics", href: "/doctor/analytics", icon: BarChart3 },
    { name: "Payments", href: "/doctor/payments", icon: CreditCard },
    { name: "Settings", href: "/doctor/settings", icon: Settings },
    { name: "Help", href: "/doctor/help", icon: HelpCircle },
    { name: "Notifications", href: "/notifications", icon: Bell },
  ],
  admin: [
    { name: "Dashboard", href: "/admin/dashboard", icon: Home },
    { name: "User Management", href: "/admin/users", icon: Users },
    { name: "Doctor Registrations", href: "/admin/doctors", icon: Stethoscope },
    { name: "Analytics & Reports", href: "/admin/reports", icon: BarChart3 },
    { name: "Practitioner Verification", href: "/admin/verification", icon: UserCheck },
    { name: "Queue Management", href: "/admin/queue", icon: Activity },
    { name: "Financial Management", href: "/admin/payouts", icon: CreditCard },
    { name: "My Profile", href: "/admin/profile", icon: Users },
    { name: "Notifications", href: "/notifications", icon: Bell },
    { name: "System Settings", href: "/admin/settings", icon: Settings },
    { name: "Security", href: "/admin/security", icon: Shield },
  ],
  ancillary: [
    { name: "Dashboard", href: "/ancillary/dashboard", icon: Activity },
    { name: "Orders", href: "/ancillary/orders", icon: ShoppingBag },
    { name: "Tracking", href: "/ancillary/tracking", icon: Truck },
    { name: "Billing", href: "/ancillary/billing", icon: CreditCard },
    { name: "Results Upload", href: "/ancillary/results", icon: FileText },
    { name: "Notifications", href: "/notifications", icon: Bell },
    { name: "Settings", href: "/ancillary/settings", icon: Settings },
  ],
  lab: [
    { name: "Dashboard", href: "/labs/dashboard", icon: Activity },
    { name: "Test Orders", href: "/labs/orders", icon: ShoppingBag },
    { name: "Results Processing", href: "/labs/results", icon: FileText },
    { name: "Equipment", href: "/labs/equipment", icon: Monitor },
    { name: "Quality Control", href: "/labs/quality", icon: UserCheck },
    { name: "Reports", href: "/labs/reports", icon: BarChart3 },
    { name: "Billing", href: "/labs/billing", icon: CreditCard },
    { name: "Notifications", href: "/notifications", icon: Bell },
    { name: "Settings", href: "/labs/settings", icon: Settings },
  ],
}

// Sample notifications
const notifications = [
  {
    id: 1,
    title: "New appointment request",
    message: "Mark Antony requested a consultation",
    time: "5 minutes ago",
    read: false,
  },
  {
    id: 2,
    title: "Lab results available",
    message: "New lab results for patient Michael Reynolds",
    time: "1 hour ago",
    read: false,
  },
  {
    id: 3,
    title: "Appointment reminder",
    message: "You have 3 appointments scheduled for tomorrow",
    time: "3 hours ago",
    read: true,
  },
]

export function Sidebar({ userRole }: SidebarProps) {
  const pathname = usePathname()
  const { user, logout } = useAuthStore()
  const { sidebarOpen, toggleSidebar } = useUIStore()
  const [showNotifications, setShowNotifications] = useState(false)

  // Use the correct navigation items based on role
  const effectiveRole = userRole === "practitioner" ? "practitioner" : userRole
  const navigation = navigationItems[effectiveRole] || []

  const handleLogout = () => {
    logout()
    window.location.href = "/auth/login"
  }

  const unreadNotifications = notifications.filter((n) => !n.read).length

  return (
    <>
      {/* Mobile sidebar overlay */}
      {sidebarOpen && <div className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden" onClick={toggleSidebar} />}

      {/* Mobile header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-30 bg-white dark:bg-background border-b border-gray-200 dark:border-border h-16 px-4 flex items-center justify-between transition-colors duration-300">
        <div className="flex items-center">
          <Button variant="ghost" size="icon" onClick={toggleSidebar} className="hover:bg-gray-100 dark:hover:bg-muted">
            <Menu className="h-6 w-6 text-gray-900 dark:text-foreground" />
          </Button>
          <Link href="/" className="flex items-center ml-2">
            <Heart className="h-6 w-6 text-green-600 dark:text-emerald-500" />
            <span className="text-lg font-bold text-gray-900 dark:text-foreground ml-2">Medicare</span>
          </Link>
        </div>
        <div className="flex items-center space-x-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="relative hover:bg-gray-100 dark:hover:bg-muted">
                <Bell className="h-5 w-5 text-gray-700 dark:text-foreground" />
                {unreadNotifications > 0 && (
                  <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 rounded-full flex items-center justify-center text-[10px] text-white">
                    {unreadNotifications}
                  </span>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80 bg-white dark:bg-black border border-gray-200 dark:border-border">
              <DropdownMenuLabel className="text-gray-900 dark:text-foreground">Notifications</DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-gray-200 dark:bg-border" />
              {notifications.map((notification) => (
                <DropdownMenuItem key={notification.id} className={cn("p-3 text-gray-900 dark:text-foreground hover:bg-gray-100 dark:hover:bg-muted", !notification.read && "bg-gray-50 dark:bg-muted/50")}>
                  <div className="flex flex-col space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{notification.title}</span>
                      {!notification.read && <Badge className="bg-green-500 dark:bg-emerald-500 h-2 w-2 rounded-full p-0" />}
                    </div>
                    <span className="text-sm text-gray-600 dark:text-muted-foreground">{notification.message}</span>
                    <span className="text-xs text-gray-400 dark:text-muted-foreground">{notification.time}</span>
                  </div>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator className="bg-gray-200 dark:bg-border" />
              <Link href="/notifications">
                <DropdownMenuItem className="justify-center text-green-600 dark:text-emerald-400 font-medium hover:bg-gray-100 dark:hover:bg-muted">
                  View all notifications
                </DropdownMenuItem>
              </Link>
            </DropdownMenuContent>
          </DropdownMenu>
          <ThemeToggle />
          <Avatar className="h-8 w-8">
            <AvatarImage src={user?.profile?.profileImage || "/placeholder.svg"} />
            <AvatarFallback className="bg-green-100 dark:bg-emerald-500/20 text-green-600 dark:text-emerald-400">
              {user?.profile?.firstName?.[0] || "U"}
              {user?.profile?.lastName?.[0] || ""}
            </AvatarFallback>
          </Avatar>
        </div>
      </div>

      {/* Sidebar */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-background border-r border-gray-200 dark:border-border transform transition-all duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
          "lg:block", // Always show on large screens
          "pt-16 lg:pt-0", // Add padding top on mobile for the header
        )}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-border hidden lg:flex">
            <Link href="/" className="flex items-center space-x-2">
              <Heart className="h-8 w-8 text-green-600 dark:text-emerald-500" />
              <span className="text-xl font-bold text-gray-900 dark:text-foreground">Medicare</span>
            </Link>
            <Button variant="ghost" size="icon" onClick={toggleSidebar} className="lg:hidden hover:bg-gray-100 dark:hover:bg-muted">
              <X className="h-5 w-5 text-gray-600 dark:text-foreground" />
            </Button>
          </div>

          {/* User Profile */}
          <div className="p-4 border-b border-gray-200 dark:border-border">
            <div className="flex items-center space-x-3">
              <Avatar>
                <AvatarImage src={user?.profile?.profileImage || "/placeholder.svg"} />
                <AvatarFallback className="bg-green-100 dark:bg-emerald-500/20 text-green-600 dark:text-emerald-400">
                  {user?.profile?.firstName?.[0] || "U"}
                  {user?.profile?.lastName?.[0] || ""}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-foreground truncate">
                  {user?.profile?.firstName || "User"} {user?.profile?.lastName || ""}
                </p>
                <p className="text-xs text-gray-500 dark:text-muted-foreground capitalize">{userRole}</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {navigation.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "sidebar-nav-item flex items-center px-3 py-2 text-sm font-medium rounded-md transition-all duration-200",
                    isActive 
                      ? "bg-green-100 dark:bg-emerald-500/20 text-green-700 dark:text-emerald-400 border-r-2 border-green-600 dark:border-emerald-500 shadow-sm" 
                      : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-muted hover:text-gray-900 dark:hover:text-emerald-400",
                  )}
                >
                  <item.icon className="mr-3 h-5 w-5" />
                  {item.name}
                </Link>
              )
            })}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-gray-200 dark:border-border space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-muted-foreground">Theme:</span>
              <ThemeToggle />
            </div>
            <Button
              variant="ghost"
              onClick={handleLogout}
              className="w-full justify-start text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors duration-200"
            >
              <LogOut className="mr-3 h-5 w-5" />
              Logout
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}
