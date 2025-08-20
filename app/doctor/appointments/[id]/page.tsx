"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { format } from "date-fns"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  ArrowLeft,
  Calendar,
  Clock,
  FileText,
  MessageCircle,
  Phone,
  Video,
  Clipboard,
  Pill,
  AlertCircle,
  CheckCircle,
  X,
} from "lucide-react"

export default function AppointmentDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const appointmentId = params.id
  const [activeTab, setActiveTab] = useState("details")
  const [notes, setNotes] = useState("")
  const [diagnosis, setDiagnosis] = useState("")
  const [medication, setMedication] = useState("")
  const [dosage, setDosage] = useState("")
  const [frequency, setFrequency] = useState("")
  const [duration, setDuration] = useState("")
  const [showPrescriptionForm, setShowPrescriptionForm] = useState(false)
  const [prescriptions, setPrescriptions] = useState<any[]>([])
  const [meetLink, setMeetLink] = useState("https://meet.google.com/abc-defg-hij")

  // Mock appointment data - would come from API
  const appointment = {
    id: appointmentId,
    patient: {
      name: "Anita Clark",
      age: 34,
      gender: "Female",
      avatar: "/placeholder.svg?height=60&width=60&text=AC",
      phone: "+1 (555) 123-4567",
      email: "anita.clark@example.com",
    },
    date: "2025-03-18",
    time: "09:00 - 10:00",
    format: "Online",
    status: "upcoming",
    reason: "Follow-up on hypertension medication",
    vitalSigns: {
      bloodPressure: "130/85 mmHg",
      heartRate: "78 bpm",
      temperature: "98.6°F",
      respiratoryRate: "16 breaths/min",
      oxygenSaturation: "98%",
    },
    medicalHistory: [
      {
        condition: "Hypertension",
        diagnosedDate: "2023-05-15",
        status: "Active",
      },
      {
        condition: "Type 2 Diabetes",
        diagnosedDate: "2022-03-10",
        status: "Active",
      },
    ],
    medications: [
      {
        name: "Lisinopril",
        dosage: "10mg",
        frequency: "Once daily",
        startDate: "2023-05-15",
      },
      {
        name: "Metformin",
        dosage: "500mg",
        frequency: "Twice daily",
        startDate: "2022-03-10",
      },
    ],
    allergies: ["Penicillin", "Sulfa drugs"],
    previousVisits: [
      {
        date: "2025-02-15",
        reason: "Hypertension follow-up",
        diagnosis: "Hypertension, well-controlled",
        doctor: "Dr. Elizabeth White",
      },
      {
        date: "2025-01-10",
        reason: "Annual physical examination",
        diagnosis: "Hypertension, Type 2 Diabetes",
        doctor: "Dr. Elizabeth White",
      },
    ],
  }

  // Handle back navigation
  const handleBack = () => {
    router.back()
  }

  // Handle adding a new prescription
  const handleAddPrescription = () => {
    if (medication && dosage && frequency && duration) {
      setPrescriptions([
        ...prescriptions,
        {
          id: Date.now().toString(),
          medication,
          dosage,
          frequency,
          duration,
        },
      ])
      setMedication("")
      setDosage("")
      setFrequency("")
      setDuration("")
      setShowPrescriptionForm(false)
    }
  }

  // Handle removing a prescription
  const handleRemovePrescription = (id: string) => {
    setPrescriptions(prescriptions.filter((p) => p.id !== id))
  }

  // Handle starting the appointment
  const handleStartAppointment = () => {
    window.open(meetLink, "_blank")
  }

  // Handle completing the appointment
  const handleCompleteAppointment = () => {
    // Save all data and mark appointment as complete
    alert("Appointment completed and records saved!")
    router.push("/doctor/dashboard")
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Button variant="ghost" size="icon" onClick={handleBack}>
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <h1 className="ml-4 text-xl font-semibold">Appointment Details</h1>
            </div>

            <div className="flex items-center space-x-2">
              <Badge
                className={
                  appointment.status === "upcoming"
                    ? "bg-blue-100 text-blue-800"
                    : appointment.status === "completed"
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                }
              >
                {appointment.status === "upcoming" ? (
                  <Clock className="h-3 w-3 mr-1" />
                ) : appointment.status === "completed" ? (
                  <CheckCircle className="h-3 w-3 mr-1" />
                ) : (
                  <X className="h-3 w-3 mr-1" />
                )}
                {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
              </Badge>

              {appointment.format === "Online" && (
                <Button className="bg-blue-600 hover:bg-blue-700" onClick={handleStartAppointment}>
                  <Video className="h-4 w-4 mr-2" />
                  Start Google Meet
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Patient Information */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Patient Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-4 mb-6">
                  <Avatar className="h-16 w-16">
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
                    <h3 className="text-lg font-medium">{appointment.patient.name}</h3>
                    <p className="text-sm text-gray-500">
                      {appointment.patient.age} years, {appointment.patient.gender}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-1">Contact Information</h4>
                    <div className="flex items-center text-sm mb-1">
                      <Phone className="h-4 w-4 mr-2 text-gray-400" />
                      <span>{appointment.patient.phone}</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <MessageCircle className="h-4 w-4 mr-2 text-gray-400" />
                      <span>{appointment.patient.email}</span>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-1">Appointment Details</h4>
                    <div className="flex items-center text-sm mb-1">
                      <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                      <span>{format(new Date(appointment.date), "MMMM d, yyyy")}</span>
                    </div>
                    <div className="flex items-center text-sm mb-1">
                      <Clock className="h-4 w-4 mr-2 text-gray-400" />
                      <span>{appointment.time}</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <Video className="h-4 w-4 mr-2 text-gray-400" />
                      <span>{appointment.format}</span>
                    </div>
                  </div>

                  {appointment.format === "Online" && (
                    <div>
                      <h4 className="text-sm font-medium text-gray-500 mb-1">Google Meet Link</h4>
                      <div className="flex items-center">
                        <Input value={meetLink} readOnly className="text-sm" />
                        <Button
                          variant="outline"
                          size="icon"
                          className="ml-2 bg-transparent"
                          onClick={() => {
                            navigator.clipboard.writeText(meetLink)
                            alert("Link copied to clipboard!")
                          }}
                        >
                          <Clipboard className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  )}

                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-1">Reason for Visit</h4>
                    <p className="text-sm">{appointment.reason}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-1">Allergies</h4>
                    <div className="flex flex-wrap gap-1">
                      {appointment.allergies.map((allergy, index) => (
                        <Badge key={index} variant="outline" className="bg-red-50 text-red-700 border-red-200">
                          <AlertCircle className="h-3 w-3 mr-1" />
                          {allergy}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-4 mb-6">
                <TabsTrigger value="details" className="text-sm">
                  Details
                </TabsTrigger>
                <TabsTrigger value="medical-history" className="text-sm">
                  Medical History
                </TabsTrigger>
                <TabsTrigger value="prescriptions" className="text-sm">
                  Prescriptions
                </TabsTrigger>
                <TabsTrigger value="notes" className="text-sm">
                  Notes
                </TabsTrigger>
              </TabsList>

              {/* Details Tab */}
              <TabsContent value="details" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Vital Signs</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <div className="text-xs text-blue-600 mb-1">Blood Pressure</div>
                        <div className="text-lg font-semibold">{appointment.vitalSigns.bloodPressure}</div>
                      </div>
                      <div className="bg-green-50 p-4 rounded-lg">
                        <div className="text-xs text-green-600 mb-1">Heart Rate</div>
                        <div className="text-lg font-semibold">{appointment.vitalSigns.heartRate}</div>
                      </div>
                      <div className="bg-purple-50 p-4 rounded-lg">
                        <div className="text-xs text-purple-600 mb-1">Temperature</div>
                        <div className="text-lg font-semibold">{appointment.vitalSigns.temperature}</div>
                      </div>
                      <div className="bg-orange-50 p-4 rounded-lg">
                        <div className="text-xs text-orange-600 mb-1">Respiratory Rate</div>
                        <div className="text-lg font-semibold">{appointment.vitalSigns.respiratoryRate}</div>
                      </div>
                      <div className="bg-cyan-50 p-4 rounded-lg">
                        <div className="text-xs text-cyan-600 mb-1">Oxygen Saturation</div>
                        <div className="text-lg font-semibold">{appointment.vitalSigns.oxygenSaturation}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex justify-between items-center">
                      <span>Diagnosis</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Textarea
                      placeholder="Enter diagnosis..."
                      value={diagnosis}
                      onChange={(e) => setDiagnosis(e.target.value)}
                      className="min-h-[100px]"
                    />
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Medical History Tab */}
              <TabsContent value="medical-history" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Medical Conditions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {appointment.medicalHistory.map((condition, index) => (
                        <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h4 className="font-medium">{condition.condition}</h4>
                            <p className="text-sm text-gray-500">
                              Diagnosed: {format(new Date(condition.diagnosedDate), "MMMM d, yyyy")}
                            </p>
                          </div>
                          <Badge
                            className={
                              condition.status === "Active"
                                ? "bg-green-100 text-green-800"
                                : "bg-gray-100 text-gray-800"
                            }
                          >
                            {condition.status}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Current Medications</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {appointment.medications.map((medication, index) => (
                        <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h4 className="font-medium">{medication.name}</h4>
                            <p className="text-sm text-gray-500">
                              {medication.dosage}, {medication.frequency}
                            </p>
                            <p className="text-xs text-gray-500">
                              Started: {format(new Date(medication.startDate), "MMMM d, yyyy")}
                            </p>
                          </div>
                          <Pill className="h-5 w-5 text-blue-500" />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Previous Visits</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {appointment.previousVisits.map((visit, index) => (
                        <div key={index} className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex justify-between items-center mb-2">
                            <h4 className="font-medium">{format(new Date(visit.date), "MMMM d, yyyy")}</h4>
                            <span className="text-sm text-gray-500">{visit.doctor}</span>
                          </div>
                          <p className="text-sm mb-1">
                            <span className="font-medium">Reason:</span> {visit.reason}
                          </p>
                          <p className="text-sm">
                            <span className="font-medium">Diagnosis:</span> {visit.diagnosis}
                          </p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Prescriptions Tab */}
              <TabsContent value="prescriptions" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex justify-between items-center">
                      <span>Prescriptions</span>
                      {!showPrescriptionForm && (
                        <Button
                          size="sm"
                          onClick={() => setShowPrescriptionForm(true)}
                          className="bg-green-600 hover:bg-green-700"
                        >
                          Add Prescription
                        </Button>
                      )}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {showPrescriptionForm && (
                      <div className="mb-6 p-4 border rounded-lg">
                        <h3 className="font-medium mb-4">New Prescription</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div>
                            <Label htmlFor="medication">Medication</Label>
                            <Input
                              id="medication"
                              value={medication}
                              onChange={(e) => setMedication(e.target.value)}
                              placeholder="Medication name"
                            />
                          </div>
                          <div>
                            <Label htmlFor="dosage">Dosage</Label>
                            <Input
                              id="dosage"
                              value={dosage}
                              onChange={(e) => setDosage(e.target.value)}
                              placeholder="e.g., 10mg"
                            />
                          </div>
                          <div>
                            <Label htmlFor="frequency">Frequency</Label>
                            <Input
                              id="frequency"
                              value={frequency}
                              onChange={(e) => setFrequency(e.target.value)}
                              placeholder="e.g., Once daily"
                            />
                          </div>
                          <div>
                            <Label htmlFor="duration">Duration</Label>
                            <Input
                              id="duration"
                              value={duration}
                              onChange={(e) => setDuration(e.target.value)}
                              placeholder="e.g., 7 days"
                            />
                          </div>
                        </div>
                        <div className="flex justify-end space-x-2">
                          <Button variant="outline" onClick={() => setShowPrescriptionForm(false)}>
                            Cancel
                          </Button>
                          <Button onClick={handleAddPrescription} className="bg-green-600 hover:bg-green-700">
                            Add
                          </Button>
                        </div>
                      </div>
                    )}

                    {prescriptions.length > 0 ? (
                      <div className="space-y-4">
                        {prescriptions.map((prescription) => (
                          <div
                            key={prescription.id}
                            className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
                          >
                            <div>
                              <h4 className="font-medium">{prescription.medication}</h4>
                              <p className="text-sm text-gray-500">
                                {prescription.dosage}, {prescription.frequency}, {prescription.duration}
                              </p>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleRemovePrescription(prescription.id)}
                              className="text-red-500 hover:text-red-700 hover:bg-red-50"
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8 text-gray-500">
                        <FileText className="h-12 w-12 mx-auto mb-2 opacity-20" />
                        <p>No prescriptions added yet</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Notes Tab */}
              <TabsContent value="notes">
                <Card>
                  <CardHeader>
                    <CardTitle>Clinical Notes</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Textarea
                      placeholder="Enter clinical notes..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="min-h-[300px]"
                    />
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            {/* Action Buttons */}
            <div className="mt-6 flex justify-end space-x-3">
              <Button variant="outline" onClick={handleBack}>
                Cancel
              </Button>
              <Button className="bg-green-600 hover:bg-green-700" onClick={handleCompleteAppointment}>
                <CheckCircle className="h-4 w-4 mr-2" />
                Complete Appointment
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
