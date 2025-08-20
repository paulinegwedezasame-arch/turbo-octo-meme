"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import {
  ArrowLeft,
  CalendarIcon,
  Clock,
  Star,
  CheckCircle,
  Heart,
  Stethoscope,
  Brain,
  Eye,
  ExternalLink,
} from "lucide-react"
import { format } from "date-fns"

// Sample doctors data
const doctors = [
  {
    id: "dr-sarah-wilson",
    name: "Dr. Sarah Wilson",
    specialty: "Cardiologist",
    rating: 4.9,
    reviews: 127,
    experience: "15 years",
    consultationFee: 150,
    avatar: "/placeholder.svg?height=60&width=60&text=SW",
    isVerified: true,
    nextAvailable: "Today 2:00 PM",
  },
  {
    id: "dr-michael-chen",
    name: "Dr. Michael Chen",
    specialty: "Dermatologist",
    rating: 4.8,
    reviews: 89,
    experience: "12 years",
    consultationFee: 120,
    avatar: "/placeholder.svg?height=60&width=60&text=MC",
    isVerified: true,
    nextAvailable: "Tomorrow 10:00 AM",
  },
  {
    id: "dr-jennifer-lee",
    name: "Dr. Jennifer Lee",
    specialty: "Pediatrician",
    rating: 4.7,
    reviews: 156,
    experience: "10 years",
    consultationFee: 100,
    avatar: "/placeholder.svg?height=60&width=60&text=JL",
    isVerified: true,
    nextAvailable: "Dec 20, 3:00 PM",
  },
]

