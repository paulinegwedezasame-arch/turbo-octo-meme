"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Heart, ArrowLeft, Save, UserPlus } from "lucide-react"

export default function CreateDoctorPage() {
  const [doctorData, setDoctorData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    specialty: "",
    licenseNumber: "",
    experience: "",
    consultationFee: "",
    tempPassword: "",
  })

  const specialties = [
    "Cardiology",
    "Dermatology",
    "Emergency Medicine",
    "Family Medicine",
    "Internal Medicine",
    "Neurology",
    "Obstetrics & Gynecology",
    "Oncology",
    "Orthopedics",
    "Pediatrics",
    "Psychiatry",
    "Radiology",
    "Surgery",
    "Urology",
  ]

  const handleInputChange = (field: string, value: string) => {
    setDoctorData((prev) => ({ ...prev, [field]: value }))
  }

  const generateTempPassword = () => {
    const password = Math.random().toString(36).slice(-8)
    setDoctorData((prev) => ({ ...prev, tempPassword: password }))
  }

  const handleCreateDoctor = () => {
    // Validate required fields
    const requiredFields = ["firstName", "lastName", "email", "specialty", "licenseNumber"]
    const missingFields = requiredFields.filter((field) => !doctorData[field])

    if (missingFields.length > 0) {
      alert(`Please fill in all required fields: ${missingFields.join(", ")}`)
      return
    }

    // Create doctor account
    console.log("Creating doctor account:", doctorData)

    // In production, this would make an API call
    alert(
      `Doctor account created successfully!\n\nCredentials:\nEmail: ${doctorData.email}\nTemporary Password: ${doctorData.tempPassword}\n\nCredentials have been sent to the doctor's email.`,
    )

    // Reset form
    setDoctorData({
      firstName: "",
      lastName: "",
      email: "",
      specialty: "",
      licenseNumber: "",
      experience: "",
      consultationFee: "",
      tempPassword: "",
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link href="/admin/dashboard" className="mr-4">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="h-5 w-5" />
                </Button>
              </Link>
              <div className="flex items-center">
                <Heart className="h-8 w-8 text-green-600 mr-2" />
                <h1 className="text-2xl font-bold text-gray-900">Create Doctor Account</h1>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <UserPlus className="h-5 w-5 mr-2" />
              New Doctor Account
            </CardTitle>
            <CardDescription>Create a new doctor account with admin-provided credentials</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Personal Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name *</Label>
                <Input
                  id="firstName"
                  value={doctorData.firstName}
                  onChange={(e) => handleInputChange("firstName", e.target.value)}
                  placeholder="Enter first name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name *</Label>
                <Input
                  id="lastName"
                  value={doctorData.lastName}
                  onChange={(e) => handleInputChange("lastName", e.target.value)}
                  placeholder="Enter last name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  value={doctorData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  placeholder="doctor@hospital.com"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="specialty">Medical Specialty *</Label>
                <Select value={doctorData.specialty} onValueChange={(value) => handleInputChange("specialty", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select specialty" />
                  </SelectTrigger>
                  <SelectContent>
                    {specialties.map((specialty) => (
                      <SelectItem key={specialty} value={specialty.toLowerCase()}>
                        {specialty}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="licenseNumber">Medical License Number *</Label>
                <Input
                  id="licenseNumber"
                  value={doctorData.licenseNumber}
                  onChange={(e) => handleInputChange("licenseNumber", e.target.value)}
                  placeholder="MD123456"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="experience">Years of Experience</Label>
                <Input
                  id="experience"
                  type="number"
                  value={doctorData.experience}
                  onChange={(e) => handleInputChange("experience", e.target.value)}
                  placeholder="10"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="consultationFee">Consultation Fee (USD)</Label>
                <Input
                  id="consultationFee"
                  type="number"
                  value={doctorData.consultationFee}
                  onChange={(e) => handleInputChange("consultationFee", e.target.value)}
                  placeholder="150"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="tempPassword">Temporary Password</Label>
                <div className="flex space-x-2">
                  <Input
                    id="tempPassword"
                    value={doctorData.tempPassword}
                    onChange={(e) => handleInputChange("tempPassword", e.target.value)}
                    placeholder="Auto-generated password"
                    readOnly
                  />
                  <Button type="button" variant="outline" onClick={generateTempPassword} className="bg-transparent">
                    Generate
                  </Button>
                </div>
                <p className="text-xs text-gray-500">A temporary password will be sent to the doctor&apos;s email</p>
              </div>
            </div>

            {/* Information Note */}
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-2">Account Creation Process</h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• The doctor will receive login credentials via email</li>
                <li>• They must complete their profile and upload verification documents</li>
                <li>• Account will be marked as &quot;pending verification&quot; until documents are approved</li>
                <li>• Doctor can start accepting appointments after verification is complete</li>
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end space-x-3">
              <Link href="/admin/dashboard">
                <Button variant="outline" className="bg-transparent">
                  Cancel
                </Button>
              </Link>
              <Button onClick={handleCreateDoctor} className="bg-green-600 hover:bg-green-700 text-white">
                <Save className="h-4 w-4 mr-2" />
                Create Doctor Account
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
