"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  TrendingUp,
  DollarSign,
  Plus,
  Download,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  Star,
  Stethoscope,
  UserPlus,
  Users,
  UserCheck,
  BarChart3,
} from "lucide-react"
import { AIChatbot } from "@/components/ai-chatbot"

export default function AdminDashboard() {
  const [unreadNotifications, setUnreadNotifications] = useState(8)

  // Admin stats
  const adminStats = {
    totalUsers: 125847,
    totalDoctors: 2543,
    pendingApprovals: 47,
    monthlyRevenue: 2540000,
    activeConsultations: 1247,
    systemUptime: 99.9,
  }

  // Recent activities
  const recentActivities = [
    {
      id: 1,
      type: "doctor_registration",
      title: "New doctor registration",
      description: "Dr. Sarah Johnson submitted registration documents",
      time: "2 minutes ago",
      icon: UserPlus,
      color: "text-blue-600",
    },
    {
      id: 2,
      type: "user_registration",
      title: "New patient registered",
      description: "John Smith from California",
      time: "5 minutes ago",
      icon: Users,
      color: "text-green-600",
    },
    {
      id: 3,
      type: "doctor_approval",
      title: "Dr. Michael Chen approved",
      description: "Dermatologist verification completed",
      time: "1 hour ago",
      icon: UserCheck,
      color: "text-green-600",
    },
    {
      id: 4,
      type: "payment",
      title: "Payment processed",
      description: "$15,420 in doctor payouts",
      time: "2 hours ago",
      icon: DollarSign,
      color: "text-green-600",
    },
  ]

  // Pending doctor registrations (submitted by doctors, awaiting admin approval)
  const pendingDoctors = [
    {
      id: 1,
      name: "Dr. Michael Chen",
      specialty: "Dermatologist",
      experience: "8 years",
      rating: 4.8,
      submittedAt: "2 days ago",
      documents: ["License", "Degree", "ID"],
      avatar: "/placeholder.svg?height=40&width=40",
      email: "michael.chen@clinic.com",
      status: "pending",
    },
    {
      id: 2,
      name: "Dr. Emily Rodriguez",
      specialty: "Pediatrician",
      experience: "12 years",
      rating: 4.9,
      submittedAt: "1 day ago",
      documents: ["License", "Degree", "ID", "Certifications"],
      avatar: "/placeholder.svg?height=40&width=40",
      email: "emily.rodriguez@pediatrics.com",
      status: "pending",
    },
    {
      id: 3,
      name: "Dr. James Wilson",
      specialty: "Orthopedic Surgeon",
      experience: "15 years",
      rating: 4.7,
      submittedAt: "3 hours ago",
      documents: ["License", "Degree", "ID"],
      avatar: "/placeholder.svg?height=40&width=40",
      email: "james.wilson@orthopedics.com",
      status: "pending",
    },
  ]

  // Top performing doctors
  const topDoctors = [
    {
      id: 1,
      name: "Dr. Sarah Wilson",
      specialty: "Cardiologist",
      rating: 4.9,
      consultations: 1247,
      revenue: 124700,
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      id: 2,
      name: "Dr. Michael Brown",
      specialty: "Dermatologist",
      rating: 4.8,
      consultations: 987,
      revenue: 98700,
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      id: 3,
      name: "Dr. Jennifer Lee",
      specialty: "Pediatrician",
      rating: 4.9,
      consultations: 856,
      revenue: 85600,
      avatar: "/placeholder.svg?height=40&width=40",
    },
  ]

  const handleApproveDoctor = (doctorId: number) => {
    console.log(`Approving doctor ${doctorId}`)
    // Simulate approval
    alert("Doctor approved successfully! Credentials will be sent via email.")
  }

  const handleRejectDoctor = (doctorId: number) => {
    console.log(`Rejecting doctor ${doctorId}`)
    // Simulate rejection
    alert("Doctor application rejected")
  }

  const handleCreateDoctorAccount = () => {
    // Navigate to create doctor account page
    window.location.href = "/admin/doctors/create"
  }

  return (
    <div className="flex-1 overflow-auto pt-20 lg:pt-6 p-4 sm:p-6">
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Good morning, Admin!</h1>
              <p className="text-gray-600 text-sm sm:text-base">Here&apos;s what&apos;s happening with Medicare today</p>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Button variant="outline" className="text-green-600 hover:text-green-700 bg-transparent text-sm sm:text-base px-3 sm:px-4">
                <Download className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Export Report</span>
                <span className="sm:hidden">Export</span>
              </Button>
              <Button onClick={handleCreateDoctorAccount} className="bg-green-600 hover:bg-green-700 text-white text-sm sm:text-base px-3 sm:px-4">
                <Plus className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Add Doctor</span>
                <span className="sm:hidden">Add</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm">Total Users</p>
                  <p className="text-3xl font-bold">{adminStats.totalUsers.toLocaleString()}</p>
                  <div className="flex items-center mt-2">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    <span className="text-sm">+12.5% from last month</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                  <Users className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm">Active Doctors</p>
                  <p className="text-3xl font-bold">{adminStats.totalDoctors.toLocaleString()}</p>
                  <div className="flex items-center mt-2">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    <span className="text-sm">+8.2% from last month</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                  <Stethoscope className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm">Monthly Revenue</p>
                  <p className="text-3xl font-bold">${(adminStats.monthlyRevenue / 1000000).toFixed(1)}M</p>
                  <div className="flex items-center mt-2">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    <span className="text-sm">+15.3% from last month</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                  <DollarSign className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-sm">Pending Registrations</p>
                  <p className="text-3xl font-bold">{adminStats.pendingApprovals}</p>
                  <div className="flex items-center mt-2">
                    <Clock className="h-4 w-4 mr-1" />
                    <span className="text-sm">Needs attention</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                  <UserCheck className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Pending Doctor Registrations */}
            <Card className="border border-gray-200">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-gray-900">Pending Doctor Registrations</CardTitle>
                  <Badge className="bg-yellow-100 text-yellow-800">{adminStats.pendingApprovals} pending</Badge>
                </div>
                <CardDescription>Review and approve new doctor registration requests</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingDoctors.map((doctor) => (
                    <div key={doctor.id} className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 bg-gray-50 rounded-lg gap-4">
                      <div className="flex items-center space-x-3 sm:space-x-4">
                        <Avatar className="w-10 h-10 sm:w-12 sm:h-12">
                          <AvatarImage src={doctor.avatar || "/placeholder.svg"} />
                          <AvatarFallback className="bg-green-100 text-green-600 text-sm">
                            {doctor.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-gray-900 text-sm sm:text-base">{doctor.name}</h4>
                          <p className="text-xs sm:text-sm text-gray-600">
                            {doctor.specialty} • {doctor.experience}
                          </p>
                          <p className="text-xs text-gray-500 hidden sm:block">{doctor.email}</p>
                          <div className="flex items-center mt-1 flex-wrap">
                            <Star className="h-3 w-3 text-yellow-400 fill-current mr-1" />
                            <span className="text-xs text-gray-500">{doctor.rating} rating</span>
                            <span className="text-xs text-gray-400 mx-2">•</span>
                            <span className="text-xs text-gray-500">Submitted {doctor.submittedAt}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 justify-end sm:justify-start">
                        <Button
                          size="sm"
                          variant="outline"
                          className="text-blue-600 hover:text-blue-700 bg-transparent text-xs sm:text-sm px-2 sm:px-3"
                        >
                          <Eye className="h-3 w-3 mr-1" />
                          <span className="hidden sm:inline">Review</span>
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => handleApproveDoctor(doctor.id)}
                          className="bg-green-600 hover:bg-green-700 text-white text-xs sm:text-sm px-2 sm:px-3"
                        >
                          <CheckCircle className="h-3 w-3 mr-1 sm:mr-1" />
                          <span className="hidden sm:inline">Approve</span>
                          <span className="sm:hidden">✓</span>
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleRejectDoctor(doctor.id)}
                          className="text-red-600 hover:text-red-700 bg-transparent text-xs sm:text-sm px-2 sm:px-3"
                        >
                          <XCircle className="h-3 w-3 mr-1 sm:mr-1" />
                          <span className="hidden sm:inline">Reject</span>
                          <span className="sm:hidden">✕</span>
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 text-center">
                  <Link href="/admin/doctor-registrations">
                    <Button variant="outline" className="text-green-600 hover:text-green-700 bg-transparent">
                      View All Pending Registrations
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activities */}
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle className="text-gray-900">Recent Activities</CardTitle>
                <CardDescription>Latest system activities and updates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity) => (
                    <div key={activity.id} className="flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-lg">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center bg-gray-100 ${activity.color}`}
                      >
                        <activity.icon className="h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{activity.title}</h4>
                        <p className="text-sm text-gray-600">{activity.description}</p>
                        <div className="flex items-center mt-1">
                          <Clock className="h-3 w-3 text-gray-400 mr-1" />
                          <span className="text-xs text-gray-500">{activity.time}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle className="text-gray-900">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/admin/users">
                  <Button variant="outline" className="w-full justify-start text-left bg-transparent">
                    <Users className="h-4 w-4 mr-3" />
                    Manage Users
                  </Button>
                </Link>
                <Button
                  onClick={handleCreateDoctorAccount}
                  variant="outline"
                  className="w-full justify-start text-left bg-transparent"
                >
                  <UserPlus className="h-4 w-4 mr-3" />
                  Create Doctor Account
                </Button>
                <Link href="/admin/reports">
                  <Button variant="outline" className="w-full justify-start text-left bg-transparent">
                    <BarChart3 className="h-4 w-4 mr-3" />
                    Generate Reports
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Top Performing Doctors */}
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle className="text-gray-900">Top Performing Doctors</CardTitle>
                <CardDescription>This month&apos;s highest rated doctors</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topDoctors.map((doctor, index) => (
                    <div key={doctor.id} className="flex items-center space-x-3">
                      <div className="flex-shrink-0">
                        <div
                          className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                            index === 0
                              ? "bg-yellow-100 text-yellow-800"
                              : index === 1
                                ? "bg-gray-100 text-gray-800"
                                : "bg-orange-100 text-orange-800"
                          }`}
                        >
                          {index + 1}
                        </div>
                      </div>
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={doctor.avatar || "/placeholder.svg"} />
                        <AvatarFallback className="bg-green-100 text-green-600 text-xs">
                          {doctor.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{doctor.name}</p>
                        <p className="text-xs text-gray-600">{doctor.specialty}</p>
                        <div className="flex items-center mt-1">
                          <Star className="h-3 w-3 text-yellow-400 fill-current mr-1" />
                          <span className="text-xs text-gray-500">{doctor.rating}</span>
                          <span className="text-xs text-gray-400 mx-1">•</span>
                          <span className="text-xs text-gray-500">{doctor.consultations} consultations</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-green-600">${doctor.revenue.toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
      </div>
      
      {/* AI Chatbot */}
      <AIChatbot context="general" />
    </div>
  )
}
