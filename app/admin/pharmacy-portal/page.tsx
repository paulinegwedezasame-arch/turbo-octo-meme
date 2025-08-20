"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Label } from "@/components/ui/label"
import {
  Upload,
  FileText,
  CheckCircle2,
  AlertCircle,
  Clock,
  Search,
  Download,
  Eye,
  ShoppingCart,
  CreditCard,
  ArrowLeft,
  Pill,
  Calendar,
  User,
  Phone,
  MapPin,
  Camera,
  X,
  Check,
} from "lucide-react"
import Link from "next/link"
import { AIChatbot } from "@/components/ai-chatbot"
import { ThemeToggle } from "@/components/theme-toggle"

export default function PharmacyPortalPage() {
  const [activeTab, setActiveTab] = useState("upload")
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [prescriptionId, setPrescriptionId] = useState("")
  const [dragOver, setDragOver] = useState(false)
  const [verificationStatus, setVerificationStatus] = useState<"pending" | "approved" | "rejected" | null>(null)

  // Sample prescription data
  const [prescriptions] = useState([
    {
      id: "RX-2024-001",
      doctorName: "Dr. Sarah Wilson",
      patientName: "John Smith",
      dateIssued: "2024-01-15",
      status: "verified",
      medications: [
        {
          name: "Amoxicillin 500mg",
          dosage: "500mg",
          frequency: "3 times daily",
          duration: "7 days",
          quantity: 21,
          price: 25.99,
        },
        {
          name: "Paracetamol 500mg",
          dosage: "500mg",
          frequency: "As needed for pain",
          duration: "PRN",
          quantity: 30,
          price: 12.50,
        },
      ],
      totalAmount: 38.49,
      insuranceCoverage: 80,
      patientPays: 7.70,
    },
    {
      id: "RX-2024-002",
      doctorName: "Dr. Michael Chen",
      patientName: "Emily Johnson",
      dateIssued: "2024-01-14",
      status: "pending",
      medications: [
        {
          name: "Lisinopril 10mg",
          dosage: "10mg",
          frequency: "Once daily",
          duration: "30 days",
          quantity: 30,
          price: 18.75,
        },
      ],
      totalAmount: 18.75,
      insuranceCoverage: 90,
      patientPays: 1.88,
    },
    {
      id: "RX-2024-003",
      doctorName: "Dr. James Rodriguez",
      patientName: "David Wilson",
      dateIssued: "2024-01-13",
      status: "ready",
      medications: [
        {
          name: "Metformin 850mg",
          dosage: "850mg",
          frequency: "Twice daily",
          duration: "30 days",
          quantity: 60,
          price: 32.40,
        },
        {
          name: "Insulin Glargine",
          dosage: "100 units/ml",
          frequency: "Once daily",
          duration: "30 days",
          quantity: 1,
          price: 156.80,
        },
      ],
      totalAmount: 189.20,
      insuranceCoverage: 75,
      patientPays: 47.30,
    },
  ])

  const handleFileUpload = (file: File) => {
    setUploadedFile(file)
    setVerificationStatus("pending")
    
    // Simulate verification process
    setTimeout(() => {
      setVerificationStatus("approved")
    }, 3000)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    const files = Array.from(e.dataTransfer.files)
    if (files[0]) {
      handleFileUpload(files[0])
    }
  }

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files[0]) {
      handleFileUpload(files[0])
    }
  }

  const handlePrescriptionIdSubmit = () => {
    if (prescriptionId.trim()) {
      setVerificationStatus("pending")
      // Simulate verification process
      setTimeout(() => {
        setVerificationStatus("approved")
      }, 2000)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "verified":
      case "ready":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "rejected":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "verified":
      case "ready":
        return <CheckCircle2 className="h-4 w-4" />
      case "pending":
        return <Clock className="h-4 w-4" />
      case "rejected":
        return <AlertCircle className="h-4 w-4" />
      default:
        return <FileText className="h-4 w-4" />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/pharmacy" className="flex items-center text-gray-600 hover:text-gray-900">
                <ArrowLeft className="h-5 w-5 mr-2" />
                
              </Link>
              <div className="h-6 w-px bg-gray-300" />
              <div className="flex items-center space-x-2">
                <Pill className="h-6 w-6 text-blue-600" />
                <h1 className="text-xl font-semibold text-gray-900">Pharmacy Portal</h1>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-6">
                <TabsTrigger value="upload">Upload Prescription</TabsTrigger>
                <TabsTrigger value="status">Prescription Status</TabsTrigger>
                <TabsTrigger value="ready">Ready for Pickup</TabsTrigger>
              </TabsList>

              {/* Upload Prescription Tab */}
              <TabsContent value="upload">
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Upload className="h-5 w-5 text-blue-600" />
                        <span>Upload Prescription</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* File Upload */}
                      <div>
                        <Label className="text-base font-medium">Upload Prescription File</Label>
                        <div
                          className={`mt-2 border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
                            dragOver
                              ? "border-blue-400 bg-blue-50"
                              : "border-gray-300 hover:border-gray-400"
                          }`}
                          onDrop={handleDrop}
                          onDragOver={(e) => {
                            e.preventDefault()
                            setDragOver(true)
                          }}
                          onDragLeave={() => setDragOver(false)}
                        >
                          {uploadedFile ? (
                            <div className="space-y-2">
                              <FileText className="h-12 w-12 text-green-600 mx-auto" />
                              <p className="text-sm font-medium text-gray-900">{uploadedFile.name}</p>
                              <p className="text-xs text-gray-500">
                                {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                              </p>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                  setUploadedFile(null)
                                  setVerificationStatus(null)
                                }}
                              >
                                <X className="h-4 w-4 mr-1" />
                                Remove
                              </Button>
                            </div>
                          ) : (
                            <>
                              <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                              <p className="text-lg font-medium text-gray-900 mb-2">
                                Drop your prescription here
                              </p>
                              <p className="text-sm text-gray-600 mb-4">
                                Or click to browse files (PDF, JPG, PNG)
                              </p>
                              <input
                                type="file"
                                accept=".pdf,.jpg,.jpeg,.png"
                                onChange={handleFileInputChange}
                                className="hidden"
                                id="prescription-upload"
                              />
                              <label htmlFor="prescription-upload">
                                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                                  <Upload className="h-4 w-4 mr-2" />
                                  Choose File
                                </Button>
                              </label>
                            </>
                          )}
                        </div>
                      </div>

                      {/* OR Divider */}
                      <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                          <span className="w-full border-t border-gray-300" />
                        </div>
                        <div className="relative flex justify-center text-sm">
                          <span className="bg-white px-2 text-gray-500">OR</span>
                        </div>
                      </div>

                      {/* Prescription ID Input */}
                      <div>
                        <Label htmlFor="prescription-id" className="text-base font-medium">
                          Enter Prescription ID
                        </Label>
                        <div className="mt-2 flex space-x-2">
                          <Input
                            id="prescription-id"
                            placeholder="e.g., RX-2024-001"
                            value={prescriptionId}
                            onChange={(e) => setPrescriptionId(e.target.value)}
                            className="flex-1"
                          />
                          <Button
                            onClick={handlePrescriptionIdSubmit}
                            disabled={!prescriptionId.trim()}
                            className="bg-blue-600 hover:bg-blue-700 text-white"
                          >
                            <Search className="h-4 w-4 mr-2" />
                            Verify
                          </Button>
                        </div>
                      </div>

                      {/* Verification Status */}
                      {verificationStatus && (
                        <div className="mt-6">
                          <Card className="border-2">
                            <CardContent className="p-4">
                              <div className="flex items-center space-x-3">
                                {verificationStatus === "pending" && (
                                  <>
                                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                                    <div>
                                      <h3 className="font-medium text-gray-900">Verifying Prescription</h3>
                                      <p className="text-sm text-gray-600">
                                        Please wait while we verify your prescription with the healthcare provider...
                                      </p>
                                    </div>
                                  </>
                                )}
                                {verificationStatus === "approved" && (
                                  <>
                                    <CheckCircle2 className="h-8 w-8 text-green-600" />
                                    <div>
                                      <h3 className="font-medium text-green-900">Prescription Verified!</h3>
                                      <p className="text-sm text-green-600">
                                        Your prescription has been successfully verified and is being processed.
                                      </p>
                                    </div>
                                  </>
                                )}
                                {verificationStatus === "rejected" && (
                                  <>
                                    <AlertCircle className="h-8 w-8 text-red-600" />
                                    <div>
                                      <h3 className="font-medium text-red-900">Verification Failed</h3>
                                      <p className="text-sm text-red-600">
                                        We couldn't verify this prescription. Please check and try again.
                                      </p>
                                    </div>
                                  </>
                                )}
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      )}

                      {/* Patient Information Form */}
                      {verificationStatus === "approved" && (
                        <div className="mt-6 space-y-4">
                          <h3 className="text-lg font-medium text-gray-900">Patient Information</h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <Label htmlFor="patient-name">Full Name</Label>
                              <Input id="patient-name" placeholder="John Smith" className="mt-1" />
                            </div>
                            <div>
                              <Label htmlFor="patient-phone">Phone Number</Label>
                              <Input id="patient-phone" placeholder="+1 (555) 123-4567" className="mt-1" />
                            </div>
                            <div>
                              <Label htmlFor="patient-address">Address</Label>
                              <Input id="patient-address" placeholder="123 Main St, City, State" className="mt-1" />
                            </div>
                            <div>
                              <Label htmlFor="patient-insurance">Insurance Provider</Label>
                              <Input id="patient-insurance" placeholder="Blue Cross Blue Shield" className="mt-1" />
                            </div>
                          </div>
                          <div>
                            <Label htmlFor="special-instructions">Special Instructions</Label>
                            <Textarea
                              id="special-instructions"
                              placeholder="Any special delivery instructions or notes..."
                              className="mt-1"
                            />
                          </div>
                          <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                            <ShoppingCart className="h-4 w-4 mr-2" />
                            Submit for Processing
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Prescription Status Tab */}
              <TabsContent value="status">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Clock className="h-5 w-5 text-yellow-600" />
                      <span>Prescription Status</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {prescriptions
                        .filter((p) => p.status === "pending" || p.status === "verified")
                        .map((prescription) => (
                          <Card key={prescription.id} className="border-l-4 border-l-yellow-400">
                            <CardContent className="p-4">
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <div className="flex items-center space-x-2 mb-2">
                                    <h3 className="font-semibold text-gray-900">{prescription.id}</h3>
                                    <Badge className={getStatusColor(prescription.status)}>
                                      {getStatusIcon(prescription.status)}
                                      <span className="ml-1 capitalize">{prescription.status}</span>
                                    </Badge>
                                  </div>
                                  <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-3">
                                    <div>
                                      <span className="font-medium">Doctor:</span> {prescription.doctorName}
                                    </div>
                                    <div>
                                      <span className="font-medium">Date:</span> {prescription.dateIssued}
                                    </div>
                                    <div>
                                      <span className="font-medium">Patient:</span> {prescription.patientName}
                                    </div>
                                    <div>
                                      <span className="font-medium">Total:</span> ${prescription.totalAmount.toFixed(2)}
                                    </div>
                                  </div>
                                  <div className="space-y-2">
                                    <h4 className="font-medium text-gray-900">Medications:</h4>
                                    {prescription.medications.map((med, index) => (
                                      <div key={index} className="flex justify-between items-center bg-gray-50 p-2 rounded">
                                        <div>
                                          <span className="font-medium">{med.name}</span>
                                          <span className="text-sm text-gray-600 ml-2">
                                            {med.frequency} × {med.duration}
                                          </span>
                                        </div>
                                        <span className="text-sm font-medium">${med.price.toFixed(2)}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                                <Button variant="outline" size="sm">
                                  <Eye className="h-4 w-4" />
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Ready for Pickup Tab */}
              <TabsContent value="ready">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <CheckCircle2 className="h-5 w-5 text-green-600" />
                      <span>Ready for Pickup</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {prescriptions
                        .filter((p) => p.status === "ready")
                        .map((prescription) => (
                          <Card key={prescription.id} className="border-l-4 border-l-green-400">
                            <CardContent className="p-4">
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <div className="flex items-center space-x-2 mb-2">
                                    <h3 className="font-semibold text-gray-900">{prescription.id}</h3>
                                    <Badge className={getStatusColor(prescription.status)}>
                                      {getStatusIcon(prescription.status)}
                                      <span className="ml-1 capitalize">{prescription.status}</span>
                                    </Badge>
                                  </div>
                                  <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-3">
                                    <div>
                                      <span className="font-medium">Patient:</span> {prescription.patientName}
                                    </div>
                                    <div>
                                      <span className="font-medium">Doctor:</span> {prescription.doctorName}
                                    </div>
                                    <div>
                                      <span className="font-medium">Date:</span> {prescription.dateIssued}
                                    </div>
                                    <div>
                                      <span className="font-medium">You Pay:</span> ${prescription.patientPays.toFixed(2)}
                                    </div>
                                  </div>
                                  <div className="space-y-2 mb-4">
                                    <h4 className="font-medium text-gray-900">Medications:</h4>
                                    {prescription.medications.map((med, index) => (
                                      <div key={index} className="flex justify-between items-center bg-gray-50 p-2 rounded">
                                        <div>
                                          <span className="font-medium">{med.name}</span>
                                          <span className="text-sm text-gray-600 ml-2">Qty: {med.quantity}</span>
                                        </div>
                                        <span className="text-sm font-medium">${med.price.toFixed(2)}</span>
                                      </div>
                                    ))}
                                  </div>
                                  <div className="bg-green-50 p-3 rounded-lg mb-3">
                                    <div className="flex justify-between text-sm">
                                      <span>Total Amount:</span>
                                      <span>${prescription.totalAmount.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                      <span>Insurance Coverage ({prescription.insuranceCoverage}%):</span>
                                      <span>-${(prescription.totalAmount * prescription.insuranceCoverage / 100).toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-lg font-semibold text-green-800 pt-2 border-t">
                                      <span>Amount Due:</span>
                                      <span>${prescription.patientPays.toFixed(2)}</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="flex space-x-2">
                                <Button className="flex-1 bg-green-600 hover:bg-green-700 text-white">
                                  <CreditCard className="h-4 w-4 mr-2" />
                                  Pay & Schedule Pickup
                                </Button>
                                <Button variant="outline">
                                  <Download className="h-4 w-4 mr-2" />
                                  Download Receipt
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* AI Chatbot Sidebar */}
          <div className="lg:col-span-1">
            <AIChatbot
              isPermanent={true}
              position="embedded"
              context="pharmacy"
              className="h-full"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
