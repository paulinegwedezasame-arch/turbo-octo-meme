"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Activity,
  TestTube,
  Clock,
  CheckCircle,
  AlertTriangle,
  TrendingUp,
  FileText,
  Monitor,
  Settings,
  Bell,
  Heart,
  Search,
  Filter,
  Calendar,
  User,
  Upload,
  Download,
  Stethoscope,
  Microscope,
  Users,
} from "lucide-react"
import { Sidebar } from "@/components/layout/sidebar"
import { AIChatbot } from "@/components/ai-chatbot"
import { format } from "date-fns"

interface LabRequest {
  id: string
  patientName: string
  patientId: string
  doctorName: string
  testName: string
  testType: string
  priority: "routine" | "urgent" | "stat"
  status: "pending" | "registered" | "sample_collected" | "processing" | "results_ready" | "completed"
  requestedAt: string
  instructions: string
  appointmentId?: string
  estimatedTime?: string
  sampleType: string
  fastingRequired: boolean
}

export default function LabDashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const [labRequests, setLabRequests] = useState<LabRequest[]>([])
  const [filteredRequests, setFilteredRequests] = useState<LabRequest[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [priorityFilter, setPriorityFilter] = useState("all")

  // Sample data
  const metrics = {
    totalOrders: 142,
    pendingOrders: 23,
    completedToday: 45,
    equipmentOnline: 8,
    equipmentTotal: 10,
    avgProcessingTime: "4.2 hours",
    qualityScore: 98.5,
  }

  // Mock lab technician data
  const labTech = {
    name: "Sarah Johnson",
    id: "LAB001",
    shift: "Morning Shift",
    department: "Clinical Laboratory",
  }

  // Load lab requests from localStorage and add mock data
  useEffect(() => {
    const requests = JSON.parse(localStorage.getItem("labRequests") || "[]")
    
    // Add some mock data for demonstration
    const mockRequests: LabRequest[] = [
      {
        id: "LAB001",
        patientName: "John Smith",
        patientId: "PAT123",
        doctorName: "Dr. Sarah Wilson",
        testName: "Complete Blood Count (CBC)",
        testType: "Hematology",
        priority: "routine",
        status: "pending",
        requestedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        instructions: "Fasting not required. Patient has no known allergies.",
        sampleType: "Blood",
        fastingRequired: false,
        estimatedTime: "2-4 hours",
      },
      {
        id: "LAB002",
        patientName: "Jane Smith",
        patientId: "PAT124",
        doctorName: "Dr. Michael Chen",
        testName: "Lipid Panel",
        testType: "Chemistry",
        priority: "routine",
        status: "registered",
        requestedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
        instructions: "12-hour fasting required. Patient confirmed fasting status.",
        sampleType: "Blood",
        fastingRequired: true,
        estimatedTime: "1-2 hours",
      },
      {
        id: "LAB003",
        patientName: "Mike Wilson",
        patientId: "PAT125",
        doctorName: "Dr. Jennifer Lee",
        testName: "Thyroid Function Panel",
        testType: "Endocrinology",
        priority: "urgent",
        status: "sample_collected",
        requestedAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
        instructions: "Morning collection preferred. No special preparation required.",
        sampleType: "Blood",
        fastingRequired: false,
        estimatedTime: "4-6 hours",
      },
      {
        id: "LAB004",
        patientName: "Emily Davis",
        patientId: "PAT126",
        doctorName: "Dr. Robert Kim",
        testName: "Liver Function Tests",
        testType: "Chemistry",
        priority: "stat",
        status: "processing",
        requestedAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
        instructions: "Urgent - Patient presenting with abdominal pain.",
        sampleType: "Blood",
        fastingRequired: false,
        estimatedTime: "1-2 hours",
      },
    ]

    const allRequests = [...requests, ...mockRequests]
    setLabRequests(allRequests)
    setFilteredRequests(allRequests)
  }, [])

  // Filter requests based on search and filters
  useEffect(() => {
    let filtered = labRequests

    if (searchTerm) {
      filtered = filtered.filter(
        (request) =>
          request.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          request.testName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          request.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          request.patientId.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((request) => request.status === statusFilter)
    }

    if (priorityFilter !== "all") {
      filtered = filtered.filter((request) => request.priority === priorityFilter)
    }

    setFilteredRequests(filtered)
  }, [labRequests, searchTerm, statusFilter, priorityFilter])

  const updateRequestStatus = (requestId: string, newStatus: LabRequest["status"]) => {
    setLabRequests((prev) =>
      prev.map((request) =>
        request.id === requestId
          ? { ...request, status: newStatus }
          : request
      )
    )

    // Update localStorage
    const updatedRequests = labRequests.map((request) =>
      request.id === requestId
        ? { ...request, status: newStatus }
        : request
    )
    localStorage.setItem("labRequests", JSON.stringify(updatedRequests))

    // Send notification to patient and doctor (mock)
    console.log(`Notification sent: Lab request ${requestId} status updated to ${newStatus}`)
  }

  const recentOrders = [
    {
      id: "ORD-2024-001",
      patient: "John Smith",
      tests: ["CBC", "Lipid Panel"],
      priority: "Normal",
      status: "Processing",
      received: "2 hours ago",
    },
    {
      id: "ORD-2024-002",
      patient: "Sarah Johnson",
      tests: ["Glucose", "HbA1c"],
      priority: "Urgent",
      status: "Sample Collected",
      received: "4 hours ago",
    },
    {
      id: "ORD-2024-003",
      patient: "Michael Brown",
      tests: ["Thyroid Panel"],
      priority: "Normal",
      status: "Completed",
      received: "6 hours ago",
    },
  ]

  const equipmentStatus = [
    {
      name: "Chemistry Analyzer Pro",
      type: "Chemistry",
      status: "Online",
      utilization: 85,
      lastMaintenance: "2 days ago",
    },
    {
      name: "Hematology Counter",
      type: "Hematology",
      status: "Online",
      utilization: 72,
      lastMaintenance: "5 days ago",
    },
    {
      name: "PCR Machine",
      type: "Molecular",
      status: "Maintenance",
      utilization: 0,
      lastMaintenance: "Today",
    },
    {
      name: "Immunoassay System",
      type: "Immunology",
      status: "Online",
      utilization: 91,
      lastMaintenance: "1 day ago",
    },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Processing":
        return <Badge className="bg-blue-100 text-blue-800">Processing</Badge>
      case "Sample Collected":
        return <Badge className="bg-yellow-100 text-yellow-800">Sample Collected</Badge>
      case "Completed":
        return <Badge className="bg-green-100 text-green-800">Completed</Badge>
      case "Urgent":
        return <Badge className="bg-red-100 text-red-800">Urgent</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const getEquipmentStatus = (status: string) => {
    switch (status) {
      case "Online":
        return <Badge className="bg-green-100 text-green-800">Online</Badge>
      case "Maintenance":
        return <Badge className="bg-orange-100 text-orange-800">Maintenance</Badge>
      case "Offline":
        return <Badge className="bg-red-100 text-red-800">Offline</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("currentUser")
    window.location.href = "/auth/login"
  }

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-gray-50">
      {/* Sidebar - Hidden on mobile, shown on desktop */}
      <div className="hidden lg:block">
        <Sidebar userRole="lab" />
      </div>

      <div className="flex-1 overflow-auto">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <Heart className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
                <span className="ml-2 text-lg sm:text-xl font-bold text-gray-900">Lab Dashboard</span>
              </div>
              <div className="flex items-center space-x-2 sm:space-x-4">
                <Button variant="outline" size="sm" className="text-xs sm:text-sm px-2 sm:px-3">
                  <Bell className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">Notifications</span>
                </Button>
                <Link href="/labs/settings">
                  <Button variant="outline" size="sm" className="text-xs sm:text-sm px-2 sm:px-3">
                    <Settings className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                    <span className="hidden sm:inline">Settings</span>
                  </Button>
                </Link>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={handleLogout}
                  className="text-xs sm:text-sm px-2 sm:px-3 text-red-600 hover:text-red-700 border-red-200 hover:border-red-300"
                >
                  <span className="hidden sm:inline">Logout</span>
                  <span className="sm:hidden">Exit</span>
                </Button>
              </div>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900">Laboratory Operations</h1>
            <p className="text-gray-600">Monitor test orders, equipment status, and lab performance</p>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="border border-gray-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Total Orders</p>
                    <p className="text-2xl font-bold text-gray-900">{metrics.totalOrders}</p>
                  </div>
                  <TestTube className="h-8 w-8 text-blue-600" />
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  <span className="text-green-600">↗ 12%</span> from last week
                </p>
              </CardContent>
            </Card>

            <Card className="border border-gray-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Pending Orders</p>
                    <p className="text-2xl font-bold text-gray-900">{metrics.pendingOrders}</p>
                  </div>
                  <Clock className="h-8 w-8 text-yellow-600" />
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  <span className="text-red-600">↗ 3%</span> from yesterday
                </p>
              </CardContent>
            </Card>

            <Card className="border border-gray-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Completed Today</p>
                    <p className="text-2xl font-bold text-gray-900">{metrics.completedToday}</p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  <span className="text-green-600">↗ 8%</span> from yesterday
                </p>
              </CardContent>
            </Card>

            <Card className="border border-gray-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Quality Score</p>
                    <p className="text-2xl font-bold text-gray-900">{metrics.qualityScore}%</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-purple-600" />
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  <span className="text-green-600">↗ 0.3%</span> from last month
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Recent Test Orders */}
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle className="flex items-center text-gray-900">
                  <FileText className="h-5 w-5 mr-2" />
                  Recent Test Orders
                </CardTitle>
                <CardDescription>Latest test orders requiring attention</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentOrders.map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium text-gray-900">{order.id}</h4>
                          {getStatusBadge(order.status)}
                        </div>
                        <p className="text-sm text-gray-600">{order.patient}</p>
                        <p className="text-sm text-gray-500">{order.tests.join(", ")}</p>
                        <p className="text-xs text-gray-400">{order.received}</p>
                      </div>
                      {order.priority === "Urgent" && (
                        <AlertTriangle className="h-5 w-5 text-red-500 ml-4" />
                      )}
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4">
                  View All Orders
                </Button>
              </CardContent>
            </Card>

            {/* Equipment Status */}
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle className="flex items-center text-gray-900">
                  <Monitor className="h-5 w-5 mr-2" />
                  Equipment Status
                </CardTitle>
                <CardDescription>Real-time equipment monitoring and utilization</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {equipmentStatus.map((equipment, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium text-gray-900">{equipment.name}</h4>
                          <p className="text-sm text-gray-600">{equipment.type}</p>
                        </div>
                        {getEquipmentStatus(equipment.status)}
                      </div>
                      {equipment.status === "Online" && (
                        <>
                          <Progress value={equipment.utilization} className="h-2" />
                          <div className="flex justify-between text-xs text-gray-500">
                            <span>Utilization: {equipment.utilization}%</span>
                            <span>Last maintenance: {equipment.lastMaintenance}</span>
                          </div>
                        </>
                      )}
                      {equipment.status === "Maintenance" && (
                        <p className="text-xs text-orange-600">Under maintenance - Expected back online in 2 hours</p>
                      )}
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4">
                  Equipment Management
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card className="mt-8 border border-gray-200">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common laboratory management tasks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Link href="/labs/orders">
                  <Button variant="outline" className="w-full h-20 flex-col">
                    <TestTube className="h-6 w-6 mb-2 text-blue-600" />
                    Process Orders
                  </Button>
                </Link>
                <Link href="/labs/results">
                  <Button variant="outline" className="w-full h-20 flex-col">
                    <FileText className="h-6 w-6 mb-2 text-green-600" />
                    Upload Results
                  </Button>
                </Link>
                <Link href="/labs/equipment">
                  <Button variant="outline" className="w-full h-20 flex-col">
                    <Monitor className="h-6 w-6 mb-2 text-purple-600" />
                    Equipment Check
                  </Button>
                </Link>
                <Link href="/labs/quality">
                  <Button variant="outline" className="w-full h-20 flex-col">
                    <CheckCircle className="h-6 w-6 mb-2 text-orange-600" />
                    Quality Control
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Performance Summary */}
          <Card className="mt-8 border border-gray-200">
            <CardHeader>
              <CardTitle>Performance Summary</CardTitle>
              <CardDescription>Daily lab performance metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{metrics.avgProcessingTime}</div>
                  <div className="text-sm text-gray-600">Average Processing Time</div>
                  <div className="text-xs text-green-600 mt-1">15% faster than target</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {metrics.equipmentOnline}/{metrics.equipmentTotal}
                  </div>
                  <div className="text-sm text-gray-600">Equipment Online</div>
                  <div className="text-xs text-gray-500 mt-1">80% operational capacity</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">{metrics.qualityScore}%</div>
                  <div className="text-sm text-gray-600">Quality Score</div>
                  <div className="text-xs text-green-600 mt-1">Above industry standard</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      
      {/* AI Chatbot */}
      <AIChatbot context="lab" />
    </div>
  )
}
