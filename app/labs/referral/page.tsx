"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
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
  Search,
  FileText,
  Send,
  QrCode,
  MapPin,
  Clock,
  Star,
  Phone,
  Mail,
  CheckCircle,
  ArrowLeft,
  User,
  Calendar,
  TestTube,
} from "lucide-react"
import Link from "next/link"
import { AIChatbot } from "@/components/ai-chatbot"
import { ThemeToggle } from "@/components/theme-toggle"

export default function LabReferralPage() {
  const [selectedLabs, setSelectedLabs] = useState<number[]>([])
  const [selectedTests, setSelectedTests] = useState<string[]>([])
  const [selectedPatient, setSelectedPatient] = useState<any>(null)
  const [patientInfo, setPatientInfo] = useState({
    name: "",
    age: "",
    gender: "",
    phone: "",
    email: "",
    nationalId: "",
  })
  const [clinicalInfo, setClinicalInfo] = useState({
    symptoms: "",
    diagnosis: "",
    urgency: "routine",
    notes: "",
  })
  const [referralGenerated, setReferralGenerated] = useState(false)
  const [referralCode, setReferralCode] = useState("")

  // Available patients from doctor's chat system
  const availablePatients = [
    { id: 1, name: "Sarah Johnson", age: 34, gender: "Female", phone: "+1 (555) 123-4567", email: "sarah.johnson@example.com", nationalId: "ID001234567", avatar: "SJ" },
    { id: 2, name: "Michael Chen", age: 28, gender: "Male", phone: "+1 (555) 234-5678", email: "michael.chen@example.com", nationalId: "ID002345678", avatar: "MC" },
    { id: 3, name: "Emily Rodriguez", age: 42, gender: "Female", phone: "+1 (555) 345-6789", email: "emily.rodriguez@example.com", nationalId: "ID003456789", avatar: "ER" },
    { id: 4, name: "David Wilson", age: 56, gender: "Male", phone: "+1 (555) 456-7890", email: "david.wilson@example.com", nationalId: "ID004567890", avatar: "DW" },
    { id: 5, name: "John Doe", age: 31, gender: "Male", phone: "+1 (555) 567-8901", email: "john.doe@example.com", nationalId: "ID005678901", avatar: "JD" },
    { id: 6, name: "Anita Clark", age: 29, gender: "Female", phone: "+1 (555) 678-9012", email: "anita.clark@example.com", nationalId: "ID006789012", avatar: "AC" },
    { id: 7, name: "Tom Davis", age: 45, gender: "Male", phone: "+1 (555) 789-0123", email: "tom.davis@example.com", nationalId: "ID007890123", avatar: "TD" },
    { id: 8, name: "Jessica Taylor", age: 62, gender: "Female", phone: "+1 (555) 890-1234", email: "jessica.taylor@example.com", nationalId: "ID008901234", avatar: "JT" },
  ]

  const recommendedLabs = [
    {
      id: 1,
      name: "City Medical Laboratory",
      address: "123 Healthcare St, Medical District",
      rating: 4.8,
      phone: "+1 234-567-8900",
      email: "info@citymedlab.com",
      workingHours: "Mon-Sat: 7:00 AM - 6:00 PM",
      specialties: ["Blood Tests", "Imaging", "Pathology"],
      distance: "0.5 miles",
      estimatedTime: "30 mins",
      isRecommended: true,
    },
    {
      id: 2,
      name: "Advanced Diagnostics Center",
      address: "456 Lab Ave, Health Plaza",
      rating: 4.6,
      phone: "+1 234-567-8901",
      email: "contact@advdiagnostics.com",
      workingHours: "Mon-Sun: 6:00 AM - 8:00 PM",
      specialties: ["Cardiology Tests", "Radiology", "Molecular Biology"],
      distance: "1.2 miles",
      estimatedTime: "45 mins",
      isRecommended: true,
    },
    {
      id: 3,
      name: "QuickTest Lab Services",
      address: "789 Express Blvd, Quick Center",
      rating: 4.4,
      phone: "+1 234-567-8902",
      email: "service@quicktestlab.com",
      workingHours: "Mon-Fri: 8:00 AM - 5:00 PM",
      specialties: ["Routine Tests", "Emergency Labs", "Point of Care"],
      distance: "2.1 miles",
      estimatedTime: "1 hour",
      isRecommended: false,
    },
  ]

  const availableTests = [
    { id: "cbc", name: "Complete Blood Count (CBC)", category: "Hematology", fasting: false },
    { id: "bmp", name: "Basic Metabolic Panel", category: "Chemistry", fasting: true },
    { id: "lipid", name: "Lipid Panel", category: "Chemistry", fasting: true },
    { id: "hba1c", name: "Hemoglobin A1C", category: "Diabetes", fasting: false },
    { id: "tsh", name: "Thyroid Stimulating Hormone", category: "Endocrine", fasting: false },
    { id: "vitamin-d", name: "Vitamin D", category: "Vitamins", fasting: false },
    { id: "psa", name: "Prostate Specific Antigen", category: "Cancer Markers", fasting: false },
    { id: "esr", name: "Erythrocyte Sedimentation Rate", category: "Inflammation", fasting: false },
    { id: "crp", name: "C-Reactive Protein", category: "Inflammation", fasting: false },
    { id: "urine", name: "Urinalysis", category: "Urine", fasting: false },
  ]

  const handlePatientSelection = (patientId: string) => {
    const patient = availablePatients.find(p => p.id.toString() === patientId)
    if (patient) {
      setSelectedPatient(patient)
      setPatientInfo({
        name: patient.name,
        age: patient.age.toString(),
        gender: patient.gender.toLowerCase(),
        phone: patient.phone,
        email: patient.email,
        nationalId: patient.nationalId,
      })
    }
  }

  const handleLabSelection = (labId: number) => {
    setSelectedLabs(prev => 
      prev.includes(labId) 
        ? prev.filter(id => id !== labId)
        : [...prev, labId]
    )
  }

  const handleTestSelection = (testId: string) => {
    setSelectedTests(prev =>
      prev.includes(testId)
        ? prev.filter(id => id !== testId)
        : [...prev, testId]
    )
  }

  const generateReferral = () => {
    if (selectedLabs.length === 0 || selectedTests.length === 0) {
      alert("Please select at least one lab and one test")
      return
    }

    const code = `REF-${Date.now().toString().slice(-8).toUpperCase()}`
    setReferralCode(code)
    setReferralGenerated(true)
  }

  const resetForm = () => {
    setSelectedLabs([])
    setSelectedTests([])
    setSelectedPatient(null)
    setPatientInfo({
      name: "",
      age: "",
      gender: "",
      phone: "",
      email: "",
      nationalId: "",
    })
    setClinicalInfo({
      symptoms: "",
      diagnosis: "",
      urgency: "routine",
      notes: "",
    })
    setReferralGenerated(false)
    setReferralCode("")
  }

  if (referralGenerated) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-4">
                <Link href="/dashboard" className="flex items-center text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
                  <ArrowLeft className="h-5 w-5 mr-2" />
                  Back to Dashboard
                </Link>
                <div className="h-6 w-px bg-gray-300 dark:bg-gray-600" />
                <h1 className="text-xl font-semibold text-gray-900 dark:text-white">Lab Referral Generated</h1>
              </div>
              <ThemeToggle />
            </div>
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-400" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Referral Successfully Generated!</h2>
            <p className="text-gray-600 dark:text-gray-300">The patient can now visit the selected lab(s) with this referral</p>
          </div>

          <Card className="mb-6">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center space-x-2">
                <QrCode className="h-6 w-6" />
                <span>Digital Lab Referral</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <div className="bg-gray-100 dark:bg-gray-800 p-8 rounded-lg mb-4">
                  <div className="w-32 h-32 bg-white border-2 border-gray-300 mx-auto mb-4 flex items-center justify-center">
                    <QrCode className="h-20 w-20 text-gray-400" />
                  </div>
                  <div className="text-2xl font-mono font-bold text-gray-900 dark:text-white">
                    {referralCode}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Patient Information</h3>
                  <div className="space-y-2 text-sm">
                    <div><strong>Name:</strong> {patientInfo.name}</div>
                    <div><strong>Age:</strong> {patientInfo.age}</div>
                    <div><strong>Gender:</strong> {patientInfo.gender}</div>
                    <div><strong>Phone:</strong> {patientInfo.phone}</div>
                    <div><strong>National ID:</strong> {patientInfo.nationalId}</div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Clinical Information</h3>
                  <div className="space-y-2 text-sm">
                    <div><strong>Diagnosis:</strong> {clinicalInfo.diagnosis}</div>
                    <div><strong>Urgency:</strong> {clinicalInfo.urgency}</div>
                    <div><strong>Symptoms:</strong> {clinicalInfo.symptoms}</div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Requested Tests</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedTests.map(testId => {
                    const test = availableTests.find(t => t.id === testId)
                    return (
                      <Badge key={testId} className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                        {test?.name}
                      </Badge>
                    )
                  })}
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Selected Lab(s)</h3>
                <div className="space-y-3">
                  {selectedLabs.map(labId => {
                    const lab = recommendedLabs.find(l => l.id === labId)
                    return (
                      <div key={labId} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                        <h4 className="font-medium text-gray-900 dark:text-white">{lab?.name}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-300">{lab?.address}</p>
                        <div className="flex items-center space-x-4 mt-2 text-sm">
                          <span className="flex items-center">
                            <Phone className="h-3 w-3 mr-1" />
                            {lab?.phone}
                          </span>
                          <span className="flex items-center">
                            <Clock className="h-3 w-3 mr-1" />
                            {lab?.estimatedTime}
                          </span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={() => window.print()} className="bg-blue-600 hover:bg-blue-700 text-white">
              <FileText className="h-4 w-4 mr-2" />
              Print Referral
            </Button>
            <Button variant="outline" onClick={resetForm}>
              Generate New Referral
            </Button>
            <Link href="/dashboard">
              <Button variant="outline">
                Back to Dashboard
              </Button>
            </Link>
          </div>
        </div>

        <AIChatbot context="lab" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/dashboard" className="flex items-center text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back to Dashboard
              </Link>
              <div className="h-6 w-px bg-gray-300 dark:bg-gray-600" />
              <h1 className="text-xl font-semibold text-gray-900 dark:text-white">Lab Test Referral</h1>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Patient Information Form */}
          <div className="lg:col-span-2">
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <User className="h-5 w-5" />
                  <span>Patient Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="patientSelect">Select Patient *</Label>
                    <Select
                      value={selectedPatient?.id.toString() || ""}
                      onValueChange={handlePatientSelection}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select from your patients" />
                      </SelectTrigger>
                      <SelectContent>
                        {availablePatients.map((patient) => (
                          <SelectItem key={patient.id} value={patient.id.toString()}>
                            <div className="flex items-center space-x-2">
                              <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center text-xs text-green-600 font-medium">
                                {patient.avatar}
                              </div>
                              <span>{patient.name}</span>
                              <span className="text-xs text-gray-500">({patient.age}y, {patient.gender})</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="age">Age *</Label>
                    <Input
                      id="age"
                      value={patientInfo.age}
                      onChange={(e) => setPatientInfo(prev => ({...prev, age: e.target.value}))}
                      placeholder="Enter age"
                      disabled={selectedPatient !== null}
                    />
                  </div>
                  <div>
                    <Label htmlFor="gender">Gender *</Label>
                    <Select
                      value={patientInfo.gender}
                      onValueChange={(value) => setPatientInfo(prev => ({...prev, gender: value}))}
                      disabled={selectedPatient !== null}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      value={patientInfo.phone}
                      onChange={(e) => setPatientInfo(prev => ({...prev, phone: e.target.value}))}
                      placeholder="Enter phone number"
                      disabled={selectedPatient !== null}
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email (Optional)</Label>
                    <Input
                      id="email"
                      type="email"
                      value={patientInfo.email}
                      onChange={(e) => setPatientInfo(prev => ({...prev, email: e.target.value}))}
                      placeholder="Enter email"
                      disabled={selectedPatient !== null}
                    />
                  </div>
                  <div>
                    <Label htmlFor="nationalId">National ID *</Label>
                    <Input
                      id="nationalId"
                      value={patientInfo.nationalId}
                      onChange={(e) => setPatientInfo(prev => ({...prev, nationalId: e.target.value}))}
                      placeholder="Enter national ID"
                      disabled={selectedPatient !== null}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Clinical Information */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <FileText className="h-5 w-5" />
                  <span>Clinical Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="symptoms">Symptoms/Complaints</Label>
                  <Textarea
                    id="symptoms"
                    value={clinicalInfo.symptoms}
                    onChange={(e) => setClinicalInfo(prev => ({...prev, symptoms: e.target.value}))}
                    placeholder="Describe patient's symptoms or complaints"
                    className="min-h-[80px]"
                  />
                </div>
                <div>
                  <Label htmlFor="diagnosis">Provisional Diagnosis</Label>
                  <Input
                    id="diagnosis"
                    value={clinicalInfo.diagnosis}
                    onChange={(e) => setClinicalInfo(prev => ({...prev, diagnosis: e.target.value}))}
                    placeholder="Enter provisional diagnosis"
                  />
                </div>
                <div>
                  <Label htmlFor="urgency">Urgency Level</Label>
                  <Select
                    value={clinicalInfo.urgency}
                    onValueChange={(value) => setClinicalInfo(prev => ({...prev, urgency: value}))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="routine">Routine</SelectItem>
                      <SelectItem value="urgent">Urgent</SelectItem>
                      <SelectItem value="stat">STAT (Immediate)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="notes">Additional Notes</Label>
                  <Textarea
                    id="notes"
                    value={clinicalInfo.notes}
                    onChange={(e) => setClinicalInfo(prev => ({...prev, notes: e.target.value}))}
                    placeholder="Any additional clinical notes or instructions"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Test Selection */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TestTube className="h-5 w-5" />
                  <span>Select Lab Tests</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {availableTests.map((test) => (
                    <div key={test.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={test.id}
                        checked={selectedTests.includes(test.id)}
                        onCheckedChange={() => handleTestSelection(test.id)}
                      />
                      <Label htmlFor={test.id} className="flex-1 cursor-pointer">
                        <div>
                          <div className="font-medium">{test.name}</div>
                          <div className="text-xs text-gray-500 dark:text-gray-400 flex items-center space-x-2">
                            <span>{test.category}</span>
                            {test.fasting && (
                              <Badge variant="secondary" className="text-xs">Fasting Required</Badge>
                            )}
                          </div>
                        </div>
                      </Label>
                    </div>
                  ))}
                </div>
                {selectedTests.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <Label className="text-sm font-medium">Selected Tests ({selectedTests.length})</Label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {selectedTests.map(testId => {
                        const test = availableTests.find(t => t.id === testId)
                        return (
                          <Badge key={testId} variant="secondary" className="cursor-pointer"
                                 onClick={() => handleTestSelection(testId)}>
                            {test?.name} ×
                          </Badge>
                        )
                      })}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Lab Selection Sidebar */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5" />
                  <span>Select Laboratory</span>
                </CardTitle>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input placeholder="Search labs..." className="pl-10" />
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="space-y-4 p-6">
                  {recommendedLabs.map((lab) => (
                    <div key={lab.id} 
                         className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                           selectedLabs.includes(lab.id) 
                             ? 'border-green-500 bg-green-50 dark:bg-green-900/20' 
                             : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'
                         }`}
                         onClick={() => handleLabSelection(lab.id)}>
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-medium text-gray-900 dark:text-white">{lab.name}</h3>
                        {lab.isRecommended && (
                          <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                            Recommended
                          </Badge>
                        )}
                      </div>
                      
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{lab.address}</p>
                      
                      <div className="flex items-center space-x-2 mb-2">
                        <div className="flex items-center">
                          <Star className="h-3 w-3 text-yellow-400 fill-current" />
                          <span className="text-xs ml-1">{lab.rating}</span>
                        </div>
                        <span className="text-xs text-gray-500">•</span>
                        <span className="text-xs text-gray-600 dark:text-gray-300">{lab.distance}</span>
                        <span className="text-xs text-gray-500">•</span>
                        <span className="text-xs text-gray-600 dark:text-gray-300">{lab.estimatedTime}</span>
                      </div>
                      
                      <div className="flex flex-wrap gap-1 mb-2">
                        {lab.specialties.slice(0, 2).map((specialty, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {specialty}
                          </Badge>
                        ))}
                        {lab.specialties.length > 2 && (
                          <Badge variant="outline" className="text-xs">
                            +{lab.specialties.length - 2} more
                          </Badge>
                        )}
                      </div>
                      
                      <div className="text-xs text-gray-500 dark:text-gray-400 space-y-1">
                        <div className="flex items-center">
                          <Clock className="h-3 w-3 mr-1" />
                          {lab.workingHours}
                        </div>
                        <div className="flex items-center">
                          <Phone className="h-3 w-3 mr-1" />
                          {lab.phone}
                        </div>
                      </div>
                      
                      {selectedLabs.includes(lab.id) && (
                        <div className="mt-2">
                          <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Selected
                          </Badge>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                
                <div className="p-6 border-t border-gray-200 dark:border-gray-700">
                  <Button
                    onClick={generateReferral}
                    disabled={selectedLabs.length === 0 || selectedTests.length === 0 || !patientInfo.name}
                    className="w-full bg-green-600 hover:bg-green-700 text-white"
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Generate Digital Referral
                  </Button>
                  
                  {(selectedLabs.length === 0 || selectedTests.length === 0 || !patientInfo.name) && (
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-center">
                      Please complete patient info, select labs and tests
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <AIChatbot context="lab" />
    </div>
  )
}
