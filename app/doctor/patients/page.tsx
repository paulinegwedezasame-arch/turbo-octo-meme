"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Search, Plus, MoreHorizontal, Calendar, FileText, MessageSquare, Phone, Mail, User } from "lucide-react"
import { Sidebar } from "@/components/layout/sidebar"

export default function DoctorPatientsPage() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [filterGender, setFilterGender] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")

  // Sample patients data
  const patients = [
    {
      id: 1,
      name: "Anita Clark",
      avatar: "/placeholder.svg?height=40&width=40&text=AC",
      age: 34,
      gender: "Female",
      phone: "+1 (555) 123-4567",
      email: "anita.clark@example.com",
      lastVisit: "2025-03-18",
      condition: "Hypertension",
      status: "Active",
      upcomingAppointment: "2025-03-25",
    },
    {
      id: 2,
      name: "Jessica Taylor",
      avatar: "/placeholder.svg?height=40&width=40&text=JT",
      age: 28,
      gender: "Female",
      phone: "+1 (555) 234-5678",
      email: "jessica.taylor@example.com",
      lastVisit: "2025-03-15",
      condition: "Migraine",
      status: "Active",
      upcomingAppointment: "2025-03-29",
    },
    {
      id: 3,
      name: "Olivia Moore",
      avatar: "/placeholder.svg?height=40&width=40&text=OM",
      age: 42,
      gender: "Female",
      phone: "+1 (555) 345-6789",
      email: "olivia.moore@example.com",
      lastVisit: "2025-03-10",
      condition: "Diabetes Type 2",
      status: "Active",
      upcomingAppointment: "2025-03-24",
    },
    {
      id: 4,
      name: "Tom Davis",
      avatar: "/placeholder.svg?height=40&width=40&text=TD",
      age: 56,
      gender: "Male",
      phone: "+1 (555) 456-7890",
      email: "tom.davis@example.com",
      lastVisit: "2025-03-05",
      condition: "Hypertension",
      status: "Active",
      upcomingAppointment: "2025-03-26",
    },
    {
      id: 5,
      name: "Andrew Smith",
      avatar: "/placeholder.svg?height=40&width=40&text=AS",
      age: 31,
      gender: "Male",
      phone: "+1 (555) 567-8901",
      email: "andrew.smith@example.com",
      lastVisit: "2025-02-28",
      condition: "Eczema",
      status: "Active",
      upcomingAppointment: "2025-03-21",
    },
    {
      id: 6,
      name: "Michael Brown",
      avatar: "/placeholder.svg?height=40&width=40&text=MB",
      age: 45,
      gender: "Male",
      phone: "+1 (555) 678-9012",
      email: "michael.brown@example.com",
      lastVisit: "2025-02-20",
      condition: "Post-surgery recovery",
      status: "Inactive",
      upcomingAppointment: null,
    },
    {
      id: 7,
      name: "Emma Wilson",
      avatar: "/placeholder.svg?height=40&width=40&text=EW",
      age: 29,
      gender: "Female",
      phone: "+1 (555) 789-0123",
      email: "emma.wilson@example.com",
      lastVisit: "2025-03-01",
      condition: "Pregnancy",
      status: "Active",
      upcomingAppointment: "2025-03-22",
    },
    {
      id: 8,
      name: "Robert Johnson",
      avatar: "/placeholder.svg?height=40&width=40&text=RJ",
      age: 62,
      gender: "Male",
      phone: "+1 (555) 890-1234",
      email: "robert.johnson@example.com",
      lastVisit: "2025-02-15",
      condition: "Heart condition",
      status: "Inactive",
      upcomingAppointment: null,
    },
  ]

  // Filter patients based on search and filters
  const filteredPatients = patients.filter((patient) => {
    const matchesSearch = patient.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesGender = filterGender === "all" || patient.gender.toLowerCase() === filterGender.toLowerCase()
    const matchesStatus = filterStatus === "all" || patient.status.toLowerCase() === filterStatus.toLowerCase()
    return matchesSearch && matchesGender && matchesStatus
  })

  // Handle patient click
  const handlePatientClick = (patientId: number) => {
    router.push(`/doctor/patients/${patientId}`)
  }

  // Handle new patient
  const handleNewPatient = () => {
    router.push("/doctor/patients/new")
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar userRole="practitioner" />

      <div className="flex-1 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Patients</h1>
              <p className="text-gray-600">Manage your patient records</p>
            </div>
            <div className="mt-4 md:mt-0">
              <Button className="bg-green-600 hover:bg-green-700" onClick={handleNewPatient}>
                <Plus className="h-4 w-4 mr-2" />
                New Patient
              </Button>
            </div>
          </div>

          {/* Search and Filters */}
          <Card className="mb-6">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="md:col-span-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search patients by name"
                      className="pl-9"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                </div>
                <div>
                  <Select value={filterGender} onValueChange={setFilterGender}>
                    <SelectTrigger>
                      <SelectValue placeholder="Filter by gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Genders</SelectItem>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger>
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Patients List */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPatients.length === 0 ? (
              <div className="col-span-3 text-center py-12">
                <User className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No patients found</h3>
                <p className="text-gray-600 mb-4">Try adjusting your filters or add a new patient.</p>
                <Button className="bg-green-600 hover:bg-green-700" onClick={handleNewPatient}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add New Patient
                </Button>
              </div>
            ) : (
              filteredPatients.map((patient) => (
                <Card
                  key={patient.id}
                  className="hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => handlePatientClick(patient.id)}
                >
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={patient.avatar || "/placeholder.svg"} alt={patient.name} />
                          <AvatarFallback>
                            {patient.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="ml-3">
                          <h4 className="font-medium text-gray-900">{patient.name}</h4>
                          <p className="text-sm text-gray-600">
                            {patient.age} years, {patient.gender}
                          </p>
                        </div>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" onClick={(e) => e.stopPropagation()}>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>
                            <Calendar className="h-4 w-4 mr-2" />
                            Schedule Appointment
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <FileText className="h-4 w-4 mr-2" />
                            View Medical Records
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <MessageSquare className="h-4 w-4 mr-2" />
                            Send Message
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>

                    <div className="mt-4 space-y-2">
                      <div className="flex items-center text-sm">
                        <Phone className="h-4 w-4 text-gray-400 mr-2" />
                        <span>{patient.phone}</span>
                      </div>
                      <div className="flex items-center text-sm">
                        <Mail className="h-4 w-4 text-gray-400 mr-2" />
                        <span className="truncate">{patient.email}</span>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600">Condition:</span>
                        <span className="text-sm font-medium">{patient.condition}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Last Visit:</span>
                        <span className="text-sm">{new Date(patient.lastVisit).toLocaleDateString()}</span>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <Badge
                        className={
                          patient.status === "Active" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"
                        }
                      >
                        {patient.status}
                      </Badge>
                      {patient.upcomingAppointment && (
                        <div className="flex items-center text-xs text-green-600">
                          <Calendar className="h-3 w-3 mr-1" />
                          <span>Appointment: {new Date(patient.upcomingAppointment).toLocaleDateString()}</span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
