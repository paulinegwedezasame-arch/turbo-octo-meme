"use client"
import { useState } from "react"
import type React from "react"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Heart, ArrowLeft, Loader2, User, Mail, Phone, MapPin, FileText } from "lucide-react"

export default function QuickConsultationPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    cellNo: "",
    email: "",
    state: "",
    symptoms: "",
    agreeToTerms: false,
  })
  const [isLoading, setIsLoading] = useState(false)
  const [recaptchaVerified, setRecaptchaVerified] = useState(false)
  const router = useRouter()

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.agreeToTerms) {
      alert("Please accept the Terms and Conditions")
      return
    }

    if (!recaptchaVerified) {
      alert("Please complete the reCAPTCHA verification")
      return
    }

    setIsLoading(true)

    // Simulate form submission
    setTimeout(() => {
      setIsLoading(false)
      alert("Consultation request submitted successfully! A doctor will contact you shortly.")
      router.push("/")
    }, 2000)
  }

  const states = [
    "Alabama",
    "Alaska",
    "Arizona",
    "Arkansas",
    "California",
    "Colorado",
    "Connecticut",
    "Delaware",
    "Florida",
    "Georgia",
    "Hawaii",
    "Idaho",
    "Illinois",
    "Indiana",
    "Iowa",
    "Kansas",
    "Kentucky",
    "Louisiana",
    "Maine",
    "Maryland",
    "Massachusetts",
    "Michigan",
    "Minnesota",
    "Mississippi",
    "Missouri",
    "Montana",
    "Nebraska",
    "Nevada",
    "New Hampshire",
    "New Jersey",
    "New Mexico",
    "New York",
    "North Carolina",
    "North Dakota",
    "Ohio",
    "Oklahoma",
    "Oregon",
    "Pennsylvania",
    "Rhode Island",
    "South Carolina",
    "South Dakota",
    "Tennessee",
    "Texas",
    "Utah",
    "Vermont",
    "Virginia",
    "Washington",
    "West Virginia",
    "Wisconsin",
    "Wyoming",
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50 py-8">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back to home */}
        <Link href="/" className="inline-flex items-center text-green-600 hover:text-green-700 mb-8">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Medicare
        </Link>

        <Card className="border border-gray-200 shadow-lg">
          <CardHeader className="text-center pb-6">
            <div className="flex justify-center mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <Heart className="h-6 w-6 text-green-600" />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold text-gray-900">Quick Video Consultation</CardTitle>
            <CardDescription className="text-gray-600">
              Fill out the form below to connect with a doctor immediately
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="text-sm font-medium text-gray-700">
                    First Name *
                  </Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="firstName"
                      type="text"
                      placeholder="Enter your first name"
                      value={formData.firstName}
                      onChange={(e) => handleInputChange("firstName", e.target.value)}
                      className="pl-10 border-gray-300 focus:border-green-500 focus:ring-green-500"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="lastName" className="text-sm font-medium text-gray-700">
                    Last Name *
                  </Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="lastName"
                      type="text"
                      placeholder="Enter your last name"
                      value={formData.lastName}
                      onChange={(e) => handleInputChange("lastName", e.target.value)}
                      className="pl-10 border-gray-300 focus:border-green-500 focus:ring-green-500"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="cellNo" className="text-sm font-medium text-gray-700">
                    Cell No *
                  </Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="cellNo"
                      type="tel"
                      placeholder="+1 (555) 123-4567"
                      value={formData.cellNo}
                      onChange={(e) => handleInputChange("cellNo", e.target.value)}
                      className="pl-10 border-gray-300 focus:border-green-500 focus:ring-green-500"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                    Email Address *
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      className="pl-10 border-gray-300 focus:border-green-500 focus:ring-green-500"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* State */}
              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-700">State *</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 z-10" />
                  <Select value={formData.state} onValueChange={(value) => handleInputChange("state", value)}>
                    <SelectTrigger className="pl-10 border-gray-300 focus:border-green-500 focus:ring-green-500">
                      <SelectValue placeholder="Select your state" />
                    </SelectTrigger>
                    <SelectContent>
                      {states.map((state) => (
                        <SelectItem key={state} value={state}>
                          {state}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Symptoms */}
              <div className="space-y-2">
                <Label htmlFor="symptoms" className="text-sm font-medium text-gray-700">
                  Symptoms *
                </Label>
                <div className="relative">
                  <FileText className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Textarea
                    id="symptoms"
                    placeholder="Please describe your symptoms in detail..."
                    value={formData.symptoms}
                    onChange={(e) => handleInputChange("symptoms", e.target.value)}
                    className="pl-10 pt-3 min-h-[120px] border-gray-300 focus:border-green-500 focus:ring-green-500 resize-none"
                    required
                  />
                </div>
                <p className="text-xs text-gray-500">
                  Please provide as much detail as possible to help the doctor understand your condition
                </p>
              </div>

              {/* Terms and Conditions */}
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Checkbox
                    id="terms"
                    checked={formData.agreeToTerms}
                    onCheckedChange={(checked) => handleInputChange("agreeToTerms", checked as boolean)}
                    className="mt-1"
                  />
                  <Label htmlFor="terms" className="text-sm text-gray-600 leading-5">
                    Do you accept the Terms and Conditions of E-hospital Services?{" "}
                    <Link href="/terms" className="text-green-600 hover:text-green-700 underline">
                      (Please click here to see the Terms & Conditions)
                    </Link>
                    <br />
                    <span className="font-medium text-gray-700">I accept terms and conditions</span>
                  </Label>
                </div>
              </div>

              {/* reCAPTCHA Placeholder */}
              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-700">Security Verification</Label>
                <div className="border border-gray-300 rounded-lg p-4 bg-gray-50">
                  <div className="flex items-center space-x-3">
                    <Checkbox
                      id="recaptcha"
                      checked={recaptchaVerified}
                      onCheckedChange={(checked) => setRecaptchaVerified(checked as boolean)}
                    />
                    <Label htmlFor="recaptcha" className="text-sm text-gray-700">
                      I'm not a robot
                    </Label>
                    <div className="ml-auto">
                      <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center">
                        <span className="text-white text-xs font-bold">reCAPTCHA</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply.
                  </p>
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 text-lg"
                disabled={isLoading || !formData.agreeToTerms || !recaptchaVerified}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Submitting Request...
                  </>
                ) : (
                  "Start Video Consultation"
                )}
              </Button>

              <div className="text-center text-sm text-gray-500">
                <p>
                  By submitting this form, you agree to connect with a licensed medical professional.
                  <br />
                  Consultation fees may apply based on your selected doctor.
                </p>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Additional Information */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="border border-gray-200">
            <CardContent className="p-4 text-center">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Heart className="h-5 w-5 text-green-600" />
              </div>
              <h3 className="font-medium text-gray-900 mb-1">Quick Response</h3>
              <p className="text-sm text-gray-600">Connect with a doctor within 5 minutes</p>
            </CardContent>
          </Card>

          <Card className="border border-gray-200">
            <CardContent className="p-4 text-center">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <FileText className="h-5 w-5 text-green-600" />
              </div>
              <h3 className="font-medium text-gray-900 mb-1">Secure & Private</h3>
              <p className="text-sm text-gray-600">HIPAA compliant consultations</p>
            </CardContent>
          </Card>

          <Card className="border border-gray-200">
            <CardContent className="p-4 text-center">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Phone className="h-5 w-5 text-green-600" />
              </div>
              <h3 className="font-medium text-gray-900 mb-1">24/7 Available</h3>
              <p className="text-sm text-gray-600">Round-the-clock medical support</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
