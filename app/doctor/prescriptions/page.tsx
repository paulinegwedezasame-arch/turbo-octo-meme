"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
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
  Pill,
  Plus,
  Search,
  User,
  Calendar,
  Clock,
  FileText,
  MessageCircle,
  CheckCircle,
  AlertTriangle,
  Edit,
  Trash2,
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function DoctorPrescriptionsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedPatient, setSelectedPatient] = useState("")
  const [isAddingPrescription, setIsAddingPrescription] = useState(false)
  const router = useRouter()

  // Available patients
  const availablePatients = [
    { id: 1, name: "Sarah Johnson", age: 34, avatar: "SJ", status: "online" },
    { id: 2, name: "Michael Chen", age: 28, avatar: "MC", status: "online" },
    { id: 3, name: "Emily Rodriguez", age: 42, avatar: "ER", status: "offline" },
    { id: 4, name: "David Wilson", age: 55, avatar: "DW", status: "online" },
    { id: 5, name: "John Doe", age: 45, avatar: "JD", status: "offline" },
  ]

  // Existing prescriptions
  const [prescriptions, setPrescriptions] = useState([
    {
      id: 1,
      patient: "Sarah Johnson",
      patientId: 1,
      medication: "Lisinopril",
      dosage: "10mg",
      frequency: "Once daily",
      duration: "30 days",
      quantity: 30,
      instructions: "Take with food in the morning",
      diagnosis: "Hypertension",
      prescribedDate: "2024-01-15",
      status: "Active",
      refillsRemaining: 2,
    },
    {
      id: 2,
      patient: "Michael Chen",
      patientId: 2,
      medication: "Metformin",
      dosage: "500mg",
      frequency: "Twice daily",
      duration: "90 days",
      quantity: 180,
      instructions: "Take with meals, morning and evening",
      diagnosis: "Type 2 Diabetes",
      prescribedDate: "2024-01-12",
      status: "Active",
      refillsRemaining: 5,
    },
    {
      id: 3,
      patient: "Emily Rodriguez",
      patientId: 3,
      medication: "Levothyroxine",
      dosage: "75mcg",
      frequency: "Once daily",
      duration: "90 days",
      quantity: 90,
      instructions: "Take on empty stomach, 30 minutes before breakfast",
      diagnosis: "Hypothyroidism",
      prescribedDate: "2024-01-10",
      status: "Completed",
      refillsRemaining: 0,
    },
  ])

  // New prescription form data
  const [newPrescription, setNewPrescription] = useState({
    patient: "",
    medication: "",
    dosage: "",
    frequency: "",
    duration: "",
    quantity: "",
    instructions: "",
    diagnosis: "",
    refills: "",
  })

  // Common medications with dosages
  const commonMedications = [
    { name: "Lisinopril", dosages: ["5mg", "10mg", "20mg", "40mg"] },
    { name: "Metformin", dosages: ["500mg", "850mg", "1000mg"] },
    { name: "Levothyroxine", dosages: ["25mcg", "50mcg", "75mcg", "100mcg", "125mcg"] },
    { name: "Amoxicillin", dosages: ["250mg", "500mg", "875mg"] },
    { name: "Omeprazole", dosages: ["10mg", "20mg", "40mg"] },
    { name: "Atorvastatin", dosages: ["10mg", "20mg", "40mg", "80mg"] },
    { name: "Amlodipine", dosages: ["2.5mg", "5mg", "10mg"] },
    { name: "Hydrochlorothiazide", dosages: ["12.5mg", "25mg", "50mg"] },
  ]

  // Common frequencies
  const frequencies = [
    "Once daily",
    "Twice daily",
    "Three times daily",
    "Four times daily",
    "Every 4 hours",
    "Every 6 hours",
    "Every 8 hours",
    "Every 12 hours",
    "As needed",
    "Before meals",
    "After meals",
    "At bedtime",
  ]

  // Handle adding new prescription
  const handleAddPrescription = () => {
    if (!newPrescription.patient || !newPrescription.medication) {
      alert("Please select a patient and enter medication details")
      return
    }

    const patient = availablePatients.find(p => p.id.toString() === newPrescription.patient)
    if (!patient) return

    const prescription = {
      id: Date.now(),
      patient: patient.name,
      patientId: patient.id,
      medication: newPrescription.medication,
      dosage: newPrescription.dosage,
      frequency: newPrescription.frequency,
      duration: newPrescription.duration,
      quantity: parseInt(newPrescription.quantity) || 0,
      instructions: newPrescription.instructions,
      diagnosis: newPrescription.diagnosis,
      prescribedDate: new Date().toISOString().split('T')[0],
      status: "Active",
      refillsRemaining: parseInt(newPrescription.refills) || 0,
    }

    setPrescriptions(prev => [prescription, ...prev])
    setNewPrescription({
      patient: "",
      medication: "",
      dosage: "",
      frequency: "",
      duration: "",
      quantity: "",
      instructions: "",
      diagnosis: "",
      refills: "",
    })
    setIsAddingPrescription(false)
  }

  // Function to navigate to patient chat
  const openPatientChat = (patientName: string) => {
    router.push(`/consultations?patient=${encodeURIComponent(patientName)}`)
  }

  // Filter prescriptions based on search
  const filteredPrescriptions = prescriptions.filter((prescription) =>
    prescription.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
    prescription.medication.toLowerCase().includes(searchTerm.toLowerCase()) ||
    prescription.diagnosis.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Prescription Management</h1>
            <p className="text-gray-600">Create and manage patient prescriptions</p>
          </div>
          
          <Dialog open={isAddingPrescription} onOpenChange={setIsAddingPrescription}>
            <DialogTrigger asChild>
              <Button className="bg-green-600 hover:bg-green-700 text-white">
                <Plus className="h-4 w-4 mr-2" />
                Add Prescription
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Add New Prescription</DialogTitle>
                <DialogDescription>
                  Create a new prescription for a patient. The prescription will appear in their pharmacy section.
                </DialogDescription>
              </DialogHeader>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Patient Selection */}
                <div className="md:col-span-2">
                  <Label htmlFor="patient">Select Patient *</Label>
                  <Select value={newPrescription.patient} onValueChange={(value) => 
                    setNewPrescription(prev => ({...prev, patient: value}))
                  }>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a patient" />
                    </SelectTrigger>
                    <SelectContent>
                      {availablePatients.map((patient) => (
                        <SelectItem key={patient.id} value={patient.id.toString()}>
                          <div className="flex items-center space-x-2">
                            <Avatar className="w-6 h-6">
                              <AvatarFallback className="bg-green-100 text-green-600 text-xs">
                                {patient.avatar}
                              </AvatarFallback>
                            </Avatar>
                            <span>{patient.name} (Age: {patient.age})</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Medication */}
                <div>
                  <Label htmlFor="medication">Medication *</Label>
                  <Select value={newPrescription.medication} onValueChange={(value) =>
                    setNewPrescription(prev => ({...prev, medication: value}))
                  }>
                    <SelectTrigger>
                      <SelectValue placeholder="Select medication" />
                    </SelectTrigger>
                    <SelectContent>
                      {commonMedications.map((med) => (
                        <SelectItem key={med.name} value={med.name}>
                          {med.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Dosage */}
                <div>
                  <Label htmlFor="dosage">Dosage *</Label>
                  {newPrescription.medication && (
                    <Select value={newPrescription.dosage} onValueChange={(value) =>
                      setNewPrescription(prev => ({...prev, dosage: value}))
                    }>
                      <SelectTrigger>
                        <SelectValue placeholder="Select dosage" />
                      </SelectTrigger>
                      <SelectContent>
                        {commonMedications
                          .find(med => med.name === newPrescription.medication)
                          ?.dosages.map((dosage) => (
                          <SelectItem key={dosage} value={dosage}>
                            {dosage}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                  {!newPrescription.medication && (
                    <Input placeholder="Enter dosage" disabled />
                  )}
                </div>

                {/* Frequency */}
                <div>
                  <Label htmlFor="frequency">Frequency *</Label>
                  <Select value={newPrescription.frequency} onValueChange={(value) =>
                    setNewPrescription(prev => ({...prev, frequency: value}))
                  }>
                    <SelectTrigger>
                      <SelectValue placeholder="Select frequency" />
                    </SelectTrigger>
                    <SelectContent>
                      {frequencies.map((freq) => (
                        <SelectItem key={freq} value={freq}>
                          {freq}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Duration */}
                <div>
                  <Label htmlFor="duration">Duration</Label>
                  <Select value={newPrescription.duration} onValueChange={(value) =>
                    setNewPrescription(prev => ({...prev, duration: value}))
                  }>
                    <SelectTrigger>
                      <SelectValue placeholder="Select duration" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="7 days">7 days</SelectItem>
                      <SelectItem value="14 days">14 days</SelectItem>
                      <SelectItem value="30 days">30 days</SelectItem>
                      <SelectItem value="60 days">60 days</SelectItem>
                      <SelectItem value="90 days">90 days</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Quantity */}
                <div>
                  <Label htmlFor="quantity">Quantity</Label>
                  <Input
                    type="number"
                    placeholder="Number of tablets/capsules"
                    value={newPrescription.quantity}
                    onChange={(e) => setNewPrescription(prev => ({...prev, quantity: e.target.value}))}
                  />
                </div>

                {/* Refills */}
                <div>
                  <Label htmlFor="refills">Refills Allowed</Label>
                  <Select value={newPrescription.refills} onValueChange={(value) =>
                    setNewPrescription(prev => ({...prev, refills: value}))
                  }>
                    <SelectTrigger>
                      <SelectValue placeholder="Select refills" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0">0 (No refills)</SelectItem>
                      <SelectItem value="1">1 refill</SelectItem>
                      <SelectItem value="2">2 refills</SelectItem>
                      <SelectItem value="3">3 refills</SelectItem>
                      <SelectItem value="5">5 refills</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Diagnosis */}
                <div className="md:col-span-2">
                  <Label htmlFor="diagnosis">Diagnosis</Label>
                  <Input
                    placeholder="Enter diagnosis or condition"
                    value={newPrescription.diagnosis}
                    onChange={(e) => setNewPrescription(prev => ({...prev, diagnosis: e.target.value}))}
                  />
                </div>

                {/* Instructions */}
                <div className="md:col-span-2">
                  <Label htmlFor="instructions">Special Instructions</Label>
                  <Textarea
                    placeholder="Enter any special instructions for the patient..."
                    value={newPrescription.instructions}
                    onChange={(e) => setNewPrescription(prev => ({...prev, instructions: e.target.value}))}
                    className="min-h-[80px]"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-4">
                <Button variant="outline" onClick={() => setIsAddingPrescription(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddPrescription} className="bg-green-600 hover:bg-green-700">
                  Add Prescription
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Search and Filter */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex items-center space-x-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search by patient, medication, or diagnosis..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={selectedPatient} onValueChange={setSelectedPatient}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="All Patients" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Patients</SelectItem>
                  {availablePatients.map((patient) => (
                    <SelectItem key={patient.id} value={patient.name}>
                      {patient.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Prescriptions List */}
        <div className="space-y-4">
          {filteredPrescriptions
            .filter(prescription => !selectedPatient || prescription.patient === selectedPatient)
            .map((prescription) => {
              const patient = availablePatients.find(p => p.id === prescription.patientId)
              const chatAvailable = patient?.status === "online"

              return (
                <Card key={prescription.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      {/* Patient Info */}
                      <div className="flex items-center space-x-4">
                        <div className="relative">
                          <Avatar className="w-12 h-12">
                            <AvatarFallback className="bg-green-100 text-green-600">
                              {prescription.patient.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          {chatAvailable && (
                            <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                          )}
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <h3 className="font-semibold text-gray-900">{prescription.patient}</h3>
                            {chatAvailable && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => openPatientChat(prescription.patient)}
                                className="h-6 px-2 text-xs bg-green-50 border-green-200 text-green-700 hover:bg-green-100"
                              >
                                <MessageCircle className="h-3 w-3 mr-1" />
                                Chat
                              </Button>
                            )}
                          </div>
                          <p className="text-sm text-gray-500">Prescribed on {prescription.prescribedDate}</p>
                        </div>
                      </div>

                      {/* Status and Actions */}
                      <div className="flex items-center space-x-2">
                        <Badge 
                          className={
                            prescription.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                          }
                        >
                          {prescription.status === 'Active' && <CheckCircle className="h-3 w-3 mr-1" />}
                          {prescription.status}
                        </Badge>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-red-600 hover:text-red-700">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Prescription Details */}
                    <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-gray-50 rounded-lg">
                      <div>
                        <Label className="text-xs font-medium text-gray-500">MEDICATION</Label>
                        <p className="font-medium">{prescription.medication}</p>
                        <p className="text-sm text-gray-600">{prescription.dosage}</p>
                      </div>
                      <div>
                        <Label className="text-xs font-medium text-gray-500">FREQUENCY</Label>
                        <p className="font-medium">{prescription.frequency}</p>
                        <p className="text-sm text-gray-600">{prescription.duration}</p>
                      </div>
                      <div>
                        <Label className="text-xs font-medium text-gray-500">QUANTITY</Label>
                        <p className="font-medium">{prescription.quantity} tablets</p>
                        <p className="text-sm text-gray-600">{prescription.refillsRemaining} refills left</p>
                      </div>
                      <div>
                        <Label className="text-xs font-medium text-gray-500">DIAGNOSIS</Label>
                        <p className="font-medium">{prescription.diagnosis}</p>
                      </div>
                    </div>

                    {/* Instructions */}
                    {prescription.instructions && (
                      <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                        <Label className="text-xs font-medium text-blue-700">INSTRUCTIONS</Label>
                        <p className="text-sm text-blue-800">{prescription.instructions}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )
            })}
        </div>

        {/* No Results */}
        {filteredPrescriptions.length === 0 && (
          <div className="text-center py-12">
            <Pill className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No prescriptions found</h3>
            <p className="text-gray-600 mb-4">No prescriptions match your current search criteria.</p>
            <Button
              onClick={() => {
                setSearchTerm("")
                setSelectedPatient("")
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
