"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Heart, ArrowLeft, Upload, FileText, User, GraduationCap, CheckCircle, AlertCircle } from "lucide-react"

export default function DoctorRegistrationPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    // Personal Information
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    gender: "",
    nationality: "",

    // Address Information
    address: "",
    city: "",
    state: "",
    zipCode: "",
    country: "",

    // Professional Information
    specialty: "",
    subSpecialty: "",
    yearsOfExperience: "",
    medicalLicenseNumber: "",
    licenseIssuingState: "",
    licenseExpiryDate: "",

    // Education
    medicalSchool: "",
    graduationYear: "",
    residencyProgram: "",
    residencyCompletionYear: "",
    boardCertifications: "",

    // Practice Information
    currentHospital: "",
    practiceType: "",
    languagesSpoken: "",
    consultationFee: "",

    // Documents
    profilePhoto: null,
    medicalLicense: null,
    medicalDegree: null,
    nationalId: null,
    cv: null,

    // Additional Information
    bio: "",
    specialInterests: "",

    // Agreements
    termsAccepted: false,
    privacyAccepted: false,
    codeOfConductAccepted: false,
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

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleFileUpload = (field: string, file: File | null) => {
    setFormData((prev) => ({ ...prev, [field]: file }))
  }

  const handleNextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = () => {
    console.log("Form submitted:", formData)
    alert("Registration submitted successfully! You will receive a confirmation email shortly.")
  }

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center mb-8">
      {[1, 2, 3, 4].map((step) => (
        <div key={step} className="flex items-center">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              step <= currentStep ? "bg-green-600 text-white" : "bg-gray-200 text-gray-600"
            }`}
          >
            {step < currentStep ? <CheckCircle className="h-4 w-4" /> : step}
          </div>
          {step < 4 && <div className={`w-16 h-1 mx-2 ${step < currentStep ? "bg-green-600" : "bg-gray-200"}`} />}
        </div>
      ))}
    </div>
  )

  const renderStep1 = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="firstName">First Name *</Label>
            <Input
              id="firstName"
              value={formData.firstName}
              onChange={(e) => handleInputChange("firstName", e.target.value)}
              required
            />
          </div>
          <div>
            <Label htmlFor="lastName">Last Name *</Label>
            <Input
              id="lastName"
              value={formData.lastName}
              onChange={(e) => handleInputChange("lastName", e.target.value)}
              required
            />
          </div>
          <div>
            <Label htmlFor="email">Email Address *</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              required
            />
          </div>
          <div>
            <Label htmlFor="phone">Phone Number *</Label>
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => handleInputChange("phone", e.target.value)}
              required
            />
          </div>
          <div>
            <Label htmlFor="dateOfBirth">Date of Birth *</Label>
            <Input
              id="dateOfBirth"
              type="date"
              value={formData.dateOfBirth}
              onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
              required
            />
          </div>
          <div>
            <Label htmlFor="gender">Gender *</Label>
            <Select value={formData.gender} onValueChange={(value) => handleInputChange("gender", value)}>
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
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Address Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <Label htmlFor="address">Street Address *</Label>
            <Input
              id="address"
              value={formData.address}
              onChange={(e) => handleInputChange("address", e.target.value)}
              required
            />
          </div>
          <div>
            <Label htmlFor="city">City *</Label>
            <Input
              id="city"
              value={formData.city}
              onChange={(e) => handleInputChange("city", e.target.value)}
              required
            />
          </div>
          <div>
            <Label htmlFor="state">State/Province *</Label>
            <Input
              id="state"
              value={formData.state}
              onChange={(e) => handleInputChange("state", e.target.value)}
              required
            />
          </div>
          <div>
            <Label htmlFor="zipCode">ZIP/Postal Code *</Label>
            <Input
              id="zipCode"
              value={formData.zipCode}
              onChange={(e) => handleInputChange("zipCode", e.target.value)}
              required
            />
          </div>
          <div>
            <Label htmlFor="country">Country *</Label>
            <Input
              id="country"
              value={formData.country}
              onChange={(e) => handleInputChange("country", e.target.value)}
              required
            />
          </div>
        </div>
      </div>
    </div>
  )

  const renderStep2 = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Professional Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="specialty">Medical Specialty *</Label>
            <Select value={formData.specialty} onValueChange={(value) => handleInputChange("specialty", value)}>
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
          <div>
            <Label htmlFor="subSpecialty">Sub-specialty</Label>
            <Input
              id="subSpecialty"
              value={formData.subSpecialty}
              onChange={(e) => handleInputChange("subSpecialty", e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="yearsOfExperience">Years of Experience *</Label>
            <Input
              id="yearsOfExperience"
              type="number"
              value={formData.yearsOfExperience}
              onChange={(e) => handleInputChange("yearsOfExperience", e.target.value)}
              required
            />
          </div>
          <div>
            <Label htmlFor="medicalLicenseNumber">Medical License Number *</Label>
            <Input
              id="medicalLicenseNumber"
              value={formData.medicalLicenseNumber}
              onChange={(e) => handleInputChange("medicalLicenseNumber", e.target.value)}
              required
            />
          </div>
          <div>
            <Label htmlFor="licenseIssuingState">License Issuing State *</Label>
            <Input
              id="licenseIssuingState"
              value={formData.licenseIssuingState}
              onChange={(e) => handleInputChange("licenseIssuingState", e.target.value)}
              required
            />
          </div>
          <div>
            <Label htmlFor="licenseExpiryDate">License Expiry Date *</Label>
            <Input
              id="licenseExpiryDate"
              type="date"
              value={formData.licenseExpiryDate}
              onChange={(e) => handleInputChange("licenseExpiryDate", e.target.value)}
              required
            />
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Education & Training</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="medicalSchool">Medical School *</Label>
            <Input
              id="medicalSchool"
              value={formData.medicalSchool}
              onChange={(e) => handleInputChange("medicalSchool", e.target.value)}
              required
            />
          </div>
          <div>
            <Label htmlFor="graduationYear">Graduation Year *</Label>
            <Input
              id="graduationYear"
              type="number"
              value={formData.graduationYear}
              onChange={(e) => handleInputChange("graduationYear", e.target.value)}
              required
            />
          </div>
          <div>
            <Label htmlFor="residencyProgram">Residency Program *</Label>
            <Input
              id="residencyProgram"
              value={formData.residencyProgram}
              onChange={(e) => handleInputChange("residencyProgram", e.target.value)}
              required
            />
          </div>
          <div>
            <Label htmlFor="residencyCompletionYear">Residency Completion Year *</Label>
            <Input
              id="residencyCompletionYear"
              type="number"
              value={formData.residencyCompletionYear}
              onChange={(e) => handleInputChange("residencyCompletionYear", e.target.value)}
              required
            />
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="boardCertifications">Board Certifications</Label>
            <Textarea
              id="boardCertifications"
              value={formData.boardCertifications}
              onChange={(e) => handleInputChange("boardCertifications", e.target.value)}
              placeholder="List your board certifications..."
            />
          </div>
        </div>
      </div>
    </div>
  )

  const renderStep3 = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Practice Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="currentHospital">Current Hospital/Clinic</Label>
            <Input
              id="currentHospital"
              value={formData.currentHospital}
              onChange={(e) => handleInputChange("currentHospital", e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="practiceType">Practice Type</Label>
            <Select value={formData.practiceType} onValueChange={(value) => handleInputChange("practiceType", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select practice type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="private">Private Practice</SelectItem>
                <SelectItem value="hospital">Hospital</SelectItem>
                <SelectItem value="clinic">Clinic</SelectItem>
                <SelectItem value="academic">Academic Medical Center</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="languagesSpoken">Languages Spoken</Label>
            <Input
              id="languagesSpoken"
              value={formData.languagesSpoken}
              onChange={(e) => handleInputChange("languagesSpoken", e.target.value)}
              placeholder="e.g., English, Spanish, French"
            />
          </div>
          <div>
            <Label htmlFor="consultationFee">Consultation Fee (USD)</Label>
            <Input
              id="consultationFee"
              type="number"
              value={formData.consultationFee}
              onChange={(e) => handleInputChange("consultationFee", e.target.value)}
              placeholder="e.g., 150"
            />
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Professional Profile</h3>
        <div className="space-y-4">
          <div>
            <Label htmlFor="bio">Professional Bio</Label>
            <Textarea
              id="bio"
              value={formData.bio}
              onChange={(e) => handleInputChange("bio", e.target.value)}
              placeholder="Write a brief professional biography..."
              rows={4}
            />
          </div>
          <div>
            <Label htmlFor="specialInterests">Special Interests</Label>
            <Textarea
              id="specialInterests"
              value={formData.specialInterests}
              onChange={(e) => handleInputChange("specialInterests", e.target.value)}
              placeholder="Describe your special interests and areas of expertise..."
              rows={3}
            />
          </div>
        </div>
      </div>
    </div>
  )

  const renderStep4 = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Document Upload</h3>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-900">Profile Photo *</p>
              <p className="text-xs text-gray-500">Upload a professional headshot</p>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleFileUpload("profilePhoto", e.target.files?.[0] || null)}
                className="mt-2 text-sm"
              />
            </div>

            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <FileText className="h-8 w-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-900">Medical License *</p>
              <p className="text-xs text-gray-500">Upload your medical license</p>
              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) => handleFileUpload("medicalLicense", e.target.files?.[0] || null)}
                className="mt-2 text-sm"
              />
            </div>

            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <GraduationCap className="h-8 w-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-900">Medical Degree *</p>
              <p className="text-xs text-gray-500">Upload your medical degree certificate</p>
              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) => handleFileUpload("medicalDegree", e.target.files?.[0] || null)}
                className="mt-2 text-sm"
              />
            </div>

            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <User className="h-8 w-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-900">National ID/Passport *</p>
              <p className="text-xs text-gray-500">Upload government-issued ID</p>
              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) => handleFileUpload("nationalId", e.target.files?.[0] || null)}
                className="mt-2 text-sm"
              />
            </div>
          </div>

          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
            <FileText className="h-8 w-8 text-gray-400 mx-auto mb-2" />
            <p className="text-sm font-medium text-gray-900">Curriculum Vitae (Optional)</p>
            <p className="text-xs text-gray-500">Upload your detailed CV</p>
            <input
              type="file"
              accept=".pdf"
              onChange={(e) => handleFileUpload("cv", e.target.files?.[0] || null)}
              className="mt-2 text-sm"
            />
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Terms and Agreements</h3>
        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <Checkbox
              id="terms"
              checked={formData.termsAccepted}
              onCheckedChange={(checked) => handleInputChange("termsAccepted", checked)}
            />
            <div className="text-sm">
              <Label htmlFor="terms" className="font-medium">
                I agree to the Terms of Service *
              </Label>
              <p className="text-gray-600">
                By checking this box, you agree to our{" "}
                <Link href="/terms" className="text-green-600 hover:underline">
                  Terms of Service
                </Link>
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <Checkbox
              id="privacy"
              checked={formData.privacyAccepted}
              onCheckedChange={(checked) => handleInputChange("privacyAccepted", checked)}
            />
            <div className="text-sm">
              <Label htmlFor="privacy" className="font-medium">
                I agree to the Privacy Policy *
              </Label>
              <p className="text-gray-600">
                By checking this box, you agree to our{" "}
                <Link href="/privacy" className="text-green-600 hover:underline">
                  Privacy Policy
                </Link>
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <Checkbox
              id="conduct"
              checked={formData.codeOfConductAccepted}
              onCheckedChange={(checked) => handleInputChange("codeOfConductAccepted", checked)}
            />
            <div className="text-sm">
              <Label htmlFor="conduct" className="font-medium">
                I agree to the Medical Code of Conduct *
              </Label>
              <p className="text-gray-600">
                By checking this box, you agree to follow our medical code of conduct and professional standards
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 p-4 rounded-lg">
        <div className="flex items-start space-x-3">
          <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
          <div className="text-sm text-blue-800">
            <p className="font-medium">Application Review Process</p>
            <p>
              Your application will be reviewed by our medical team within 24-48 hours. You will receive an email
              notification once the review is complete.
            </p>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center text-gray-600 hover:text-gray-900">
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Home
            </Link>
            <Link href="/" className="flex items-center">
              <Heart className="h-8 w-8 text-green-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">Medicare</span>
            </Link>
            <div className="w-20" /> {/* Spacer for centering */}
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Doctor Registration</h1>
          <p className="text-lg text-gray-600">Join our network of healthcare professionals</p>
        </div>

        {/* Step Indicator */}
        {renderStepIndicator()}

        {/* Form Card */}
        <Card className="border border-gray-200 shadow-lg">
          <CardHeader>
            <CardTitle>
              Step {currentStep} of 4: {currentStep === 1 && "Personal Information"}
              {currentStep === 2 && "Professional Details"}
              {currentStep === 3 && "Practice Information"}
              {currentStep === 4 && "Documents & Agreements"}
            </CardTitle>
            <CardDescription>
              {currentStep === 1 && "Please provide your personal and contact information"}
              {currentStep === 2 && "Tell us about your medical background and qualifications"}
              {currentStep === 3 && "Share details about your practice and expertise"}
              {currentStep === 4 && "Upload required documents and accept our terms"}
            </CardDescription>
          </CardHeader>

          <CardContent>
            {currentStep === 1 && renderStep1()}
            {currentStep === 2 && renderStep2()}
            {currentStep === 3 && renderStep3()}
            {currentStep === 4 && renderStep4()}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
              <Button
                variant="outline"
                onClick={handlePrevStep}
                disabled={currentStep === 1}
                className="bg-transparent"
              >
                Previous
              </Button>

              {currentStep < 4 ? (
                <Button onClick={handleNextStep} className="bg-green-600 hover:bg-green-700 text-white">
                  Next Step
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  disabled={!formData.termsAccepted || !formData.privacyAccepted || !formData.codeOfConductAccepted}
                  className="bg-green-600 hover:bg-green-700 text-white"
                >
                  Submit Application
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Help Section */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-600">
            Need help with your application?{" "}
            <Link href="/contact" className="text-green-600 hover:underline">
              Contact our support team
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
