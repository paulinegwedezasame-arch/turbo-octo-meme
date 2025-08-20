"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay } from "date-fns"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
  ArrowUpRight,
  ArrowDownRight,
  X,
  Upload,
  CalendarIcon,
  Clock,
  Users,
  FileText,
  TestTube,
  AlertCircle,
  CheckCircle2,
} from "lucide-react"
import { Sidebar } from "@/components/layout/sidebar"
import { ThemeToggle } from "@/components/theme-toggle"
import { AIChatbot } from "@/components/ai-chatbot"

// Doctor dashboard - modern medical interface with white and green theme
export default function DoctorDashboard() {
  const router = useRouter()
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [activeTab, setActiveTab] = useState("all")

  // Doctor profile data
  const doctor = {
    name: "Dr. Elizabeth White",
    role: "General Practitioner (GP)",
    avatar: "/placeholder.svg?height=80&width=80&text=EW",
  }

  // Statistics data
  const stats = [
    {
      title: "Patients",
      value: 47,
      period: "Last 7 days",
      change: "+8.1%",
      trend: "up",
      icon: Users,
    },
    {
      title: "Appointments",
      value: 44,
      period: "Last 7 days",
      change: "+12.5%",
      trend: "up",
      icon: CalendarIcon,
    },
  ]

  // Diagnosis data for the chart
  const diagnoses = [
    { name: "Respiratory Infections", percentage: 29 },
    { name: "Hypertension", percentage: 26 },
    { name: "Hyperlipidemia", percentage: 16 },
    { name: "Osteoarthritis", percentage: 15 },
    { name: "GERD", percentage: 14 },
  ]

  // Appointment data
  const appointments = [
    {
      id: 1,
      patient: {
        name: "Anita Clark",
        avatar: "/placeholder.svg?height=40&width=40&text=AC",
      },
      date: "2025-03-18",
      time: "09:00 - 10:00",
      format: "Online",
    },
    {
      id: 2,
      patient: {
        name: "Jessica Taylor",
        avatar: "/placeholder.svg?height=40&width=40&text=JT",
      },
      date: "2025-03-18",
      time: "11:00 - 12:00",
      format: "In-Clinic",
    },
    {
      id: 3,
      patient: {
        name: "Olivia Moore",
        avatar: "/placeholder.svg?height=40&width=40&text=OM",
      },
      date: "2025-03-18",
      time: "12:00 - 13:00",
      format: "In-Clinic",
    },
    {
      id: 4,
      patient: {
        name: "Tom Davis",
        avatar: "/placeholder.svg?height=40&width=40&text=TD",
      },
      date: "2025-03-18",
      time: "15:00 - 15:30",
      format: "Online",
    },
    {
      id: 5,
      patient: {
        name: "Andrew Smith",
        avatar: "/placeholder.svg?height=40&width=40&text=AS",
      },
      date: "2025-03-18",
      time: "15:30 - 16:00",
      format: "In-Clinic",
    },
  ]

  // Consultation requests
  const consultationRequests = [
    {
      id: 1,
      patient: {
        name: "Mark Antony",
        age: "21 y.o.",
        avatar: "/placeholder.svg?height=40&width=40&text=MA",
        status: "Online",
      },
      note: "Experiencing severe headaches for the past week.",
      date: "2025-03-18",
      time: "16:00 - 17:00",
    },
  ]

  // Lab results notifications with expanded data
  const labResults = [
    {
      id: 1,
      patientName: "Michael Reynolds",
      testType: "Complete Blood Count",
      filename: "M_Reynolds_CBD.pdf",
      date: "2024-01-15",
      status: "critical",
      labName: "City Medical Lab",
    },
    {
      id: 2,
      patientName: "Sarah Johnson",
      testType: "Lipid Panel",
      filename: "S_Johnson_Lipids.pdf",
      date: "2024-01-14",
      status: "normal",
      labName: "HealthPlus Lab",
    },
    {
      id: 3,
      patientName: "David Wilson",
      testType: "Thyroid Function",
      filename: "D_Wilson_Thyroid.pdf",
      date: "2024-01-13",
      status: "abnormal",
      labName: "QuickTest Labs",
    },
    {
      id: 4,
      patientName: "Emma Davis",
      testType: "Liver Function",
      filename: "E_Davis_LFT.pdf",
      date: "2024-01-12",
      status: "normal",
      labName: "City Medical Lab",
    },
  ]

  // State for lab results slider
  const [currentLabResult, setCurrentLabResult] = useState(0)

  // Calendar data
  const currentMonth = format(currentDate, "MMMM, yyyy")
  const daysInMonth = eachDayOfInterval({
    start: startOfMonth(currentDate),
    end: endOfMonth(currentDate),
  })

  const weekdays = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"]

  // Appointment counts by type
  const appointmentCounts = {
    online: 6,
    inClinic: 4,
    homeVisits: 0,
  }

  // Filter appointments by selected date
  const filteredAppointments = appointments.filter((appointment) => {
    const appointmentDate = new Date(appointment.date)
    return isSameDay(appointmentDate, selectedDate)
  })

  // Handle month navigation
  const previousMonth = () => {
    setCurrentDate((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1))
  }

  const nextMonth = () => {
    setCurrentDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1))
  }

  // Handle date selection
  const handleDateSelect = (date: Date) => {
    setSelectedDate(date)
  }

  // Handle appointment click
  const handleAppointmentClick = (appointmentId: number) => {
    router.push(`/doctor/appointments/${appointmentId}`)
  }

  // Handle consultation request actions
  const handleAcceptRequest = (requestId: number) => {
    console.log(`Accepted request ${requestId}`)
    // Implement accept logic here
  }

  const handleDeclineRequest = (requestId: number) => {
    console.log(`Declined request ${requestId}`)
    // Implement decline logic here
  }

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar userRole="practitioner" />

      {/* Main Content */}
      <div className="flex-1 overflow-auto pt-20 lg:pt-6 p-4 sm:p-6">
        <div className="space-y-6">
          {/* Stats Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className="bg-white shadow-sm">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-base sm:text-lg font-medium text-gray-900">{stat.title}</h3>
                      <p className="text-2xl sm:text-3xl font-bold mt-1">{stat.value}</p>
                      <p className="text-xs sm:text-sm text-gray-500 mt-1">{stat.period}</p>
                    </div>
                    <div className="flex flex-col items-end">
                      <div className="flex items-center">
                        {stat.trend === "up" ? (
                          <ArrowUpRight className="h-3 w-3 sm:h-4 sm:w-4 text-green-500 mr-1" />
                        ) : (
                          <ArrowDownRight className="h-3 w-3 sm:h-4 sm:w-4 text-red-500 mr-1" />
                        )}
                        <span className={`text-xs sm:text-sm ${stat.trend === "up" ? "text-green-500" : "text-red-500"}`}>{stat.change}</span>
                      </div>
                      <div className="mt-2 sm:mt-4 h-8 w-16 sm:h-10 sm:w-20">
                        <div className="h-full w-full bg-green-50 rounded-md flex items-center justify-center">
                          <stat.icon className="h-4 w-4 sm:h-5 sm:w-5 text-green-600" />
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Diagnoses Chart */}
            <div className="lg:col-span-2">
              <Card className="bg-white shadow-sm">
                <CardContent className="p-4 sm:p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-medium text-gray-900">Most Common Diagnoses</h3>
                  <div className="flex items-center">
                    <span className="text-sm font-medium">{currentMonth}</span>
                    <Button variant="ghost" size="icon" className="ml-2">
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row items-center">
                  {/* Donut Chart Visualization */}
                  <div className="relative w-32 h-32 mb-4 md:mb-0">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-2xl font-bold">14,040</span>
                    </div>
                    <svg className="w-full h-full" viewBox="0 0 100 100">
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="#e6e6e6"
                        strokeWidth="12"
                        strokeDasharray="251.2"
                        strokeDashoffset="0"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="#22c55e"
                        strokeWidth="12"
                        strokeDasharray="251.2"
                        strokeDashoffset={251.2 * (1 - 0.29)}
                        strokeLinecap="round"
                        transform="rotate(-90 50 50)"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="#16a34a"
                        strokeWidth="12"
                        strokeDasharray="251.2"
                        strokeDashoffset={251.2 * (1 - 0.26)}
                        strokeLinecap="round"
                        transform="rotate(-90 50 50)"
                        style={{ opacity: 0.8 }}
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="#15803d"
                        strokeWidth="12"
                        strokeDasharray="251.2"
                        strokeDashoffset={251.2 * (1 - 0.16)}
                        strokeLinecap="round"
                        transform="rotate(-90 50 50)"
                        style={{ opacity: 0.6 }}
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="#166534"
                        strokeWidth="12"
                        strokeDasharray="251.2"
                        strokeDashoffset={251.2 * (1 - 0.15)}
                        strokeLinecap="round"
                        transform="rotate(-90 50 50)"
                        style={{ opacity: 0.4 }}
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="#14532d"
                        strokeWidth="12"
                        strokeDasharray="251.2"
                        strokeDashoffset={251.2 * (1 - 0.14)}
                        strokeLinecap="round"
                        transform="rotate(-90 50 50)"
                        style={{ opacity: 0.2 }}
                      />
                    </svg>
                  </div>

                  {/* Legend */}
                  <div className="ml-0 md:ml-8 space-y-3 flex-1">
                    {diagnoses.map((diagnosis, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div
                            className="h-2 w-2 rounded-full mr-2"
                            style={{
                              backgroundColor: `rgba(34, 197, 94, ${1 - index * 0.15})`,
                            }}
                          ></div>
                          <span className="text-sm text-gray-700">{diagnosis.name}</span>
                        </div>
                        <span className="text-sm font-medium">{diagnosis.percentage}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

            {/* Right Column - Lab Results Slider and Calendar */}
            <div className="space-y-6">
              {/* Lab Results Slider Widget */}
              <Card className="bg-white shadow-sm">
                <CardContent className="p-4">
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center">
                      <TestTube className="h-5 w-5 text-blue-600 mr-2" />
                      <span className="font-medium text-gray-900">Lab Results</span>
                    </div>
                    <div className="flex space-x-1">
                      {labResults.map((_, index) => (
                        <button
                          key={index}
                          className={`w-2 h-2 rounded-full transition-colors ${
                            index === currentLabResult ? "bg-blue-600" : "bg-gray-300"
                          }`}
                          onClick={() => setCurrentLabResult(index)}
                        />
                      ))}
                    </div>
                  </div>
                  
                  {labResults.length > 0 && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium text-sm text-gray-900">
                          {labResults[currentLabResult].patientName}
                        </h4>
                        <Badge 
                          className={`text-xs ${
                            labResults[currentLabResult].status === "critical" 
                              ? "bg-red-100 text-red-800" 
                              : labResults[currentLabResult].status === "abnormal"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-green-100 text-green-800"
                          }`}
                        >
                          {labResults[currentLabResult].status === "critical" && <AlertCircle className="h-3 w-3 mr-1" />}
                          {labResults[currentLabResult].status === "normal" && <CheckCircle2 className="h-3 w-3 mr-1" />}
                          {labResults[currentLabResult].status}
                        </Badge>
                      </div>
                      
                      <div className="text-sm text-gray-600">
                        <p><span className="font-medium">Test:</span> {labResults[currentLabResult].testType}</p>
                        <p><span className="font-medium">Lab:</span> {labResults[currentLabResult].labName}</p>
                        <p><span className="font-medium">Date:</span> {labResults[currentLabResult].date}</p>
                      </div>
                      
                      <div className="flex space-x-2 mt-4">
                        <Button size="sm" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white">
                          <FileText className="h-3 w-3 mr-1" />
                          View Report
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1">
                          <Upload className="h-3 w-3 mr-1" />
                          Download
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Consultation Requests */}
              <Card className="bg-white shadow-sm">
                <CardContent className="p-4">
                  <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-4">Consultation Requests</h3>
                  {consultationRequests.map((request) => (
                    <div key={request.id} className="border rounded-lg p-4">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                        <div className="flex items-center">
                          <Avatar className="h-10 w-10 sm:h-12 sm:w-12">
                            <AvatarImage src={request.patient.avatar || "/placeholder.svg"} alt={request.patient.name} />
                            <AvatarFallback className="text-sm">MA</AvatarFallback>
                          </Avatar>
                          <div className="ml-3">
                            <div className="flex items-center">
                              <h4 className="font-medium text-sm sm:text-base">{request.patient.name}</h4>
                              <Badge className="ml-2 bg-green-100 text-green-800 hover:bg-green-100 text-xs">
                                {request.patient.status}
                              </Badge>
                            </div>
                            <p className="text-xs sm:text-sm text-gray-500">{request.patient.age}</p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-3">
                        <p className="text-xs sm:text-sm text-gray-700 font-medium">Patient Note</p>
                        <p className="text-xs sm:text-sm">{request.note}</p>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <div className="flex items-center">
                          <CalendarIcon className="h-3 w-3 sm:h-4 sm:w-4 text-gray-500 mr-1" />
                          <span className="text-xs sm:text-sm text-gray-500">{request.date}</span>
                        </div>
                        <div className="flex items-center">
                          <Clock className="h-3 w-3 sm:h-4 sm:w-4 text-gray-500 mr-1" />
                          <span className="text-xs sm:text-sm text-gray-500">{request.time}</span>
                        </div>
                      </div>

                      <div className="mt-4 flex space-x-2">
                        <Button
                          className="flex-1 bg-green-600 text-white hover:bg-green-700 text-xs sm:text-sm"
                          onClick={() => handleAcceptRequest(request.id)}
                        >
                          Accept
                        </Button>
                        <Button
                          className="flex-1 bg-gray-200 text-gray-700 hover:bg-gray-300 border-0 text-xs sm:text-sm"
                          onClick={() => handleDeclineRequest(request.id)}
                        >
                          Decline
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Calendar */}
              <Card className="bg-white shadow-sm">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-base sm:text-lg font-medium text-gray-900">{currentMonth}</h3>
                    <div className="flex space-x-2">
                      <Button variant="ghost" size="icon" onClick={previousMonth} className="h-8 w-8 sm:h-10 sm:w-10">
                        <ChevronLeft className="h-3 w-3 sm:h-4 sm:w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={nextMonth} className="h-8 w-8 sm:h-10 sm:w-10">
                        <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Calendar Grid */}
                  <div className="grid grid-cols-7 gap-1 mb-4">
                    {weekdays.map((day) => (
                      <div key={day} className="text-center text-xs text-gray-500 py-1">
                        {day}
                      </div>
                    ))}
                    {Array.from({ length: new Date(daysInMonth[0]).getDay() - 1 }, (_, i) => (
                      <div key={`empty-${i}`} className="text-center py-1"></div>
                    ))}
                    {daysInMonth.map((day, i) => {
                      const isSelected = isSameDay(day, selectedDate)
                      const hasAppointments = appointments.some((apt) => isSameDay(new Date(apt.date), day))
                      return (
                        <div
                          key={i}
                          className={cn(
                            "text-center py-1 rounded-full w-6 h-6 sm:w-8 sm:h-8 mx-auto flex items-center justify-center text-xs sm:text-sm cursor-pointer",
                            isSelected ? "bg-green-600 text-white" : hasAppointments ? "text-green-600" : "text-gray-500",
                            day.getMonth() !== currentDate.getMonth() && "opacity-50",
                          )}
                          onClick={() => handleDateSelect(day)}
                        >
                          {format(day, "d")}
                        </div>
                      )
                    })}
                  </div>

                  {/* Appointment Summary */}
                  <div className="space-y-2 mt-6">
                    <div className="flex justify-between items-center text-xs sm:text-sm">
                      <span>Online:</span>
                      <span>{appointmentCounts.online}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs sm:text-sm">
                      <span>In-Clinic:</span>
                      <span>{appointmentCounts.inClinic}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs sm:text-sm">
                      <span>Home Visits:</span>
                      <span>{appointmentCounts.homeVisits}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Appointments Table */}
          <Card className="bg-white shadow-sm">
            <CardContent className="p-4 sm:p-6">
              <div className="flex flex-wrap justify-between items-center mb-4">
                <div className="flex flex-wrap gap-2 mb-2 sm:mb-0">
                  <Button
                    variant={activeTab === "all" ? "default" : "outline"}
                    className="text-xs sm:text-sm px-3 py-2"
                    onClick={() => setActiveTab("all")}
                  >
                    All Appointments
                  </Button>
                  <Button
                    variant={activeTab === "upcoming" ? "default" : "outline"}
                    className="text-xs sm:text-sm px-3 py-2"
                    onClick={() => setActiveTab("upcoming")}
                  >
                    Upcoming
                  </Button>
                  <Button
                    variant={activeTab === "completed" ? "default" : "outline"}
                    className="text-xs sm:text-sm px-3 py-2"
                    onClick={() => setActiveTab("completed")}
                  >
                    Completed
                  </Button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px]">
                  <thead>
                    <tr className="text-left text-gray-500 text-xs sm:text-sm">
                      <th className="pb-2 font-medium">Patient Name</th>
                      <th className="pb-2 font-medium">Date</th>
                      <th className="pb-2 font-medium">Time</th>
                      <th className="pb-2 font-medium">Format</th>
                      <th className="pb-2 font-medium"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAppointments.map((appointment) => (
                      <tr
                        key={appointment.id}
                        className="border-t hover:bg-gray-50 cursor-pointer"
                        onClick={() => handleAppointmentClick(appointment.id)}
                      >
                        <td className="py-3 sm:py-4">
                          <div className="flex items-center">
                            <Avatar className="h-6 w-6 sm:h-8 sm:w-8 mr-2">
                              <AvatarImage
                                src={appointment.patient.avatar || "/placeholder.svg"}
                                alt={appointment.patient.name}
                              />
                              <AvatarFallback className="text-xs">
                                {appointment.patient.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <span className="text-xs sm:text-sm">{appointment.patient.name}</span>
                          </div>
                        </td>
                        <td className="py-3 sm:py-4 text-xs sm:text-sm">{format(new Date(appointment.date), "dd.MM.yyyy")}</td>
                        <td className="py-3 sm:py-4 text-xs sm:text-sm">{appointment.time}</td>
                        <td className="py-3 sm:py-4">
                          <Badge
                            className={`text-xs ${
                              appointment.format === "Online"
                                ? "bg-green-100 text-green-800 hover:bg-green-100"
                                : "bg-purple-100 text-purple-800 hover:bg-purple-100"
                            }`}
                          >
                            {appointment.format}
                          </Badge>
                        </td>
                        <td className="py-3 sm:py-4 text-right">
                          <Button variant="ghost" size="icon" className="h-6 w-6 sm:h-8 sm:w-8">
                            <MoreHorizontal className="h-3 w-3 sm:h-4 sm:w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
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