export default function BookAppointmentPage() {
  const [selectedDoctor, setSelectedDoctor] = useState<string>("")
  const [appointmentType, setAppointmentType] = useState<string>("google-meet")
  const [selectedDate, setSelectedDate] = useState<Date>()
  const [selectedTime, setSelectedTime] = useState<string>("")
  const [symptoms, setSymptoms] = useState<string>("")
  const [reason, setReason] = useState<string>("")

  const availableTimes = [
    "9:00 AM",
    "9:30 AM",
    "10:00 AM",
    "10:30 AM",
    "11:00 AM",
    "11:30 AM",
    "2:00 PM",
    "2:30 PM",
    "3:00 PM",
    "3:30 PM",
    "4:00 PM",
    "4:30 PM",
  ]

  const getSpecialtyIcon = (specialty: string) => {
    switch (specialty.toLowerCase()) {
      case "cardiologist":
        return <Heart className="h-5 w-5 text-red-500" />
      case "dermatologist":
        return <Stethoscope className="h-5 w-5 text-blue-500" />
      case "pediatrician":
        return <Heart className="h-5 w-5 text-pink-500" />
      case "neurologist":
        return <Brain className="h-5 w-5 text-purple-500" />
      case "ophthalmologist":
        return <Eye className="h-5 w-5 text-green-500" />
      default:
        return <Stethoscope className="h-5 w-5 text-gray-500" />
    }
  }

  const generateGoogleMeetLink = () => {
    // Generate a random Google Meet link (in production, this would be done server-side)
    const meetId = Math.random().toString(36).substring(2, 15)
    return `https://meet.google.com/${meetId}`
  }

  const handleBookAppointment = () => {
    if (!selectedDoctor || !appointmentType || !selectedDate || !selectedTime || !symptoms || !reason) {
      alert("Please fill in all required fields")
      return
    }

    const doctor = doctors.find((d) => d.id === selectedDoctor)
    if (!doctor) return

    // Redirect to payment page with appointment details
    const appointmentData = {
      doctorId: selectedDoctor,
      doctorName: doctor.name,
      specialty: doctor.specialty,
      date: format(selectedDate, "PPP"),
      time: selectedTime,
      type: appointmentType,
      reason,
      symptoms,
      fee: doctor.consultationFee,
    }

    // Store appointment data temporarily for payment flow
    sessionStorage.setItem("pendingAppointment", JSON.stringify(appointmentData))
    
    // Navigate to payment page
    window.location.href = `/patient/appointments/payment?amount=${doctor.consultationFee}&type=consultation&doctor=${encodeURIComponent(doctor.name)}`
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link href="/patient/dashboard" className="mr-4">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="h-5 w-5" />
                </Button>
              </Link>
              <h1 className="text-2xl font-bold text-gray-900">Book Appointment</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Doctor Selection */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Select Doctor</CardTitle>
                <CardDescription>Choose from our available specialists</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {doctors.map((doctor) => (
                    <div
                      key={doctor.id}
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        selectedDoctor === doctor.id
                          ? "border-green-500 bg-green-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      onClick={() => setSelectedDoctor(doctor.id)}
                    >
                      <div className="flex items-center space-x-4">
                        <Avatar className="w-16 h-16">
                          <AvatarImage src={doctor.avatar || "/placeholder.svg"} alt={doctor.name} />
                          <AvatarFallback>
                            {doctor.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <h3 className="font-semibold text-gray-900">{doctor.name}</h3>
                            {getSpecialtyIcon(doctor.specialty)}
                            {doctor.isVerified && (
                              <Badge className="bg-green-100 text-green-800 border-green-200">
                                <CheckCircle className="h-3 w-3 mr-1" />
                                Verified
                              </Badge>
                            )}
                          </div>
                          <p className="text-green-600 font-medium">{doctor.specialty}</p>
                          <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                            <div className="flex items-center">
                              <Star className="h-4 w-4 text-yellow-400 mr-1" />
                              <span>
                                {doctor.rating} ({doctor.reviews} reviews)
                              </span>
                            </div>
                            <span>{doctor.experience} experience</span>
                          </div>
                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center text-sm text-gray-500">
                              <Clock className="h-3 w-3 mr-1" />
                              <span>Next available: {doctor.nextAvailable}</span>
                            </div>
                            <p className="text-lg font-semibold text-gray-900">${doctor.consultationFee}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Appointment Details */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Appointment Details</CardTitle>
                <CardDescription>Fill in the essential information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Consultation Type */}
                <div className="space-y-2">
                  <Label>Consultation Type *</Label>
                  <Select value={appointmentType} onValueChange={setAppointmentType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select consultation type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="google-meet">
                        <div className="flex items-center">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Google Meet Consultation
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-gray-500">A Google Meet link will be generated for your appointment</p>
                </div>

                {/* Date Selection */}
                <div className="space-y-2">
                  <Label>Preferred Date *</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start text-left font-normal bg-transparent">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {selectedDate ? format(selectedDate, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar mode="single" selected={selectedDate} onSelect={setSelectedDate} initialFocus />
                    </PopoverContent>
                  </Popover>
                </div>

                {/* Time Selection */}
                <div className="space-y-2">
                  <Label>Preferred Time *</Label>
                  <Select value={selectedTime} onValueChange={setSelectedTime}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select time" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableTimes.map((time) => (
                        <SelectItem key={time} value={time}>
                          {time}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Reason for Visit */}
                <div className="space-y-2">
                  <Label>Reason for Visit *</Label>
                  <Select value={reason} onValueChange={setReason}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select reason" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="routine-checkup">Routine Checkup</SelectItem>
                      <SelectItem value="follow-up">Follow-up Visit</SelectItem>
                      <SelectItem value="new-symptoms">New Symptoms</SelectItem>
                      <SelectItem value="medication-review">Medication Review</SelectItem>
                      <SelectItem value="second-opinion">Second Opinion</SelectItem>
                      <SelectItem value="emergency">Emergency Consultation</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Symptoms Description */}
                <div className="space-y-2">
                  <Label>Describe Your Symptoms *</Label>
                  <Textarea
                    placeholder="Please describe your symptoms, concerns, or questions in detail..."
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                    rows={4}
                    className="resize-none"
                  />
                  <p className="text-xs text-gray-500">
                    Be as specific as possible to help the doctor prepare for your consultation
                  </p>
                </div>

                {/* Google Meet Info */}
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-start">
                    <ExternalLink className="h-5 w-5 text-blue-600 mt-0.5 mr-3" />
                    <div>
                      <h4 className="font-medium text-blue-900">Google Meet Integration</h4>
                      <p className="text-sm text-blue-700 mt-1">
                        A Google Meet link will be automatically generated and shared with both you and your doctor.
                        You&apos;ll receive the link via email and SMS before your appointment.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Book Appointment Button */}
                <Button
                  onClick={handleBookAppointment}
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-3"
                  disabled={
                    !selectedDoctor || !appointmentType || !selectedDate || !selectedTime || !symptoms || !reason
                  }
                >
                  Proceed to Payment - ${ (() => {
                    const doctor = doctors.find((d) => d.id === selectedDoctor)
                    return doctor ? doctor.consultationFee : 0
                  })()}
                </Button>

                {/* Selected Doctor Summary */}
                {selectedDoctor && (
                  <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Appointment Summary</h4>
                    {(() => {
                      const doctor = doctors.find((d) => d.id === selectedDoctor)
                      return doctor ? (
                        <div className="space-y-1 text-sm text-gray-600">
                          <p>
                            <strong>Doctor:</strong> {doctor.name}
                          </p>
                          <p>
                            <strong>Specialty:</strong> {doctor.specialty}
                          </p>
                          <p>
                            <strong>Type:</strong> Google Meet Consultation
                          </p>
                          <p>
                            <strong>Date:</strong> {selectedDate ? format(selectedDate, "PPP") : "Not selected"}
                          </p>
                          <p>
                            <strong>Time:</strong> {selectedTime || "Not selected"}
                          </p>
                          <p>
                            <strong>Reason:</strong> {reason || "Not selected"}
                          </p>
                          <p>
                            <strong>Fee:</strong> ${doctor.consultationFee}
                          </p>
                        </div>
                      ) : null
                    })()}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
