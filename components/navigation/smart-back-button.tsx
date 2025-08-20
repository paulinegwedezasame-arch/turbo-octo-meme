"use client"

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

interface SmartBackButtonProps {
  fallbackPath?: string
  className?: string
}

export function SmartBackButton({ fallbackPath = "/", className }: SmartBackButtonProps) {
  const router = useRouter()
  const [currentUser, setCurrentUser] = useState<any>(null)

  useEffect(() => {
    // Get current user from localStorage
    const user = localStorage.getItem("currentUser")
    if (user) {
      setCurrentUser(JSON.parse(user))
    }
  }, [])

  const handleBack = () => {
    // Try to go back in browser history first
    if (window.history.length > 1) {
      // Check if we have a user and should go to their dashboard instead of public pages
      if (currentUser) {
        const previousPage = document.referrer
        const currentDomain = window.location.origin
        
        // If previous page is from our domain and it's a public page (like landing page)
        // redirect to user's dashboard instead
        if (previousPage.startsWith(currentDomain) && 
           (previousPage === currentDomain + "/" || previousPage === currentDomain)) {
          handleRoleBasedNavigation()
          return
        }
      }
      
      // Safe to go back
      router.back()
    } else {
      // No history, go to role-based fallback
      handleRoleBasedNavigation()
    }
  }

  const handleRoleBasedNavigation = () => {
    if (!currentUser) {
      router.push(fallbackPath)
      return
    }

    // Navigate based on user role
    switch (currentUser.role) {
      case "admin":
        router.push("/admin/dashboard")
        break
      case "doctor":
        router.push("/doctor/dashboard")
        break
      case "lab":
        router.push("/labs/dashboard")
        break
      default:
        router.push("/patient/dashboard")
    }
  }

  return (
    <Button 
      variant="ghost" 
      size="icon" 
      onClick={handleBack}
      className={className}
    >
      <ArrowLeft className="h-5 w-5" />
    </Button>
  )
}
