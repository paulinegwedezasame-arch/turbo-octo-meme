"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { format } from "date-fns"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Calendar } from "@/components/ui/calendar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CalendarIcon, Clock, Search, Filter, Plus, Video, MessageSquare, MoreHorizontal, FileText } from "lucide-react"
import { Sidebar } from "@/components/layout/sidebar"

export default function DoctorAppointmentsPage() {
  const router = useRouter()
  const [date, setDate] = useState<Date | undefined>(new Date())
  const [searchQuery, setSearchQuery] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [formatFilter, setFormatFilter] = useState<'all'|'online'|'in-clinic'>("all")

  // Sample appointments data
  const appointments = [
    {
      id: 1,
      patient: {
        name: "Anita Clark",
        avatar: "/placeholder.svg?height=40&width=40&text=AC",
        age: 34,
        gender: "Female",
      },
      date: "2025-03-18",
      time: "09:00 - 10:00",
      format: "Online",
      status: "upcoming",
      reason: "Annual checkup",
      meetLink: "https://meet.google.com/abc-defg-hij",
    },
    {
      id: 2,
      patient: {
        name: "Jessica Taylor",
        avatar: "/placeholder.svg?height=40&width=40&text=JT",
        age: 28,
        gender: "Female",
      },
      date: "2025-03-18",
      time: "11:00 - 12:00",
      format: "In-Clinic",
      status: "upcoming",
      reason: "Migraine follow-up",
    },
    {
      id: 3,
      patient: {
        name: "Olivia Moore",
        avatar: "/placeholder.svg?height=40&width=40&text=OM",
        age: 42,
        gender: "Female",
      },
      date: "2025-03-18",
      time: "12:00 - 13:00",
      format: "In-Clinic",
      status: "upcoming",
      reason: "Diabetes management",
    },
    {
      id: 4,
      patient: {
        name: "Tom Davis",
        avatar: "/placeholder.svg?height=40&width=40&text=TD",
        age: 56,
        gender: "Male",
      },
      date: "2025-03-18",
      time: "15:00 - 15:30",
      format: "Online",
      status: "upcoming",
      reason: "Blood pressure check",
      meetLink: "https://meet.google.com/xyz-uvwx-yz",
    },
    {
      id: 5,
      patient: {
        name: "Andrew Smith",
        avatar: "/placeholder.svg?height=40&width=40&text=AS",
        age: 31,
        gender: "Male",
      },
      date: "2025-03-18",
      time: "15:30 - 16:00",
      format: "In-Clinic",
      status: "upcoming",
      reason: "Skin rash examination",
    },
    {
      id: 6,
      patient: {
        name: "Michael Brown",
        avatar: "/placeholder.svg?height=40&width=40&text=MB",
        age: 45,
        gender: "Male",
      },
      date: "2025-03-17",
      time: "10:00 - 11:00",
      format: "Online",
      status: "completed",
      reason: "Post-surgery follow-up",
    },
    {
      id: 7,
      patient: {
        name: "Emma Wilson",
        avatar: "/placeholder.svg?height=40&width=40&text=EW",
        age: 29,
        gender: "Female",
      },
      date: "2025-03-19",
      time: "14:00 - 15:00",
      format: "In-Clinic",
      status: "upcoming",
      reason: "Pregnancy checkup",
    },
    {
      id: 8,
      patient: {
        name: "Robert Johnson",
        avatar: "/placeholder.svg?height=40&width=40&text=RJ",
        age: 62,
        gender: "Male",
      },
      date: "2025-03-16",
      time: "11:30 - 12:30",
      format: "Online",
      status: "cancelled",
      reason: "Heart condition follow-up",
    },
  ]

  // Filter appointments based on search, date, and status
  const filteredAppointments = appointments.filter((appointment) => {
    const matchesFormat = formatFilter === 'all' ? true : (formatFilter === 'online' ? appointment.format === 'Online' : appointment.format === 'In-Clinic')
    const matchesSearch = appointment.patient.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesDate = date ? appointment.date === format(date, "yyyy-MM-dd") : true
    const matchesStatus = filterStatus === "all" || appointment.status === filterStatus
    return matchesSearch && matchesDate && matchesStatus && matchesFormat
  })

  // Function to get status badge
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "upcoming":
        return <Badge className="bg-green-100 text-green-800">Upcoming</Badge>
      case "completed":
        return <Badge className="bg-blue-100 text-blue-800">Completed</Badge>
      case "cancelled":
        return <Badge className="bg-red-100 text-red-800">Cancelled</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800">{status}</Badge>
    }
  }

  // Handle appointment click
  const handleAppointmentClick = (appointmentId: number) => {
    router.push(`/doctor/appointments/${appointmentId}`)
  }

  // Handle join meeting
  const handleJoinMeeting = (meetLink: string, e: React.MouseEvent) => {
    e.stopPropagation()
    window.open(meetLink, "_blank")
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar userRole="practitioner" />

      <div className="flex-1 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Appointments</h1>
              <p className="text-gray-600">Manage your patient appointments</p>
            </div>
            <div className="mt-4 md:mt-0">
              <Button className="bg-green-600 hover:bg-green-700">
                <Plus className="h-4 w-4 mr-2" />
                New Appointment
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Filters */}
            <div className="lg:col-span-1 space-y-6 md:sticky md:top-6 h-fit">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Filters</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-1 block">Search Patient</label>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        placeholder="Patient name"
                        className="pl-9"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-1 block">Date</label>
                    <div className="border border-gray-200 rounded-md p-2 bg-white">
                      <Calendar 
                        mode="single" 
                        selected={date} 
                        onSelect={setDate} 
                        className="w-full scale-90 origin-center"
                        classNames={{
                          months: "flex w-full flex-col space-y-2",
                          month: "space-y-2 w-full flex flex-col",
                          caption: "flex justify-center pt-1 relative items-center mb-2",
                          caption_label: "text-xs font-medium",
                          nav: "space-x-1 flex items-center",
                          nav_button: "h-6 w-6 bg-transparent p-0 opacity-50 hover:opacity-100 border border-gray-300 rounded hover:bg-gray-50",
                          nav_button_previous: "absolute left-1",
                          nav_button_next: "absolute right-1",
                          table: "w-full border-collapse space-y-0",
                          head_row: "flex justify-between w-full mb-1",
                          head_cell: "text-gray-500 rounded w-6 font-normal text-xs text-center p-0 flex items-center justify-center",
                          row: "flex w-full mt-0",
                          cell: "relative p-0 text-center text-xs focus-within:relative focus-within:z-20 flex-1 flex items-center justify-center",
                          day: "h-6 w-6 p-0 font-normal hover:bg-green-100 rounded transition-colors flex items-center justify-center text-xs",
                          day_range_end: "day-range-end",
                          day_selected: "bg-green-600 text-white hover:bg-green-600 hover:text-white focus:bg-green-600 focus:text-white",
                          day_today: "bg-green-100 text-green-900 font-medium",
                          day_outside: "text-gray-400 opacity-50",
                          day_disabled: "text-gray-300 opacity-50",
                          day_range_middle: "aria-selected:bg-green-100 aria-selected:text-green-900",
                          day_hidden: "invisible",
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-1 block">Status</label>
                    <Select value={filterStatus} onValueChange={setFilterStatus}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All</SelectItem>
                        <SelectItem value="upcoming">Upcoming</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                        <SelectItem value="cancelled">Cancelled</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-1 block">Format</label>
                    <div className="flex flex-wrap gap-2">
                      <Badge onClick={() => setFormatFilter('all')} className={`cursor-pointer ${formatFilter==='all' ? 'bg-green-100 text-green-800' : 'bg-transparent border'}`}>
                        All
                      </Badge>
                      <Badge onClick={() => setFormatFilter('online')} className={`cursor-pointer ${formatFilter==='online' ? 'bg-green-100 text-green-800' : 'bg-transparent border'}`}>
                        Online
                      </Badge>
                      <Badge onClick={() => setFormatFilter('in-clinic')} className={`cursor-pointer ${formatFilter==='in-clinic' ? 'bg-green-100 text-green-800' : 'bg-transparent border'}`}>
                        In-Clinic
                      </Badge>
                    </div>
                  </div>

                  <Button variant="outline" className="w-full bg-transparent" onClick={() => { setSearchQuery(''); setDate(undefined); setFilterStatus('all'); setFormatFilter('all'); }}>
                    <Filter className="h-4 w-4 mr-2" />
                    Reset Filters
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Appointments</span>
                      <span className="font-medium">{appointments.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Upcoming</span>
                      <span className="font-medium">{appointments.filter((a) => a.status === "upcoming").length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Completed</span>
                      <span className="font-medium">{appointments.filter((a) => a.status === "completed").length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Cancelled</span>
                      <span className="font-medium">{appointments.filter((a) => a.status === "cancelled").length}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Appointments List */}
            <div className="lg:col-span-3">
              <Card>
                <CardContent className="p-6">
                  <Tabs defaultValue="all" className="w-full">
                    <TabsList className="grid w-full grid-cols-4 mb-6">
                      <TabsTrigger value="all" className="text-sm">
                        All ({appointments.length})
                      </TabsTrigger>
                      <TabsTrigger value="upcoming" className="text-sm">
                        Upcoming ({appointments.filter((a) => a.status === "upcoming").length})
                      </TabsTrigger>
                      <TabsTrigger value="completed" className="text-sm">
                        Completed ({appointments.filter((a) => a.status === "completed").length})
                      </TabsTrigger>
                      <TabsTrigger value="cancelled" className="text-sm">
                        Cancelled ({appointments.filter((a) => a.status === "cancelled").length})
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="all" className="space-y-4">
                      {filteredAppointments.length === 0 ? (
                        <div className="text-center py-12">
                          <CalendarIcon className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                          <h3 className="text-lg font-medium text-gray-900 mb-2">No appointments found</h3>
                          <p className="text-gray-600 mb-4">Try adjusting your filters or create a new appointment.</p>
                        </div>
                      ) : (
                        filteredAppointments.map((appointment) => (
                          <div
                            key={appointment.id}
                            className="border rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                            onClick={() => handleAppointmentClick(appointment.id)}
                          >
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                              <div className="flex items-start gap-4">
                                <Avatar className="h-12 w-12">
                                  <AvatarImage
                                    src={appointment.patient.avatar || "/placeholder.svg"}
                                    alt={appointment.patient.name}
                                  />
                                  <AvatarFallback>
                                    {appointment.patient.name
                                      .split(" ")
                                      .map((n) => n[0])
                                      .join("")}
                                  </AvatarFallback>
                                </Avatar>

                                <div>
                                  <h4 className="font-medium text-gray-900">{appointment.patient.name}</h4>
                                  <p className="text-sm text-gray-600">
                                    {appointment.patient.age} years, {appointment.patient.gender}
                                  </p>
                                  <p className="text-sm text-gray-600 mt-1">{appointment.reason}</p>
                                  <div className="flex items-center mt-2 space-x-4">
                                    <div className="flex items-center">
                                      <CalendarIcon className="h-3 w-3 text-gray-400 mr-1" />
                                      <span className="text-xs text-gray-500">
                                        {format(new Date(appointment.date), "dd MMM yyyy")}
                                      </span>
                                    </div>
                                    <div className="flex items-center">
                                      <Clock className="h-3 w-3 text-gray-400 mr-1" />
                                      <span className="text-xs text-gray-500">{appointment.time}</span>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              <div className="flex flex-col items-end gap-2">
                                <div className="flex items-center space-x-2">
                                  <Badge
                                    className={
                                      appointment.format === "Online"
                                        ? "bg-green-100 text-green-800"
                                        : "bg-purple-100 text-purple-800"
                                    }
                                  >
                                    {appointment.format}
                                  </Badge>
                                  {getStatusBadge(appointment.status)}
                                </div>

                                <div className="flex space-x-2 mt-2">
                                  {appointment.format === "Online" && appointment.status === "upcoming" && (
                                    <Button
                                      size="sm"
                                      className="bg-green-600 hover:bg-green-700"
                                      onClick={(e) => handleJoinMeeting(appointment.meetLink!, e)}
                                    >
                                      <Video className="h-3 w-3 mr-1" />
                                      Join Meeting
                                    </Button>
                                  )}
                                  <Button size="sm" variant="outline">
                                    <MessageSquare className="h-3 w-3 mr-1" />
                                    Message
                                  </Button>
                                  <Button size="sm" variant="ghost">
                                    <MoreHorizontal className="h-3 w-3" />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                    </TabsContent>

                    <TabsContent value="upcoming" className="space-y-4">
                      {/* Similar content as "all" but filtered for upcoming */}
                      {filteredAppointments
                        .filter((a) => a.status === "upcoming")
                        .map((appointment) => (
                          <div
                            key={appointment.id}
                            className="border rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                            onClick={() => handleAppointmentClick(appointment.id)}
                          >
                            {/* Same content structure as above */}
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                              <div className="flex items-start gap-4">
                                <Avatar className="h-12 w-12">
                                  <AvatarImage
                                    src={appointment.patient.avatar || "/placeholder.svg"}
                                    alt={appointment.patient.name}
                                  />
                                  <AvatarFallback>
                                    {appointment.patient.name
                                      .split(" ")
                                      .map((n) => n[0])
                                      .join("")}
                                  </AvatarFallback>
                                </Avatar>

                                <div>
                                  <h4 className="font-medium text-gray-900">{appointment.patient.name}</h4>
                                  <p className="text-sm text-gray-600">
                                    {appointment.patient.age} years, {appointment.patient.gender}
                                  </p>
                                  <p className="text-sm text-gray-600 mt-1">{appointment.reason}</p>
                                  <div className="flex items-center mt-2 space-x-4">
                                    <div className="flex items-center">
                                      <CalendarIcon className="h-3 w-3 text-gray-400 mr-1" />
                                      <span className="text-xs text-gray-500">
                                        {format(new Date(appointment.date), "dd MMM yyyy")}
                                      </span>
                                    </div>
                                    <div className="flex items-center">
                                      <Clock className="h-3 w-3 text-gray-400 mr-1" />
                                      <span className="text-xs text-gray-500">{appointment.time}</span>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              <div className="flex flex-col items-end gap-2">
                                <div className="flex items-center space-x-2">
                                  <Badge
                                    className={
                                      appointment.format === "Online"
                                        ? "bg-green-100 text-green-800"
                                        : "bg-purple-100 text-purple-800"
                                    }
                                  >
                                    {appointment.format}
                                  </Badge>
                                  {getStatusBadge(appointment.status)}
                                </div>

                                <div className="flex space-x-2 mt-2">
                                  {appointment.format === "Online" && (
                                    <Button
                                      size="sm"
                                      className="bg-green-600 hover:bg-green-700"
                                      onClick={(e) => handleJoinMeeting(appointment.meetLink!, e)}
                                    >
                                      <Video className="h-3 w-3 mr-1" />
                                      Join Meeting
                                    </Button>
                                  )}
                                  <Button size="sm" variant="outline">
                                    <MessageSquare className="h-3 w-3 mr-1" />
                                    Message
                                  </Button>
                                  <Button size="sm" variant="ghost">
                                    <MoreHorizontal className="h-3 w-3" />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                    </TabsContent>

                    <TabsContent value="completed" className="space-y-4">
                      {/* Similar content as "all" but filtered for completed */}
                      {filteredAppointments
                        .filter((a) => a.status === "completed")
                        .map((appointment) => (
                          <div
                            key={appointment.id}
                            className="border rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                            onClick={() => handleAppointmentClick(appointment.id)}
                          >
                            {/* Same content structure as above */}
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                              <div className="flex items-start gap-4">
                                <Avatar className="h-12 w-12">
                                  <AvatarImage
                                    src={appointment.patient.avatar || "/placeholder.svg"}
                                    alt={appointment.patient.name}
                                  />
                                  <AvatarFallback>
                                    {appointment.patient.name
                                      .split(" ")
                                      .map((n) => n[0])
                                      .join("")}
                                  </AvatarFallback>
                                </Avatar>

                                <div>
                                  <h4 className="font-medium text-gray-900">{appointment.patient.name}</h4>
                                  <p className="text-sm text-gray-600">
                                    {appointment.patient.age} years, {appointment.patient.gender}
                                  </p>
                                  <p className="text-sm text-gray-600 mt-1">{appointment.reason}</p>
                                  <div className="flex items-center mt-2 space-x-4">
                                    <div className="flex items-center">
                                      <CalendarIcon className="h-3 w-3 text-gray-400 mr-1" />
                                      <span className="text-xs text-gray-500">
                                        {format(new Date(appointment.date), "dd MMM yyyy")}
                                      </span>
                                    </div>
                                    <div className="flex items-center">
                                      <Clock className="h-3 w-3 text-gray-400 mr-1" />
                                      <span className="text-xs text-gray-500">{appointment.time}</span>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              <div className="flex flex-col items-end gap-2">
                                <div className="flex items-center space-x-2">
                                  <Badge
                                    className={
                                      appointment.format === "Online"
                                        ? "bg-green-100 text-green-800"
                                        : "bg-purple-100 text-purple-800"
                                    }
                                  >
                                    {appointment.format}
                                  </Badge>
                                  {getStatusBadge(appointment.status)}
                                </div>

                                <div className="flex space-x-2 mt-2">
                                  <Button size="sm" variant="outline">
                                    <FileText className="h-3 w-3 mr-1" />
                                    View Notes
                                  </Button>
                                  <Button size="sm" variant="ghost">
                                    <MoreHorizontal className="h-3 w-3" />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                    </TabsContent>

                    <TabsContent value="cancelled" className="space-y-4">
                      {/* Similar content as "all" but filtered for cancelled */}
                      {filteredAppointments
                        .filter((a) => a.status === "cancelled")
                        .map((appointment) => (
                          <div
                            key={appointment.id}
                            className="border rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                            onClick={() => handleAppointmentClick(appointment.id)}
                          >
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                              <div className="flex items-start gap-4">
                                <Avatar className="h-12 w-12">
                                  <AvatarImage
                                    src={appointment.patient.avatar || "/placeholder.svg"}
                                    alt={appointment.patient.name}
                                  />
                                  <AvatarFallback>
                                    {appointment.patient.name
                                      .split(" ")
                                      .map((n) => n[0])
                                      .join("")}
                                  </AvatarFallback>
                                </Avatar>

                                <div>
                                  <h4 className="font-medium text-gray-900">{appointment.patient.name}</h4>
                                  <p className="text-sm text-gray-600">
                                    {appointment.patient.age} years, {appointment.patient.gender}
                                  </p>
                                  <p className="text-sm text-gray-600 mt-1">{appointment.reason}</p>
                                  <div className="flex items-center mt-2 space-x-4">
                                    <div className="flex items-center">
                                      <CalendarIcon className="h-3 w-3 text-gray-400 mr-1" />
                                      <span className="text-xs text-gray-500">
                                        {format(new Date(appointment.date), "dd MMM yyyy")}
                                      </span>
                                    </div>
                                    <div className="flex items-center">
                                      <Clock className="h-3 w-3 text-gray-400 mr-1" />
                                      <span className="text-xs text-gray-500">{appointment.time}</span>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              <div className="flex flex-col items-end gap-2">
                                <div className="flex items-center space-x-2">
                                  <Badge
                                    className={
                                      appointment.format === "Online"
                                        ? "bg-green-100 text-green-800"
                                        : "bg-purple-100 text-purple-800"
                                    }
                                  >
                                    {appointment.format}
                                  </Badge>
                                  {getStatusBadge(appointment.status)}
                                </div>

                                <div className="flex space-x-2 mt-2">
                                  <Button size="sm" className="bg-green-600 hover:bg-green-700">
                                    <CalendarIcon className="h-3 w-3 mr-1" />
                                    Reschedule
                                  </Button>
                                  <Button size="sm" variant="ghost">
                                    <MoreHorizontal className="h-3 w-3" />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
