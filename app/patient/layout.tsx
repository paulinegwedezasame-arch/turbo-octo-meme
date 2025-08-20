"use client"

import { Sidebar } from "@/components/layout/sidebar"

export default function PatientLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar userRole="patient" />
      
      {/* Main content */}
      <div className="flex-1 lg:ml-0">
        {children}
      </div>
    </div>
  )
}
