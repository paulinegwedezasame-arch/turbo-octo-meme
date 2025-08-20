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
  Pill,
  Plus,
  Minus,
  FileText,
  Download,
  Send,
  CheckCircle,
  AlertCircle,
  ArrowLeft,
  User,
  Calendar,
  Clock,
  Search,
  Trash2,
} from "lucide-react"
import Link from "next/link"
import { AIChatbot } from "@/components/ai-chatbot"
import { ThemeToggle } from "@/components/theme-toggle"

interface Medication {
  id: string
  name: string
  genericName: string
  strength: string
  dosageForm: string
  instructions: string
  quantity: string
  refills: number
  duration: string
}

interface Patient {
  name: string
  age: string
  gender: string
  phone: string
  email: string
  nationalId: string
  allergies: string[]
  currentMedications: string[]
}

export default function PrescriptionPage() {
  const [step, setStep] = useState<'patient' | 'medications' | 'review' | 'generated'>('patient')
  const [patientInfo, setPatientInfo] = useState<Patient>({
    name: "",
    age: "",
    gender: "",
    phone: "",
    email: "",
    nationalId: "",
    allergies: [],
    currentMedications: [],
  })
  
  const [medications, setMedications] = useState<Medication[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [prescriptionId, setPrescriptionId] = useState("")
  const [doctorNotes, setDoctorNotes] = useState("")
  const [followUpDate, setFollowUpDate] = useState("")

  // Sample medication database
  const medicationDatabase = [
    { id: "1", name: "Lisinopril", genericName: "Lisinopril", strength: "10mg", dosageForm: "Tablet", category: "ACE Inhibitor" },
    { id: "2", name: "Metformin", genericName: "Metformin HCL", strength: "500mg", dosageForm: "Tablet", category: "Antidiabetic" },
    { id: "3", name: "Amlodipine", genericName: "Amlodipine Besylate", strength: "5mg", dosageForm: "Tablet", category: "Calcium Channel Blocker" },
    { id: "4", name: "Atorvastatin", genericName: "Atorvastatin Calcium", strength: "20mg", dosageForm: "Tablet", category: "Statin" },
    { id: "5", name: "Levothyroxine", genericName: "Levothyroxine Sodium", strength: "50mcg", dosageForm: "Tablet", category: "Thyroid Hormone" },
    { id: "6", name: "Omeprazole", genericName: "Omeprazole", strength: "20mg", dosageForm: "Capsule", category: "PPI" },
    { id: "7", name: "Amoxicillin", genericName: "Amoxicillin", strength: "500mg", dosageForm: "Capsule", category: "Antibiotic" },
    { id: "8", name: "Ibuprofen", genericName: "Ibuprofen", strength: "200mg", dosageForm: "Tablet", category: "NSAID" },
  ]

  const filteredMedications = medicationDatabase.filter(med =>
    med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    med.genericName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    med.category.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const addMedication = (med: any) => {
    const newMedication: Medication = {
      id: Date.now().toString(),
      name: med.name,
      genericName: med.genericName,
      strength: med.strength,
      dosageForm: med.dosageForm,
      instructions: "",
      quantity: "",
      refills: 0,
      duration: "",
    }
    setMedications([...medications, newMedication])
    setSearchTerm("")
  }

  const updateMedication = (id: string, field: keyof Medication, value: string | number) => {
    setMedications(medications.map(med =>
      med.id === id ? { ...med, [field]: value } : med
    ))
  }

  const removeMedication = (id: string) => {
    setMedications(medications.filter(med => med.id !== id))
  }

  const generatePrescription = () => {
    const id = `RX-${Date.now().toString().slice(-8).toUpperCase()}`
    setPrescriptionId(id)
    setStep('generated')
  }

  const renderPatientInfo = () => (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <User className="h-5 w-5" />
          <span>Patient Information</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="patientName">Patient Name *</Label>
            <Input
              id="patientName"
              value={patientInfo.name}
              onChange={(e) => setPatientInfo(prev => ({...prev, name: e.target.value}))}
              placeholder="Enter patient name"
            />
          </div>
          <div>
            <Label htmlFor="age">Age *</Label>
            <Input
              id="age"
              value={patientInfo.age}
              onChange={(e) => setPatientInfo(prev => ({...prev, age: e.target.value}))}
              placeholder="Enter age"
            />
          </div>
          <div>
            <Label htmlFor="gender">Gender *</Label>
            <Select
              value={patientInfo.gender}
              onValueChange={(value) => setPatientInfo(prev => ({...prev, gender: value}))}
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
            />
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={patientInfo.email}
              onChange={(e) => setPatientInfo(prev => ({...prev, email: e.target.value}))}
              placeholder="Enter email"
            />
          </div>
          <div>
            <Label htmlFor="nationalId">National ID *</Label>
            <Input
              id="nationalId"
              value={patientInfo.nationalId}
              onChange={(e) => setPatientInfo(prev => ({...prev, nationalId: e.target.value}))}
              placeholder="Enter national ID"
            />
          </div>
        </div>

        <div>
          <Label htmlFor="allergies">Known Allergies</Label>
          <Textarea
            id="allergies"
            placeholder="Enter any known allergies or drug sensitivities (separate with commas)"
            className="min-h-[80px]"
          />
        </div>

        <div>
          <Label htmlFor="currentMedications">Current Medications</Label>
          <Textarea
            id="currentMedications"
            placeholder="List current medications patient is taking (separate with commas)"
            className="min-h-[80px]"
          />
        </div>

        <div className="flex justify-end">
          <Button
            onClick={() => setStep('medications')}
            disabled={!patientInfo.name || !patientInfo.age || !patientInfo.gender || !patientInfo.phone || !patientInfo.nationalId}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            Continue to Medications
          </Button>
        </div>
      </CardContent>
    </Card>
  )

  const renderMedications = () => (
    <div className="space-y-6">
      {/* Add Medications */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Pill className="h-5 w-5" />
            <span>Add Medications</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search medications by name, generic name, or category..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {searchTerm && filteredMedications.length > 0 && (
              <div className="border border-gray-200 dark:border-gray-700 rounded-lg max-h-64 overflow-y-auto">
                {filteredMedications.map((med) => (
                  <div
                    key={med.id}
                    className="p-3 hover:bg-gray-50 dark:hover:bg-gray-800 border-b border-gray-100 dark:border-gray-700 last:border-b-0 cursor-pointer"
                    onClick={() => addMedication(med)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-white">{med.name}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                          {med.genericName} - {med.strength} {med.dosageForm}
                        </p>
                        <Badge variant="secondary" className="text-xs mt-1">
                          {med.category}
                        </Badge>
                      </div>
                      <Plus className="h-5 w-5 text-green-600 dark:text-green-400" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Selected Medications */}
      <Card>
        <CardHeader>
          <CardTitle>Prescription Medications ({medications.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {medications.length === 0 ? (
            <div className="text-center py-8">
              <Pill className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No medications added</h3>
              <p className="text-gray-600 dark:text-gray-300">Search and add medications above</p>
            </div>
          ) : (
            <div className="space-y-4">
              {medications.map((med) => (
                <div key={med.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white">{med.name}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        {med.genericName} - {med.strength} {med.dosageForm}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeMedication(med.id)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor={`instructions-${med.id}`}>Instructions *</Label>
                      <Textarea
                        id={`instructions-${med.id}`}
                        value={med.instructions}
                        onChange={(e) => updateMedication(med.id, 'instructions', e.target.value)}
                        placeholder="e.g., Take 1 tablet by mouth twice daily with meals"
                        className="min-h-[80px]"
                      />
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor={`quantity-${med.id}`}>Quantity *</Label>
                        <Input
                          id={`quantity-${med.id}`}
                          value={med.quantity}
                          onChange={(e) => updateMedication(med.id, 'quantity', e.target.value)}
                          placeholder="e.g., 30 tablets"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor={`duration-${med.id}`}>Duration</Label>
                        <Input
                          id={`duration-${med.id}`}
                          value={med.duration}
                          onChange={(e) => updateMedication(med.id, 'duration', e.target.value)}
                          placeholder="e.g., 30 days"
                        />
                      </div>
                    </div>

                    <div>
                      <div className="mb-4">
                        <Label htmlFor={`refills-${med.id}`}>Refills</Label>
                        <div className="flex items-center space-x-2 mt-1">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateMedication(med.id, 'refills', Math.max(0, med.refills - 1))}
                            disabled={med.refills <= 0}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-12 text-center font-medium">{med.refills}</span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateMedication(med.id, 'refills', Math.min(5, med.refills + 1))}
                            disabled={med.refills >= 5}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>

                      <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                        <div className="flex items-start space-x-2">
                          <AlertCircle className="h-4 w-4 text-yellow-600 dark:text-yellow-400 mt-0.5 flex-shrink-0" />
                          <div className="text-xs text-yellow-800 dark:text-yellow-200">
                            <p className="font-medium">Drug Interaction Check</p>
                            <p>Always verify compatibility with patient's current medications</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="flex justify-between mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <Button variant="outline" onClick={() => setStep('patient')}>
              Back to Patient Info
            </Button>
            <Button
              onClick={() => setStep('review')}
              disabled={medications.length === 0 || !medications.every(med => med.instructions && med.quantity)}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              Review Prescription
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderReview = () => (
    <div className="space-y-6">
      {/* Patient Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <User className="h-5 w-5" />
            <span>Patient Summary</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-white mb-2">Patient Information</h4>
              <div className="space-y-1 text-sm">
                <div><strong>Name:</strong> {patientInfo.name}</div>
                <div><strong>Age:</strong> {patientInfo.age}</div>
                <div><strong>Gender:</strong> {patientInfo.gender}</div>
                <div><strong>Phone:</strong> {patientInfo.phone}</div>
                <div><strong>National ID:</strong> {patientInfo.nationalId}</div>
              </div>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 dark:text-white mb-2">Medical Information</h4>
              <div className="space-y-1 text-sm">
                <div><strong>Allergies:</strong> None listed</div>
                <div><strong>Current Medications:</strong> None listed</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Prescription Review */}
      <Card>
        <CardHeader>
          <CardTitle>Prescription Review</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {medications.map((med, index) => (
              <div key={med.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium">
                        {index + 1}
                      </span>
                      <h4 className="font-medium text-gray-900 dark:text-white">{med.name}</h4>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                      {med.genericName} - {med.strength} {med.dosageForm}
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <p><strong>Instructions:</strong> {med.instructions}</p>
                        <p><strong>Quantity:</strong> {med.quantity}</p>
                      </div>
                      <div>
                        <p><strong>Duration:</strong> {med.duration || 'Not specified'}</p>
                        <p><strong>Refills:</strong> {med.refills}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Additional Notes */}
      <Card>
        <CardHeader>
          <CardTitle>Additional Notes & Instructions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="doctorNotes">Doctor's Notes</Label>
            <Textarea
              id="doctorNotes"
              value={doctorNotes}
              onChange={(e) => setDoctorNotes(e.target.value)}
              placeholder="Add any additional instructions, warnings, or notes for the patient or pharmacist..."
              className="min-h-[100px]"
            />
          </div>
          
          <div>
            <Label htmlFor="followUp">Follow-up Date (Optional)</Label>
            <Input
              id="followUp"
              type="date"
              value={followUpDate}
              onChange={(e) => setFollowUpDate(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={() => setStep('medications')}>
          Back to Medications
        </Button>
        <Button
          onClick={generatePrescription}
          className="bg-green-600 hover:bg-green-700 text-white"
        >
          <FileText className="h-4 w-4 mr-2" />
          Generate Prescription
        </Button>
      </div>
    </div>
  )

  const renderGenerated = () => (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-400" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Prescription Generated Successfully!</h2>
        <p className="text-gray-600 dark:text-gray-300">The digital prescription is ready for the patient</p>
      </div>

      <Card className="max-w-4xl mx-auto">
        <CardHeader className="text-center border-b border-gray-200 dark:border-gray-700">
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">DIGITAL PRESCRIPTION</h3>
            <div className="text-2xl font-mono font-bold text-blue-600 dark:text-blue-400">
              {prescriptionId}
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Generated on {new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6 p-8">
          {/* Doctor Information */}
          <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Prescribing Physician</h4>
            <div className="text-sm space-y-1">
              <p><strong>Dr. Sarah Johnson, MD</strong></p>
              <p>Internal Medicine</p>
              <p>Medical License: MD-12345</p>
              <p>Phone: +1 (555) 123-4567</p>
              <p>City Medical Center, 123 Healthcare St, Medical District</p>
            </div>
          </div>

          {/* Patient Information */}
          <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Patient Information</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <p><strong>Name:</strong> {patientInfo.name}</p>
                <p><strong>Age:</strong> {patientInfo.age}</p>
                <p><strong>Gender:</strong> {patientInfo.gender}</p>
              </div>
              <div>
                <p><strong>Phone:</strong> {patientInfo.phone}</p>
                <p><strong>ID:</strong> {patientInfo.nationalId}</p>
                <p><strong>Date:</strong> {new Date().toLocaleDateString()}</p>
              </div>
            </div>
          </div>

          {/* Medications */}
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Prescription Details</h4>
            <div className="space-y-4">
              {medications.map((med, index) => (
                <div key={med.id} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <h5 className="font-medium text-gray-900 dark:text-white mb-1">
                        {med.name} ({med.genericName})
                      </h5>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                        {med.strength} {med.dosageForm}
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                        <div>
                          <p><strong>Instructions:</strong> {med.instructions}</p>
                          <p><strong>Quantity:</strong> {med.quantity}</p>
                        </div>
                        <div>
                          <p><strong>Duration:</strong> {med.duration || 'As directed'}</p>
                          <p><strong>Refills:</strong> {med.refills}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Doctor's Notes */}
          {doctorNotes && (
            <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Additional Notes</h4>
              <p className="text-sm text-gray-700 dark:text-gray-300">{doctorNotes}</p>
            </div>
          )}

          {/* Follow-up */}
          {followUpDate && (
            <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Follow-up</h4>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                Next appointment recommended: {new Date(followUpDate).toLocaleDateString()}
              </p>
            </div>
          )}

          {/* Footer */}
          <div className="border-t border-gray-200 dark:border-gray-700 pt-4 text-center">
            <p className="text-xs text-gray-500 dark:text-gray-400">
              This prescription is digitally signed and authenticated. 
              Present this to any authorized pharmacy for dispensing.
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-2xl mx-auto">
        <Button 
          onClick={() => window.print()}
          className="bg-blue-600 hover:bg-blue-700 text-white"
        >
          <Download className="h-4 w-4 mr-2" />
          Download PDF
        </Button>
        <Link href="/pharmacy-portal">
          <Button variant="outline" className="w-full sm:w-auto">
            <Send className="h-4 w-4 mr-2" />
            Send to Pharmacy
          </Button>
        </Link>
        <Button 
          variant="outline"
          onClick={() => {
            setStep('patient')
            setPatientInfo({
              name: "", age: "", gender: "", phone: "", email: "", nationalId: "", 
              allergies: [], currentMedications: []
            })
            setMedications([])
            setDoctorNotes("")
            setFollowUpDate("")
            setPrescriptionId("")
          }}
        >
          New Prescription
        </Button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/consultations" className="flex items-center text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back to Consultations
              </Link>
              <div className="h-6 w-px bg-gray-300 dark:bg-gray-600" />
              <h1 className="text-xl font-semibold text-gray-900 dark:text-white">Digital Prescription</h1>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Progress Indicator */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-center space-x-8">
            {[
              { key: 'patient', label: 'Patient Info', icon: User },
              { key: 'medications', label: 'Medications', icon: Pill },
              { key: 'review', label: 'Review', icon: FileText },
              { key: 'generated', label: 'Generated', icon: CheckCircle },
            ].map((stepInfo, index) => (
              <div key={stepInfo.key} className="flex items-center">
                <div className={`flex items-center space-x-2 ${
                  step === stepInfo.key 
                    ? 'text-blue-600 dark:text-blue-400' 
                    : ['medications', 'review', 'generated'].includes(step) && index < ['patient', 'medications', 'review', 'generated'].indexOf(step)
                    ? 'text-green-600 dark:text-green-400'
                    : 'text-gray-400 dark:text-gray-600'
                }`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    step === stepInfo.key
                      ? 'bg-blue-100 dark:bg-blue-900'
                      : ['medications', 'review', 'generated'].includes(step) && index < ['patient', 'medications', 'review', 'generated'].indexOf(step)
                      ? 'bg-green-100 dark:bg-green-900'
                      : 'bg-gray-100 dark:bg-gray-800'
                  }`}>
                    <stepInfo.icon className="h-4 w-4" />
                  </div>
                  <span className="font-medium">{stepInfo.label}</span>
                </div>
                {index < 3 && (
                  <div className={`w-8 h-px mx-4 ${
                    ['medications', 'review', 'generated'].includes(step) && index < ['patient', 'medications', 'review', 'generated'].indexOf(step)
                      ? 'bg-green-300 dark:bg-green-700'
                      : 'bg-gray-300 dark:bg-gray-600'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {step === 'patient' && renderPatientInfo()}
        {step === 'medications' && renderMedications()}
        {step === 'review' && renderReview()}
        {step === 'generated' && renderGenerated()}
      </div>

      <AIChatbot context="pharmacy" />
    </div>
  )
}
