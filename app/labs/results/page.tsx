"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Upload,
  FileText,
  Send,
  TestTube,
  Clock,
  CheckCircle,
  AlertCircle,
  ArrowLeft,
  User,
  Calendar,
  Eye,
  Download,
  Phone,
  Mail,
  Search,
} from "lucide-react"
import Link from "next/link"
import { AIChatbot } from "@/components/ai-chatbot"
import { ThemeToggle } from "@/components/theme-toggle"

export default function LabResultsPage() {
  const [activeTab, setActiveTab] = useState<'pending' | 'upload' | 'completed'>('pending')
  const [selectedPatient, setSelectedPatient] = useState<any>(null)
  const [uploadFiles, setUploadFiles] = useState<File[]>([])
  const [resultNotes, setResultNotes] = useState("")
  const [criticalFlag, setCriticalFlag] = useState(false)

  // Sample pending test data
  const pendingTests = [
    {
      id: "PAT-123456",
      referralCode: "REF-12345678",
      patientInfo: {
        name: "John Doe",
        age: "35",
        gender: "Male",
        phone: "+1 234-567-8900",
        nationalId: "ID123456789",
      },
      tests: [
        { id: "cbc", name: "Complete Blood Count (CBC)", category: "Hematology", status: "completed" },
        { id: "lipid", name: "Lipid Panel", category: "Chemistry", status: "completed" },
        { id: "hba1c", name: "Hemoglobin A1C", category: "Diabetes", status: "in-progress" },
      ],
      requestingDoctor: "Dr. Sarah Johnson",
      doctorPhone: "+1 234-567-8901",
      collectionDate: "2024-01-15T09:30:00Z",
      urgency: "routine",
      labTechnician: "Tech-001",
    },
    {
      id: "PAT-789012",
      referralCode: "REF-87654321",
      patientInfo: {
        name: "Maria Garcia",
        age: "28",
        gender: "Female",
        phone: "+1 234-567-8902",
        nationalId: "ID987654321",
      },
      tests: [
        { id: "tsh", name: "Thyroid Stimulating Hormone", category: "Endocrine", status: "completed" },
        { id: "vitamin-d", name: "Vitamin D", category: "Vitamins", status: "completed" },
      ],
      requestingDoctor: "Dr. Michael Chen",
      doctorPhone: "+1 234-567-8903",
      collectionDate: "2024-01-15T11:15:00Z",
      urgency: "urgent",
      labTechnician: "Tech-002",
    },
  ]

  // Sample completed results
  const completedResults = [
    {
      id: "PAT-345678",
      referralCode: "REF-11111111",
      patientInfo: {
        name: "Robert Smith",
        age: "45",
        gender: "Male",
        phone: "+1 234-567-8904",
        nationalId: "ID111111111",
      },
      tests: [
        { id: "cbc", name: "Complete Blood Count (CBC)", category: "Hematology", status: "reported" },
        { id: "bmp", name: "Basic Metabolic Panel", category: "Chemistry", status: "reported" },
      ],
      requestingDoctor: "Dr. Emily Rodriguez",
      doctorPhone: "+1 234-567-8905",
      completionDate: "2024-01-14T16:30:00Z",
      reportedDate: "2024-01-14T17:00:00Z",
      urgency: "routine",
      critical: false,
      labTechnician: "Tech-001",
    },
  ]

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (files) {
      setUploadFiles(Array.from(files))
    }
  }

  const handleSubmitResults = () => {
    if (selectedPatient && uploadFiles.length > 0) {
      // Simulate result submission
      alert(`Results submitted successfully for ${selectedPatient.patientInfo.name}`)
      setSelectedPatient(null)
      setUploadFiles([])
      setResultNotes("")
      setCriticalFlag(false)
      setActiveTab('completed')
    }
  }

  const handleNotifyDoctor = (patient: any) => {
    alert(`Notification sent to ${patient.requestingDoctor}`)
  }

  const renderPendingTests = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Pending Test Results</h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input placeholder="Search patients..." className="pl-10 w-64" />
        </div>
      </div>

      <div className="grid gap-6">
        {pendingTests.map((patient) => (
          <Card key={patient.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Avatar className="w-12 h-12">
                    <AvatarFallback className="bg-blue-100 text-blue-600">
                      {patient.patientInfo.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {patient.patientInfo.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      ID: {patient.id} | Age: {patient.patientInfo.age}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Ref: {patient.referralCode}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge className={
                    patient.urgency === 'stat' 
                      ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                      : patient.urgency === 'urgent'
                      ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                      : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                  }>
                    {patient.urgency.toUpperCase()}
                  </Badge>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Collected: {new Date(patient.collectionDate).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">Test Status</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {patient.tests.map((test, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <div className="flex items-center space-x-2">
                          <TestTube className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                          <div>
                            <p className="text-sm font-medium text-gray-900 dark:text-white">{test.name}</p>
                            <p className="text-xs text-gray-600 dark:text-gray-300">{test.category}</p>
                          </div>
                        </div>
                        <Badge className={
                          test.status === 'completed'
                            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                            : test.status === 'in-progress'
                            ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                            : 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
                        }>
                          {test.status.replace('-', ' ')}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white mb-2">Requesting Doctor</h4>
                    <div className="space-y-1">
                      <p className="text-sm">{patient.requestingDoctor}</p>
                      <p className="text-xs text-gray-600 dark:text-gray-300 flex items-center">
                        <Phone className="h-3 w-3 mr-1" />
                        {patient.doctorPhone}
                      </p>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white mb-2">Lab Details</h4>
                    <div className="space-y-1">
                      <p className="text-sm">Technician: {patient.labTechnician}</p>
                      <p className="text-xs text-gray-600 dark:text-gray-300">
                        Collection: {new Date(patient.collectionDate).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <Button variant="outline" size="sm">
                    <Eye className="h-4 w-4 mr-1" />
                    View Details
                  </Button>
                  <Button
                    onClick={() => {
                      setSelectedPatient(patient)
                      setActiveTab('upload')
                    }}
                    className="bg-blue-600 hover:bg-blue-700 text-white"
                    size="sm"
                    disabled={!patient.tests.every(test => test.status === 'completed')}
                  >
                    <Upload className="h-4 w-4 mr-1" />
                    Upload Results
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )

  const renderUploadResults = () => (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setActiveTab('pending')}
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to Pending
        </Button>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Upload Test Results
        </h2>
      </div>

      {selectedPatient ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Patient Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="h-5 w-5" />
                <span>Patient Information</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-4">
                <Avatar className="w-12 h-12">
                  <AvatarFallback className="bg-blue-100 text-blue-600">
                    {selectedPatient.patientInfo.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    {selectedPatient.patientInfo.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    {selectedPatient.patientInfo.age} years, {selectedPatient.patientInfo.gender}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-300">Patient ID:</span>
                  <span className="text-sm font-mono">{selectedPatient.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-300">Referral Code:</span>
                  <span className="text-sm font-mono">{selectedPatient.referralCode}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-300">Collection Date:</span>
                  <span className="text-sm">{new Date(selectedPatient.collectionDate).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-300">Urgency:</span>
                  <Badge className={
                    selectedPatient.urgency === 'stat' 
                      ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                      : selectedPatient.urgency === 'urgent'
                      ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                      : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                  }>
                    {selectedPatient.urgency.toUpperCase()}
                  </Badge>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-gray-900 dark:text-white mb-2">Tests Performed</h4>
                <div className="space-y-2">
                  {selectedPatient.tests.map((test, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded">
                      <span className="text-sm">{test.name}</span>
                      <Badge variant="secondary">{test.category}</Badge>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Upload Results */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Upload className="h-5 w-5" />
                <span>Upload Results</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* File Upload */}
              <div>
                <Label htmlFor="resultFiles">Result Files (PDF, Images)</Label>
                <div className="mt-2">
                  <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-6 text-center">
                    <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <div className="space-y-2">
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        Drop files here or click to browse
                      </p>
                      <Input
                        id="resultFiles"
                        type="file"
                        multiple
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                      <Button
                        variant="outline"
                        onClick={() => document.getElementById('resultFiles')?.click()}
                      >
                        Choose Files
                      </Button>
                    </div>
                  </div>

                  {uploadFiles.length > 0 && (
                    <div className="mt-4">
                      <h4 className="font-medium text-gray-900 dark:text-white mb-2">Selected Files:</h4>
                      <div className="space-y-2">
                        {uploadFiles.map((file, index) => (
                          <div key={index} className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded">
                            <div className="flex items-center space-x-2">
                              <FileText className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                              <span className="text-sm">{file.name}</span>
                              <span className="text-xs text-gray-500">
                                ({(file.size / 1024 / 1024).toFixed(2)} MB)
                              </span>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setUploadFiles(files => files.filter((_, i) => i !== index))}
                            >
                              Remove
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Result Notes */}
              <div>
                <Label htmlFor="resultNotes">Result Notes & Comments</Label>
                <Textarea
                  id="resultNotes"
                  value={resultNotes}
                  onChange={(e) => setResultNotes(e.target.value)}
                  placeholder="Add any additional notes, abnormal findings, or recommendations..."
                  className="min-h-[100px]"
                />
              </div>

              {/* Critical Flag */}
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="criticalFlag"
                  checked={criticalFlag}
                  onChange={(e) => setCriticalFlag(e.target.checked)}
                  className="rounded"
                />
                <Label htmlFor="criticalFlag" className="flex items-center space-x-2">
                  <AlertCircle className="h-4 w-4 text-red-600 dark:text-red-400" />
                  <span>Mark as Critical - Requires immediate attention</span>
                </Label>
              </div>

              {/* Requesting Doctor Info */}
              <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 bg-blue-50 dark:bg-blue-900/20">
                <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">Results will be sent to:</h4>
                <div className="space-y-1">
                  <p className="text-sm font-medium">{selectedPatient.requestingDoctor}</p>
                  <p className="text-xs text-blue-700 dark:text-blue-300 flex items-center">
                    <Phone className="h-3 w-3 mr-1" />
                    {selectedPatient.doctorPhone}
                  </p>
                  <p className="text-xs text-blue-700 dark:text-blue-300">
                    {criticalFlag ? "URGENT: Immediate notification will be sent" : "Standard notification will be sent"}
                  </p>
                </div>
              </div>

              {/* Submit Button */}
              <Button
                onClick={handleSubmitResults}
                disabled={uploadFiles.length === 0}
                className="w-full bg-green-600 hover:bg-green-700 text-white"
              >
                <Send className="h-4 w-4 mr-2" />
                Submit Results & Notify Doctor
              </Button>
            </CardContent>
          </Card>
        </div>
      ) : (
        <Card>
          <CardContent className="text-center py-12">
            <TestTube className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No Patient Selected</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Please select a patient from the pending tests to upload results.
            </p>
            <Button
              onClick={() => setActiveTab('pending')}
              className="mt-4"
              variant="outline"
            >
              View Pending Tests
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )

  const renderCompletedResults = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Completed Results</h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input placeholder="Search completed tests..." className="pl-10 w-64" />
        </div>
      </div>

      <div className="grid gap-6">
        {completedResults.map((patient) => (
          <Card key={patient.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Avatar className="w-12 h-12">
                    <AvatarFallback className="bg-green-100 text-green-600">
                      {patient.patientInfo.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {patient.patientInfo.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      ID: {patient.id} | Ref: {patient.referralCode}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center space-x-2 mb-1">
                    <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      Completed
                    </Badge>
                    {patient.critical && (
                      <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">
                        Critical
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Reported: {new Date(patient.reportedDate).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {patient.tests.map((test, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <TestTube className="h-4 w-4 text-green-600 dark:text-green-400" />
                        <div>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">{test.name}</p>
                          <p className="text-xs text-gray-600 dark:text-gray-300">{test.category}</p>
                        </div>
                      </div>
                      <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                        Reported
                      </Badge>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600 dark:text-gray-300">Doctor Notified</p>
                    <p className="font-medium">{patient.requestingDoctor}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 dark:text-gray-300">Completed</p>
                    <p className="font-medium">{new Date(patient.completionDate).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 dark:text-gray-300">Lab Technician</p>
                    <p className="font-medium">{patient.labTechnician}</p>
                  </div>
                </div>

                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-1" />
                    Download PDF
                  </Button>
                  <Button variant="outline" size="sm">
                    <Eye className="h-4 w-4 mr-1" />
                    View Results
                  </Button>
                  <Button
                    onClick={() => handleNotifyDoctor(patient)}
                    size="sm"
                    className="bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    <Send className="h-4 w-4 mr-1" />
                    Re-notify Doctor
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back to Home
              </Link>
              <div className="h-6 w-px bg-gray-300 dark:bg-gray-600" />
              <h1 className="text-xl font-semibold text-gray-900 dark:text-white">Lab Results Management</h1>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Tab Navigation */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {[
              { key: 'pending', label: 'Pending Results', count: pendingTests.length },
              { key: 'upload', label: 'Upload Results', count: null },
              { key: 'completed', label: 'Completed', count: completedResults.length },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as any)}
                className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                  activeTab === tab.key
                    ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                }`}
              >
                <span>{tab.label}</span>
                {tab.count !== null && (
                  <Badge variant="secondary" className="text-xs">
                    {tab.count}
                  </Badge>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'pending' && renderPendingTests()}
        {activeTab === 'upload' && renderUploadResults()}
        {activeTab === 'completed' && renderCompletedResults()}
      </div>

      <AIChatbot context="lab" />
    </div>
  )
}
