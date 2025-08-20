"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Heart,
  Users,
  UserCheck,
  Bell,
  Settings,
  LogOut,
  ChevronDown,
  Search,
  Plus,
  Edit,
  Trash2,
  MoreHorizontal,
  Filter,
  Download,
  ArrowLeft,
  Stethoscope,
  UserPlus,
  Shield,
  CheckCircle,
  Clock,
  XCircle,
} from "lucide-react"

export default function ManageUsersPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [activeTab, setActiveTab] = useState("patients")
  const [unreadNotifications] = useState(5)
  const [statusFilter, setStatusFilter] = useState("all")
  const [showFilterDropdown, setShowFilterDropdown] = useState(false)

  // Sample data for different user types
  const patients = [
    {
      id: 1,
      name: "John Smith",
      email: "john.smith@email.com",
      phone: "+1 (555) 123-4567",
      joinDate: "2024-01-15",
      status: "Active",
      consultations: 12,
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      id: 2,
      name: "Sarah Johnson",
      email: "sarah.j@email.com",
      phone: "+1 (555) 234-5678",
      joinDate: "2024-02-20",
      status: "Active",
      consultations: 8,
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      id: 3,
      name: "Michael Brown",
      email: "m.brown@email.com",
      phone: "+1 (555) 345-6789",
      joinDate: "2024-03-10",
      status: "Inactive",
      consultations: 3,
      avatar: "/placeholder.svg?height=40&width=40",
    },
  ]

  const doctors = [
    {
      id: 1,
      name: "Dr. Emily Wilson",
      email: "e.wilson@medicare.com",
      phone: "+1 (555) 987-6543",
      specialty: "Cardiologist",
      license: "MD123456",
      joinDate: "2023-06-15",
      status: "Active",
      rating: 4.9,
      consultations: 247,
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      id: 2,
      name: "Dr. James Chen",
      email: "j.chen@medicare.com",
      phone: "+1 (555) 876-5432",
      specialty: "Dermatologist",
      license: "MD789012",
      joinDate: "2023-08-20",
      status: "Active",
      rating: 4.8,
      consultations: 189,
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      id: 3,
      name: "Dr. Maria Rodriguez",
      email: "m.rodriguez@medicare.com",
      phone: "+1 (555) 765-4321",
      specialty: "Pediatrician",
      license: "MD345678",
      joinDate: "2023-09-10",
      status: "Pending",
      rating: 4.7,
      consultations: 156,
      avatar: "/placeholder.svg?height=40&width=40",
    },
  ]

  const nurses = [
    {
      id: 1,
      name: "Lisa Anderson",
      email: "l.anderson@medicare.com",
      phone: "+1 (555) 654-3210",
      department: "Emergency",
      license: "RN567890",
      joinDate: "2023-07-01",
      status: "Active",
      shift: "Day Shift",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      id: 2,
      name: "Robert Taylor",
      email: "r.taylor@medicare.com",
      phone: "+1 (555) 543-2109",
      department: "ICU",
      license: "RN678901",
      joinDate: "2023-08-15",
      status: "Active",
      shift: "Night Shift",
      avatar: "/placeholder.svg?height=40&width=40",
    },
  ]

  const employees = [
    {
      id: 1,
      name: "David Wilson",
      email: "d.wilson@medicare.com",
      phone: "+1 (555) 432-1098",
      department: "IT Support",
      position: "System Administrator",
      joinDate: "2023-05-10",
      status: "Active",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      id: 2,
      name: "Jennifer Lee",
      email: "j.lee@medicare.com",
      phone: "+1 (555) 321-0987",
      department: "Customer Service",
      position: "Support Manager",
      joinDate: "2023-04-20",
      status: "Active",
      avatar: "/placeholder.svg?height=40&width=40",
    },
  ]

  const handleEditUser = (userId: number, userType: string) => {
    console.log(`Editing ${userType} with ID: ${userId}`)
    alert(`Edit ${userType} functionality would open here`)
  }

  const handleDeleteUser = (userId: number, userType: string) => {
    console.log(`Deleting ${userType} with ID: ${userId}`)
    if (confirm(`Are you sure you want to delete this ${userType}?`)) {
      alert(`${userType} deleted successfully`)
    }
  }

  const renderUserTable = (users: any[], userType: string) => {
    const filteredUsers = users.filter((user) => {
      const matchesSearch = 
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (user.phone && user.phone.includes(searchTerm)) ||
        (user.specialty && user.specialty.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (user.department && user.department.toLowerCase().includes(searchTerm.toLowerCase()))
      
      const matchesFilter = 
        statusFilter === "all" || 
        user.status.toLowerCase() === statusFilter.toLowerCase()
      
      return matchesSearch && matchesFilter
    })

    return (
      <div className="space-y-4">
        {filteredUsers.map((user) => (
          <Card key={user.id} className="border border-gray-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={user.avatar || "/placeholder.svg"} />
                    <AvatarFallback className="bg-green-100 text-green-600">
                      {user.name
                        .split(" ")
                        .map((n: string) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold text-gray-900">{user.name}</h3>
                    <p className="text-sm text-gray-600">{user.email}</p>
                    <p className="text-sm text-gray-500">{user.phone}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    {userType === "patients" && (
                      <>
                        <p className="text-sm font-medium text-gray-900">{user.consultations} consultations</p>
                        <p className="text-xs text-gray-500">Joined {user.joinDate}</p>
                      </>
                    )}
                    {userType === "doctors" && (
                      <>
                        <p className="text-sm font-medium text-gray-900">{user.specialty}</p>
                        <p className="text-xs text-gray-500">License: {user.license}</p>
                        <p className="text-xs text-gray-500">Rating: {user.rating}/5.0</p>
                      </>
                    )}
                    {userType === "nurses" && (
                      <>
                        <p className="text-sm font-medium text-gray-900">{user.department}</p>
                        <p className="text-xs text-gray-500">License: {user.license}</p>
                        <p className="text-xs text-gray-500">{user.shift}</p>
                      </>
                    )}
                    {userType === "employees" && (
                      <>
                        <p className="text-sm font-medium text-gray-900">{user.position}</p>
                        <p className="text-xs text-gray-500">{user.department}</p>
                        <p className="text-xs text-gray-500">Joined {user.joinDate}</p>
                      </>
                    )}
                  </div>

                  <Badge
                    className={
                      user.status === "Active"
                        ? "bg-green-100 text-green-800"
                        : user.status === "Pending"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-red-100 text-red-800"
                    }
                  >
                    {user.status}
                  </Badge>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => handleEditUser(user.id, userType)}>
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <UserCheck className="h-4 w-4 mr-2" />
                        View Profile
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => handleDeleteUser(user.id, userType)} className="text-red-600">
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo and Back */}
            <div className="flex items-center space-x-4">
              <Link href="/admin/dashboard" className="flex items-center text-gray-600 hover:text-gray-900">
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back to Dashboard
              </Link>
              <div className="h-6 w-px bg-gray-300" />
              <Link href="/" className="flex items-center">
                <Heart className="h-8 w-8 text-green-600" />
                <span className="ml-2 text-xl font-bold text-gray-900">Medicare</span>
              </Link>
            </div>

            {/* Right side actions */}
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                size="icon" 
                className="text-gray-600 hover:text-gray-900"
                onClick={() => {
                  const searchInput = document.querySelector('input[placeholder*="Search users"]') as HTMLInputElement
                  if (searchInput) {
                    searchInput.focus()
                  }
                }}
              >
                <Search className="h-5 w-5" />
              </Button>

              <Link href="/admin/notifications">
                <Button variant="ghost" size="icon" className="text-gray-600 hover:text-gray-900 relative">
                  <Bell className="h-5 w-5" />
                  {unreadNotifications > 0 && (
                    <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                      {unreadNotifications}
                    </span>
                  )}
                </Button>
              </Link>

              <Link href="/admin/settings">
                <Button variant="ghost" size="icon" className="text-gray-600 hover:text-gray-900">
                  <Settings className="h-5 w-5" />
                </Button>
              </Link>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center space-x-2 hover:bg-gray-100">
                    <Avatar className="w-8 h-8">
                      <AvatarImage src="/placeholder.svg?height=32&width=32" alt="Admin" />
                      <AvatarFallback className="bg-green-100 text-green-600">AD</AvatarFallback>
                    </Avatar>
                    <ChevronDown className="h-4 w-4 text-gray-500" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem>
                    <Users className="h-4 w-4 mr-2" />
                    My Profile
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-red-600">
                    <LogOut className="h-4 w-4 mr-2" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Manage Users</h1>
              <p className="text-gray-600">Manage patients, doctors, nurses, and employees</p>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="outline" className="text-green-600 hover:text-green-700 bg-transparent">
                <Download className="h-4 w-4 mr-2" />
                Export Users
              </Button>
              <Button className="bg-green-600 hover:bg-green-700 text-white">
                <Plus className="h-4 w-4 mr-2" />
                Add User
              </Button>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search users by name or email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <DropdownMenu open={showFilterDropdown} onOpenChange={setShowFilterDropdown}>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="bg-transparent">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                    {statusFilter !== "all" && (
                      <span className="ml-1 text-xs bg-green-100 text-green-800 px-1 rounded-full">
                        {statusFilter}
                      </span>
                    )}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem 
                    onClick={() => setStatusFilter("all")}
                    className={statusFilter === "all" ? "bg-green-50" : ""}
                  >
                    <CheckCircle className={`h-4 w-4 mr-2 ${statusFilter === "all" ? "text-green-600" : "text-transparent"}`} />
                    All Status
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    onClick={() => setStatusFilter("active")}
                    className={statusFilter === "active" ? "bg-green-50" : ""}
                  >
                    <CheckCircle className={`h-4 w-4 mr-2 ${statusFilter === "active" ? "text-green-600" : "text-transparent"}`} />
                    Active
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    onClick={() => setStatusFilter("pending")}
                    className={statusFilter === "pending" ? "bg-green-50" : ""}
                  >
                    <Clock className={`h-4 w-4 mr-2 ${statusFilter === "pending" ? "text-green-600" : "text-transparent"}`} />
                    Pending
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    onClick={() => setStatusFilter("inactive")}
                    className={statusFilter === "inactive" ? "bg-green-50" : ""}
                  >
                    <XCircle className={`h-4 w-4 mr-2 ${statusFilter === "inactive" ? "text-green-600" : "text-transparent"}`} />
                    Inactive
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </CardContent>
        </Card>

        {/* User Management Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="patients" className="flex items-center space-x-2">
              <Users className="h-4 w-4" />
              <span>Patients ({patients.length})</span>
            </TabsTrigger>
            <TabsTrigger value="doctors" className="flex items-center space-x-2">
              <Stethoscope className="h-4 w-4" />
              <span>Doctors ({doctors.length})</span>
            </TabsTrigger>
            <TabsTrigger value="nurses" className="flex items-center space-x-2">
              <UserPlus className="h-4 w-4" />
              <span>Nurses ({nurses.length})</span>
            </TabsTrigger>
            <TabsTrigger value="employees" className="flex items-center space-x-2">
              <Shield className="h-4 w-4" />
              <span>Employees ({employees.length})</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="patients" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Patient Management</CardTitle>
                <CardDescription>Manage patient accounts and their medical records</CardDescription>
              </CardHeader>
              <CardContent>{renderUserTable(patients, "patients")}</CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="doctors" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Doctor Management</CardTitle>
                <CardDescription>Manage doctor profiles, licenses, and verification status</CardDescription>
              </CardHeader>
              <CardContent>{renderUserTable(doctors, "doctors")}</CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="nurses" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Nurse Management</CardTitle>
                <CardDescription>Manage nursing staff, departments, and schedules</CardDescription>
              </CardHeader>
              <CardContent>{renderUserTable(nurses, "nurses")}</CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="employees" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Employee Management</CardTitle>
                <CardDescription>Manage administrative and support staff</CardDescription>
              </CardHeader>
              <CardContent>{renderUserTable(employees, "employees")}</CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
