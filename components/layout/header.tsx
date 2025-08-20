"use client"
import { useUIStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Menu, Bell, Settings, User, LogOut, Globe } from "lucide-react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ThemeToggle } from "@/components/ui/theme-toggle"

interface HeaderProps {
  title: string
  subtitle?: string
}

export function Header({ title, subtitle }: HeaderProps) {
  const { toggleSidebar } = useUIStore()
  const [currentUser, setCurrentUser] = useState<any>(null)
  const router = useRouter()

  useEffect(() => {
    // Get current user from localStorage
    const user = localStorage.getItem("currentUser")
    if (user) {
      setCurrentUser(JSON.parse(user))
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("currentUser")
    router.push("/auth/login")
  }

  const getProfileRoute = () => {
    if (!currentUser) return "/profile"

    switch (currentUser.role) {
      case "admin":
        return "/admin/profile"
      case "doctor":
        return "/doctor/profile"
      default:
        return "/patient/profile"
    }
  }

  const getSettingsRoute = () => {
    if (!currentUser) return "/settings"

    switch (currentUser.role) {
      case "admin":
        return "/admin/settings"
      case "doctor":
        return "/doctor/settings"
      default:
        return "/patient/settings"
    }
  }

  const getUserInitials = () => {
    if (!currentUser?.email) return "U"
    return currentUser.email.charAt(0).toUpperCase()
  }

  const getUserDisplayName = () => {
    if (!currentUser?.email) return "User"
    return currentUser.email.split("@")[0]
  }

  return (
    <header className="bg-white dark:bg-background border-b border-gray-200 dark:border-border px-4 py-3 transition-colors duration-300 shadow-sm dark:shadow-emerald-500/10">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="icon" onClick={toggleSidebar} className="lg:hidden hover:bg-gray-100 dark:hover:bg-muted hover:text-gray-900 dark:hover:text-emerald-400 transition-colors duration-200">
            <Menu className="h-5 w-5 text-gray-600 dark:text-foreground" />
          </Button>

          <div>
            <h1 className="text-xl font-semibold text-gray-900 dark:text-foreground">{title}</h1>
            {subtitle && <p className="text-sm text-gray-500 dark:text-muted-foreground">{subtitle}</p>}
          </div>
        </div>

        <div className="flex items-center space-x-4">
          {/* Language Selector */}
          <Button variant="ghost" size="icon" className="hover:bg-gray-100 dark:hover:bg-muted hover:text-gray-900 dark:hover:text-emerald-400 transition-colors duration-200">
            <Globe className="h-5 w-5 text-gray-600 dark:text-foreground" />
          </Button>

          {/* Notifications */}
          <Button variant="ghost" size="icon" className="relative hover:bg-gray-100 dark:hover:bg-muted hover:text-gray-900 dark:hover:text-emerald-400 transition-colors duration-200">
            <Bell className="h-5 w-5 text-gray-600 dark:text-foreground" />
            <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 text-xs bg-green-600 dark:bg-emerald-600 text-white">3</Badge>
          </Button>

          {/* Theme Toggle */}
          <ThemeToggle />

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-8 w-8 rounded-full hover:bg-gray-100 dark:hover:bg-muted transition-colors duration-200">
                <Avatar className="h-8 w-8 cursor-pointer">
                  <AvatarImage src="/placeholder.svg?height=32&width=32" alt="User" />
                  <AvatarFallback className="bg-green-100 dark:bg-emerald-500/20 text-green-600 dark:text-emerald-400">{getUserInitials()}</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56 bg-white dark:bg-black border border-gray-200 dark:border-border shadow-lg dark:shadow-emerald-500/10" align="end" forceMount>
              <DropdownMenuLabel className="font-normal text-gray-900 dark:text-foreground">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">{getUserDisplayName()}</p>
                  <p className="text-xs leading-none text-muted-foreground">{currentUser?.email}</p>
                  {currentUser?.role && (
                    <Badge className="w-fit text-xs capitalize bg-green-100 dark:bg-emerald-500/20 text-green-800 dark:text-emerald-400 border border-green-200 dark:border-emerald-500/30">{currentUser.role}</Badge>
                  )}
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-gray-200 dark:bg-border" />
              <DropdownMenuItem asChild className="focus:bg-gray-100 dark:focus:bg-muted hover:bg-gray-100 dark:hover:bg-muted text-gray-900 dark:text-foreground hover:text-gray-900 dark:hover:text-emerald-400">
                <Link href={getProfileRoute()} className="flex items-center cursor-pointer transition-colors duration-200">
                  <User className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="focus:bg-gray-100 dark:focus:bg-muted hover:bg-gray-100 dark:hover:bg-muted text-gray-900 dark:text-foreground hover:text-gray-900 dark:hover:text-emerald-400">
                <Link href={getSettingsRoute()} className="flex items-center cursor-pointer transition-colors duration-200">
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-gray-200 dark:bg-border" />
              <DropdownMenuItem onClick={handleLogout} className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-500/10 cursor-pointer transition-colors duration-200">
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
