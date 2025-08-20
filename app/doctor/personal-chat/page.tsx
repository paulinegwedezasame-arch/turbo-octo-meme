import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function DoctorPersonalChatPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <Link href="/dashboard" className="flex items-center text-gray-600 hover:text-gray-900 transition-colors">
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Dashboard
            </Link>
            <div className="h-6 w-px bg-gray-300" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Personal Chat</h1>
              <p className="text-gray-600">Direct messages with selected patients.</p>
            </div>
          </div>
        </div>
        <p>This page is a placeholder; use the floating chat dock (bottom-right) to chat from anywhere in the doctor area.</p>
      </div>
    </div>
  )
}

