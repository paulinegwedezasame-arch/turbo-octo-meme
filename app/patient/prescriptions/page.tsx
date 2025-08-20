"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Pill,
  Download,
  RefreshCw,
  Calendar,
  MapPin,
  Search,
  Clock,
  User,
  Phone,
  AlertCircle,
  CheckCircle2,
  XCircle,
  FileText,
  Eye,
  ShoppingCart,
} from "lucide-react"
import Link from "next/link"

interface Medication {
  id: string
  name: string
  genericName: string
  strength: string
  dosageForm: string
  instructions: string
  quantity: string
  refills: number
  refillsUsed: number
  prescribedDate: string
  expiryDate: string
  doctor: {
    name: string
    specialty: string
    phone: string
  }
  pharmacy?: {
    name: string
    address: string
    phone: string
  }
  status: "active" | "completed" | "expired" | "refill_requested"
  lastFilled?: string
  nextRefillDate?: string
}

interface Pharmacy {
  id: string
  name: string
  address: string
  phone: string
  distance: string
  rating: number
  isOpen: boolean
}

export default function PatientPrescriptionsPage() {
  const [prescriptions, setPrescriptions] = useState<Medication[]>([])
  const [activeTab, setActiveTab] = useState("active")
  const [selectedPrescription, setSelectedPrescription] = useState<Medication | null>(null)
  const [refillReason, setRefillReason] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const [pharmacies] = useState<Pharmacy[]>([
    {
      id: "1",
      name: "HealthPlus Pharmacy",
      address: "123 Main St, Downtown",
      phone: "+1 (555) 123-4567",
      distance: "0.3 miles",
      rating: 4.8,
      isOpen: true
    },
    {
      id: "2", 
      name: "CareRx Pharmacy",
      address: "456 Oak Ave, Medical District",
      phone: "+1 (555) 987-6543",
      distance: "0.7 miles",
      rating: 4.6,
      isOpen: true
    },
    {
      id: "3",
      name: "Metro Medical Pharmacy",
      address: "789 Pine St, City Center",
      phone: "+1 (555) 456-7890",
      distance: "1.2 miles",
      rating: 4.5,
      isOpen: false
    }
  ])

  useEffect(() => {
    // Load prescriptions from localStorage or use mock data
    setTimeout(() => {
      const storedPrescriptions = localStorage.getItem("patientPrescriptions")
      if (storedPrescriptions) {
        setPrescriptions(JSON.parse(storedPrescriptions))
      } else {
        // Mock prescription data
        const mockPrescriptions: Medication[] = [
          {
            id: "1",
            name: "Lisinopril",
            genericName: "Lisinopril",
            strength: "10mg",
            dosageForm: "Tablet",
            instructions: "Take 1 tablet by mouth once daily in the morning",
            quantity: "30 tablets",
            refills: 5,
            refillsUsed: 2,
            prescribedDate: "2024-01-15",
            expiryDate: "2025-01-15",
            doctor: {
              name: "Dr. Sarah Johnson",
              specialty: "Cardiology",
              phone: "+1 (555) 123-4567"
            },
            pharmacy: {
              name: "HealthPlus Pharmacy",
              address: "123 Main St, Downtown",
              phone: "+1 (555) 123-4567"
            },
            status: "active",
            lastFilled: "2024-11-15",
            nextRefillDate: "2024-12-15"
          },
          {
            id: "2", 
            name: "Metformin",
            genericName: "Metformin HCL",
            strength: "500mg",
            dosageForm: "Tablet",
            instructions: "Take 1 tablet by mouth twice daily with meals",
            quantity: "60 tablets",
            refills: 3,
            refillsUsed: 1,
            prescribedDate: "2024-02-01",
            expiryDate: "2025-02-01",
            doctor: {
              name: "Dr. Michael Chen",
              specialty: "Endocrinology",
              phone: "+1 (555) 987-6543"
            },
            status: "active",
            lastFilled: "2024-11-01",
            nextRefillDate: "2024-12-01"
          },
          {
            id: "3",
            name: "Amoxicillin",
            genericName: "Amoxicillin",
            strength: "500mg", 
            dosageForm: "Capsule",
            instructions: "Take 1 capsule by mouth three times daily for 10 days",
            quantity: "30 capsules",
            refills: 0,
            refillsUsed: 0,
            prescribedDate: "2024-10-20",
            expiryDate: "2024-10-30",
            doctor: {
              name: "Dr. Sarah Johnson",
              specialty: "Family Medicine",
              phone: "+1 (555) 123-4567"
            },
            status: "completed"
          },
          {
            id: "4",
            name: "Atorvastatin",
            genericName: "Atorvastatin Calcium",
            strength: "20mg",
            dosageForm: "Tablet", 
            instructions: "Take 1 tablet by mouth once daily at bedtime",
            quantity: "30 tablets",
            refills: 6,
            refillsUsed: 6,
            prescribedDate: "2023-06-01",
            expiryDate: "2024-06-01",
            doctor: {
              name: "Dr. Sarah Johnson", 
              specialty: "Cardiology",
              phone: "+1 (555) 123-4567"
            },
            status: "expired"
          }
        ]
        setPrescriptions(mockPrescriptions)
        localStorage.setItem("patientPrescriptions", JSON.stringify(mockPrescriptions))
      }
      setIsLoading(false)
    }, 500)
  }, [])

  const filteredPrescriptions = prescriptions.filter(prescription => {
    const matchesSearch = prescription.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         prescription.genericName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         prescription.doctor.name.toLowerCase().includes(searchQuery.toLowerCase())
    
    if (activeTab === "active") return prescription.status === "active" && matchesSearch
    if (activeTab === "completed") return prescription.status === "completed" && matchesSearch
    if (activeTab === "expired") return prescription.status === "expired" && matchesSearch
    if (activeTab === "refill_requests") return prescription.status === "refill_requested" && matchesSearch
    return matchesSearch
  })

  const requestRefill = (prescriptionId: string) => {
    setPrescriptions(prev => prev.map(p => 
      p.id === prescriptionId 
        ? { ...p, status: "refill_requested" as const }
        : p
    ))
    localStorage.setItem("patientPrescriptions", JSON.stringify(
      prescriptions.map(p => p.id === prescriptionId ? { ...p, status: "refill_requested" as const } : p)
    ))
    setSelectedPrescription(null)
    setRefillReason("")
  }

  const downloadPrescription = (prescription: Medication) => {
    // Mock download functionality
    const prescriptionData = `
      PRESCRIPTION DETAILS
      
      Patient: John Doe
      Medication: ${prescription.name} (${prescription.genericName})
      Strength: ${prescription.strength}
      Form: ${prescription.dosageForm}
      Instructions: ${prescription.instructions}
      Quantity: ${prescription.quantity}
      Refills: ${prescription.refills - prescription.refillsUsed} remaining
      
      Prescribed by: ${prescription.doctor.name}
      Date: ${prescription.prescribedDate}
      Expires: ${prescription.expiryDate}
    `
    
    const blob = new Blob([prescriptionData], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `prescription-${prescription.name}-${prescription.id}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Active</Badge>
      case "completed":
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Completed</Badge>
      case "expired":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Expired</Badge>
      case "refill_requested":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Refill Requested</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const canRequestRefill = (prescription: Medication) => {
    return prescription.status === "active" && 
           prescription.refillsUsed < prescription.refills &&
           prescription.status !== "refill_requested"
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Prescriptions</h1>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            Manage your medications, request refills, and find pharmacies
          </p>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              placeholder="Search prescriptions by medication or doctor..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="active" className="flex items-center space-x-2">
              <CheckCircle2 className="h-4 w-4" />
              <span>Active ({prescriptions.filter(p => p.status === "active").length})</span>
            </TabsTrigger>
            <TabsTrigger value="completed" className="flex items-center space-x-2">
              <CheckCircle2 className="h-4 w-4" />
              <span>Completed ({prescriptions.filter(p => p.status === "completed").length})</span>
            </TabsTrigger>
            <TabsTrigger value="expired" className="flex items-center space-x-2">
              <XCircle className="h-4 w-4" />
              <span>Expired ({prescriptions.filter(p => p.status === "expired").length})</span>
            </TabsTrigger>
            <TabsTrigger value="refill_requests" className="flex items-center space-x-2">
              <RefreshCw className="h-4 w-4" />
              <span>Refill Requests ({prescriptions.filter(p => p.status === "refill_requested").length})</span>
            </TabsTrigger>
          </TabsList>

          {/* Prescription List */}
          <TabsContent value={activeTab} className="space-y-4">
            {filteredPrescriptions.length === 0 ? (
              <Card>
                <CardContent className="text-center py-12">
                  <Pill className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                    No prescriptions found
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {activeTab === "active" && "You don't have any active prescriptions."}
                    {activeTab === "completed" && "You don't have any completed prescriptions."}
                    {activeTab === "expired" && "You don't have any expired prescriptions."}
                    {activeTab === "refill_requests" && "You don't have any pending refill requests."}
                  </p>
                </CardContent>
              </Card>
            ) : (
              filteredPrescriptions.map((prescription) => (
                <Card key={prescription.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                          <Pill className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                            {prescription.name}
                          </h3>
                          <p className="text-gray-600 dark:text-gray-300">
                            {prescription.genericName} - {prescription.strength} {prescription.dosageForm}
                          </p>
                          <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500 dark:text-gray-400">
                            <span className="flex items-center space-x-1">
                              <User className="h-4 w-4" />
                              <span>{prescription.doctor.name}</span>
                            </span>
                            <span className="flex items-center space-x-1">
                              <Calendar className="h-4 w-4" />
                              <span>Prescribed: {new Date(prescription.prescribedDate).toLocaleDateString()}</span>
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        {getStatusBadge(prescription.status)}
                        {prescription.status === "active" && prescription.nextRefillDate && (
                          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            Next refill: {new Date(prescription.nextRefillDate).toLocaleDateString()}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">Instructions</p>
                        <p className="text-sm text-gray-600 dark:text-gray-300">{prescription.instructions}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">Quantity</p>
                        <p className="text-sm text-gray-600 dark:text-gray-300">{prescription.quantity}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">Refills</p>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                          {prescription.refills - prescription.refillsUsed} remaining of {prescription.refills}
                        </p>
                      </div>
                    </div>

                    {prescription.pharmacy && (
                      <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                          <span className="font-medium text-blue-900 dark:text-blue-100">
                            {prescription.pharmacy.name}
                          </span>
                        </div>
                        <p className="text-sm text-blue-700 dark:text-blue-300 ml-6">
                          {prescription.pharmacy.address}
                        </p>
                      </div>
                    )}

                    <div className="flex flex-wrap gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => downloadPrescription(prescription)}
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                      
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-2" />
                            View Details
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>Prescription Details</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <Label className="font-medium">Medication</Label>
                                <p>{prescription.name} ({prescription.genericName})</p>
                              </div>
                              <div>
                                <Label className="font-medium">Strength</Label>
                                <p>{prescription.strength} {prescription.dosageForm}</p>
                              </div>
                              <div>
                                <Label className="font-medium">Doctor</Label>
                                <p>{prescription.doctor.name}</p>
                                <p className="text-sm text-gray-500">{prescription.doctor.specialty}</p>
                              </div>
                              <div>
                                <Label className="font-medium">Prescribed Date</Label>
                                <p>{new Date(prescription.prescribedDate).toLocaleDateString()}</p>
                              </div>
                            </div>
                            <div>
                              <Label className="font-medium">Instructions</Label>
                              <p>{prescription.instructions}</p>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>

                      {canRequestRefill(prescription) && (
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              size="sm"
                              className="bg-blue-600 hover:bg-blue-700 text-white"
                              onClick={() => setSelectedPrescription(prescription)}
                            >
                              <RefreshCw className="h-4 w-4 mr-2" />
                              Request Refill
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Request Prescription Refill</DialogTitle>
                              <DialogDescription>
                                Request a refill for {prescription.name}
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div>
                                <Label htmlFor="reason">Reason for refill request (optional)</Label>
                                <Textarea
                                  id="reason"
                                  placeholder="Any special instructions or reasons..."
                                  value={refillReason}
                                  onChange={(e) => setRefillReason(e.target.value)}
                                />
                              </div>
                              <div className="flex justify-end space-x-2">
                                <Button
                                  variant="outline"
                                  onClick={() => {
                                    setSelectedPrescription(null)
                                    setRefillReason("")
                                  }}
                                >
                                  Cancel
                                </Button>
                                <Button
                                  onClick={() => requestRefill(prescription.id)}
                                  className="bg-green-600 hover:bg-green-700 text-white"
                                >
                                  Submit Request
                                </Button>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                      )}

                      {prescription.status === "expired" && (
                        <Link href="/patient/appointments/book">
                          <Button size="sm" variant="outline">
                            <Calendar className="h-4 w-4 mr-2" />
                            Book Appointment
                          </Button>
                        </Link>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>
        </Tabs>

        {/* Find Pharmacy Section */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MapPin className="h-5 w-5" />
              <span>Find Nearby Pharmacies</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {pharmacies.map((pharmacy) => (
                <div key={pharmacy.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium text-gray-900 dark:text-white">{pharmacy.name}</h4>
                    <Badge variant={pharmacy.isOpen ? "default" : "secondary"}>
                      {pharmacy.isOpen ? "Open" : "Closed"}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{pharmacy.address}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-blue-600 dark:text-blue-400">{pharmacy.distance}</span>
                    <span className="flex items-center space-x-1">
                      <span>★</span>
                      <span>{pharmacy.rating}</span>
                    </span>
                  </div>
                  <div className="flex space-x-2 mt-3">
                    <Button size="sm" variant="outline" className="flex-1">
                      <Phone className="h-4 w-4 mr-1" />
                      Call
                    </Button>
                    <Button size="sm" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white">
                      <MapPin className="h-4 w-4 mr-1" />
                      Directions
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
