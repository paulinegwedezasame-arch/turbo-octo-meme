"use client"
import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Sidebar } from "@/components/layout/sidebar"
import {
  ArrowLeft,
  User,
  Settings,
  Save,
  AlertCircle,
  Upload,
  CheckCircle,
  Camera,
  Stethoscope,
  GraduationCap,
  Building2,
  Clock,
  Calendar,
  Video,
  MessageSquare,
  Bell,
  Shield,
  CreditCard,
  DollarSign,
  Eye,
  EyeOff,
  Key,
  Monitor,
  Smartphone,
  X,
} from "lucide-react"

export default function DoctorSettingsPage() {
  const [profileData, setProfileData] = useState({
    firstName: "Dr. Elizabeth",
    lastName: "White",
    email: "dr.white@medicare.com",
    phone: "+1 (555) 123-4567",
    specialization: "General Practitioner",
    qualifications: "MD, MBBS",
    licenseNumber: "MD123456",
    yearsOfExperience: "10",
    bio: "Experienced general practitioner with a focus on preventive care and patient education.",
    practiceInfo: {
      hospitalName: "City General Hospital",
      location: "123 Medical Center Dr, New York, NY 10001",
      consultationHours: {
        monday: { start: "09:00", end: "17:00", available: true },
        tuesday: { start: "09:00", end: "17:00", available: true },
        wednesday: { start: "09:00", end: "17:00", available: true },
        thursday: { start: "09:00", end: "17:00", available: true },
        friday: { start: "09:00", end: "17:00", available: true },
        saturday: { start: "09:00", end: "13:00", available: false },
        sunday: { start: "00:00", end: "00:00", available: false },
      },
      telemedicineEnabled: true,
    },
  })

  const [communicationPrefs, setCommunicationPrefs] = useState({
    appointmentNotifications: true,
    chatAvailability: true,
    chatHours: {
      start: "09:00",
      end: "18:00",
    },
    automatedFollowups: true,
    allowPatientMessages: true,
  })

  const [billingSettings, setBillingSettings] = useState({
    consultationFee: "150",
    followupFee: "100",
    currency: "USD",
    paymentMethods: {
      card: true,
      insurance: true,
      cash: false,
    },
    bankDetails: {
      accountHolder: "Dr. Elizabeth White",
      accountNumber: "****1234",
      routingNumber: "****5678",
      bankName: "First National Bank",
    },
  })

  const [security, setSecurity] = useState({
    twoFactorAuth: true,
    sessionTimeout: "60",
    loginDevices: [
      {
        id: 1,
        device: "MacBook Pro",
        browser: "Chrome",
        location: "New York, NY",
        lastActive: "Active now",
        current: true,
      },
      {
        id: 2,
        device: "iPhone 15 Pro",
        browser: "Safari",
        location: "New York, NY",
        lastActive: "2 hours ago",
        current: false,
      },
    ],
  })

  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const handleInputChange = (section: string, field: string, value: string | boolean) => {
    if (section === "profile") {
      setProfileData((prev) => ({ ...prev, [field]: value }))
    } else if (section === "practiceInfo") {
      setProfileData((prev) => ({
        ...prev,
        practiceInfo: { ...prev.practiceInfo, [field]: value },
      }))
    } else if (section === "communication") {
      setCommunicationPrefs((prev) => ({ ...prev, [field]: value }))
    } else if (section === "billing") {
      setBillingSettings((prev) => ({ ...prev, [field]: value }))
    }
  }

  const handleScheduleChange = (day: string, field: string, value: string | boolean) => {
    setProfileData((prev) => ({
      ...prev,
      practiceInfo: {
        ...prev.practiceInfo,
        consultationHours: {
          ...prev.practiceInfo.consultationHours,
          [day]: {
            ...prev.practiceInfo.consultationHours[day],
            [field]: value,
          },
        },
      },
    }))
  }

  const handleSave = async () => {
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      alert("Settings saved successfully!")
    }, 1000)
  }

  const days = [
    { key: "monday", label: "Monday" },
    { key: "tuesday", label: "Tuesday" },
    { key: "wednesday", label: "Wednesday" },
    { key: "thursday", label: "Thursday" },
    { key: "friday", label: "Friday" },
    { key: "saturday", label: "Saturday" },
    { key: "sunday", label: "Sunday" },
  ]

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar userRole="practitioner" />
      <div className="flex-1 p-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-6">
            <Link href="/doctor/dashboard" className="flex items-center text-green-600 hover:text-green-700 mb-4">
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Dashboard
            </Link>
            <h1 className="text-2xl font-bold text-gray-900">Doctor Settings</h1>
            <p className="text-gray-600">Manage your professional profile, practice information, and preferences</p>
          </div>

          <div className="space-y-8">
            {/* Profile & Credentials */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-gray-900">
                  <User className="h-5 w-5 mr-2" />
                  Profile & Credentials
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Profile Photo */}
                <div className="flex items-center space-x-6">
                  <div className="relative">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                      <User className="h-8 w-8 text-green-600" />
                    </div>
                    <button className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-600 rounded-full flex items-center justify-center hover:bg-green-700">
                      <Camera className="h-3 w-3 text-white" />
                    </button>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">Profile Photo</h3>
                    <p className="text-sm text-gray-600">Upload a professional photo</p>
                    <Button variant="outline" size="sm" className="mt-2">
                      <Upload className="h-4 w-4 mr-2" />
                      Upload Photo
                    </Button>
                  </div>
                </div>

                <Separator />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input
                      id="firstName"
                      value={profileData.firstName}
                      onChange={(e) => handleInputChange("profile", "firstName", e.target.value)}
                      className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input
                      id="lastName"
                      value={profileData.lastName}
                      onChange={(e) => handleInputChange("profile", "lastName", e.target.value)}
                      className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="specialization">Specialization *</Label>
                    <Select
                      value={profileData.specialization}
                      onValueChange={(value) => handleInputChange("profile", "specialization", value)}
                    >
                      <SelectTrigger className="border-gray-300 focus:border-green-500 focus:ring-green-500">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="General Practitioner">General Practitioner</SelectItem>
                        <SelectItem value="Cardiologist">Cardiologist</SelectItem>
                        <SelectItem value="Dermatologist">Dermatologist</SelectItem>
                        <SelectItem value="Pediatrician">Pediatrician</SelectItem>
                        <SelectItem value="Orthopedist">Orthopedist</SelectItem>
                        <SelectItem value="Neurologist">Neurologist</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="qualifications">Qualifications *</Label>
                    <Input
                      id="qualifications"
                      value={profileData.qualifications}
                      onChange={(e) => handleInputChange("profile", "qualifications", e.target.value)}
                      className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                      placeholder="e.g., MD, MBBS, MS"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="licenseNumber">Medical License Number *</Label>
                    <Input
                      id="licenseNumber"
                      value={profileData.licenseNumber}
                      onChange={(e) => handleInputChange("profile", "licenseNumber", e.target.value)}
                      className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="experience">Years of Experience</Label>
                    <Input
                      id="experience"
                      type="number"
                      value={profileData.yearsOfExperience}
                      onChange={(e) => handleInputChange("profile", "yearsOfExperience", e.target.value)}
                      className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bio">Professional Bio</Label>
                  <Textarea
                    id="bio"
                    value={profileData.bio}
                    onChange={(e) => handleInputChange("profile", "bio", e.target.value)}
                    className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                    placeholder="Brief description of your expertise and approach..."
                    rows={4}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Practice Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-gray-900">
                  <Building2 className="h-5 w-5 mr-2" />
                  Practice Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="hospitalName">Hospital/Clinic Name *</Label>
                    <Input
                      id="hospitalName"
                      value={profileData.practiceInfo.hospitalName}
                      onChange={(e) => handleInputChange("practiceInfo", "hospitalName", e.target.value)}
                      className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location">Practice Location *</Label>
                    <Textarea
                      id="location"
                      value={profileData.practiceInfo.location}
                      onChange={(e) => handleInputChange("practiceInfo", "location", e.target.value)}
                      className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                      placeholder="Complete address with city, state, and postal code"
                      rows={3}
                    />
                  </div>

                  <div className="space-y-4">
                    <Label className="text-base font-medium">Consultation Hours & Availability</Label>
                    <div className="space-y-3">
                      {days.map((day) => (
                        <div key={day.key} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center space-x-4">
                            <div className="w-20">
                              <Label className="font-medium">{day.label}</Label>
                            </div>
                            <Switch
                              checked={profileData.practiceInfo.consultationHours[day.key].available}
                              onCheckedChange={(checked) => handleScheduleChange(day.key, "available", checked)}
                            />
                          </div>
                          {profileData.practiceInfo.consultationHours[day.key].available && (
                            <div className="flex items-center space-x-2">
                              <Input
                                type="time"
                                value={profileData.practiceInfo.consultationHours[day.key].start}
                                onChange={(e) => handleScheduleChange(day.key, "start", e.target.value)}
                                className="w-32 border-gray-300"
                              />
                              <span className="text-gray-500">to</span>
                              <Input
                                type="time"
                                value={profileData.practiceInfo.consultationHours[day.key].end}
                                onChange={(e) => handleScheduleChange(day.key, "end", e.target.value)}
                                className="w-32 border-gray-300"
                              />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <Label htmlFor="telemedicine">Telemedicine Video Call Settings</Label>
                      <p className="text-sm text-gray-600">Enable video consultations for patients</p>
                    </div>
                    <Switch
                      id="telemedicine"
                      checked={profileData.practiceInfo.telemedicineEnabled}
                      onCheckedChange={(checked) => handleInputChange("practiceInfo", "telemedicineEnabled", checked)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Patient Communication Preferences */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-gray-900">
                  <MessageSquare className="h-5 w-5 mr-2" />
                  Patient Communication Preferences
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <Label htmlFor="appointmentNotifications">Appointment Notification Preferences</Label>
                      <p className="text-sm text-gray-600">Receive notifications for new appointment requests</p>
                    </div>
                    <Switch
                      id="appointmentNotifications"
                      checked={communicationPrefs.appointmentNotifications}
                      onCheckedChange={(checked) => setCommunicationPrefs(prev => ({...prev, appointmentNotifications: checked}))}
                    />
                  </div>

                  <div className="space-y-4 p-4 border rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="chatAvailability">Chat Availability Schedule</Label>
                        <p className="text-sm text-gray-600">Set your availability for patient messages</p>
                      </div>
                      <Switch
                        id="chatAvailability"
                        checked={communicationPrefs.chatAvailability}
                        onCheckedChange={(checked) => setCommunicationPrefs(prev => ({...prev, chatAvailability: checked}))}
                      />
                    </div>
                    
                    {communicationPrefs.chatAvailability && (
                      <div className="flex items-center space-x-4 mt-4">
                        <Label className="text-sm">Available from:</Label>
                        <Input
                          type="time"
                          value={communicationPrefs.chatHours.start}
                          onChange={(e) => setCommunicationPrefs(prev => ({
                            ...prev,
                            chatHours: { ...prev.chatHours, start: e.target.value }
                          }))}
                          className="w-32 border-gray-300"
                        />
                        <span className="text-gray-500">to</span>
                        <Input
                          type="time"
                          value={communicationPrefs.chatHours.end}
                          onChange={(e) => setCommunicationPrefs(prev => ({
                            ...prev,
                            chatHours: { ...prev.chatHours, end: e.target.value }
                          }))}
                          className="w-32 border-gray-300"
                        />
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <Label htmlFor="automatedFollowups">Automated Follow-up Messages</Label>
                      <p className="text-sm text-gray-600">Send automated follow-up messages to patients after consultations</p>
                    </div>
                    <Switch
                      id="automatedFollowups"
                      checked={communicationPrefs.automatedFollowups}
                      onCheckedChange={(checked) => setCommunicationPrefs(prev => ({...prev, automatedFollowups: checked}))}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Account & Security */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-gray-900">
                  <Shield className="h-5 w-5 mr-2" />
                  Account & Security
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <Label htmlFor="twoFactorAuth">Two-Factor Authentication</Label>
                      <p className="text-sm text-gray-600">Add an extra layer of security to your account</p>
                    </div>
                    <Switch
                      id="twoFactorAuth"
                      checked={security.twoFactorAuth}
                      onCheckedChange={(checked) => setSecurity(prev => ({...prev, twoFactorAuth: checked}))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="sessionTimeout">Session Timeout</Label>
                    <Select
                      value={security.sessionTimeout}
                      onValueChange={(value) => setSecurity(prev => ({...prev, sessionTimeout: value}))}
                    >
                      <SelectTrigger className="border-gray-300 focus:border-green-500 focus:ring-green-500">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="30">30 minutes</SelectItem>
                        <SelectItem value="60">1 hour</SelectItem>
                        <SelectItem value="120">2 hours</SelectItem>
                        <SelectItem value="240">4 hours</SelectItem>
                        <SelectItem value="never">Never</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <h3 className="font-medium text-gray-900 flex items-center">
                      <Monitor className="h-4 w-4 mr-2" />
                      Login Activity & Session History
                    </h3>
                    <div className="space-y-3">
                      {security.loginDevices.map((device) => (
                        <div key={device.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                              <Smartphone className="h-4 w-4 text-gray-600" />
                            </div>
                            <div>
                              <p className="font-medium text-sm">{device.device}</p>
                              <p className="text-xs text-gray-600">{device.browser} • {device.location}</p>
                              <p className="text-xs text-gray-500">{device.lastActive}</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            {device.current && (
                              <Badge className="bg-green-100 text-green-800 text-xs">Current</Badge>
                            )}
                            {!device.current && (
                              <Button variant="outline" size="sm" className="text-red-600 hover:bg-red-50">
                                <X className="h-3 w-3 mr-1" />
                                Remove
                              </Button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <h3 className="font-medium text-gray-900 flex items-center">
                      <Key className="h-4 w-4 mr-2" />
                      Change Password
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="currentPassword">Current Password</Label>
                        <div className="relative">
                          <Input
                            id="currentPassword"
                            type={showPassword ? "text" : "password"}
                            className="pr-10 border-gray-300 focus:border-green-500 focus:ring-green-500"
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                            onClick={() => setShowPassword(!showPassword)}
                          >
                            {showPassword ? (
                              <EyeOff className="h-4 w-4 text-gray-400" />
                            ) : (
                              <Eye className="h-4 w-4 text-gray-400" />
                            )}
                          </Button>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="newPassword">New Password</Label>
                        <Input
                          id="newPassword"
                          type="password"
                          className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Billing & Payment Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-gray-900">
                  <CreditCard className="h-5 w-5 mr-2" />
                  Billing & Payment Settings
                </CardTitle>
                <CardDescription>Manage consultation fees and payment methods</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="consultationFee">Consultation Fee ({billingSettings.currency})</Label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="consultationFee"
                        type="number"
                        value={billingSettings.consultationFee}
                        onChange={(e) => setBillingSettings(prev => ({...prev, consultationFee: e.target.value}))}
                        className="pl-10 border-gray-300 focus:border-green-500 focus:ring-green-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="followupFee">Follow-up Fee ({billingSettings.currency})</Label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="followupFee"
                        type="number"
                        value={billingSettings.followupFee}
                        onChange={(e) => setBillingSettings(prev => ({...prev, followupFee: e.target.value}))}
                        className="pl-10 border-gray-300 focus:border-green-500 focus:ring-green-500"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <Label className="text-base font-medium">Accepted Payment Methods</Label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <Label htmlFor="cardPayments">Credit/Debit Cards</Label>
                      <Switch
                        id="cardPayments"
                        checked={billingSettings.paymentMethods.card}
                        onCheckedChange={(checked) => setBillingSettings(prev => ({
                          ...prev,
                          paymentMethods: { ...prev.paymentMethods, card: checked }
                        }))}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <Label htmlFor="insurancePayments">Insurance</Label>
                      <Switch
                        id="insurancePayments"
                        checked={billingSettings.paymentMethods.insurance}
                        onCheckedChange={(checked) => setBillingSettings(prev => ({
                          ...prev,
                          paymentMethods: { ...prev.paymentMethods, insurance: checked }
                        }))}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <Label htmlFor="cashPayments">Cash</Label>
                      <Switch
                        id="cashPayments"
                        checked={billingSettings.paymentMethods.cash}
                        onCheckedChange={(checked) => setBillingSettings(prev => ({
                          ...prev,
                          paymentMethods: { ...prev.paymentMethods, cash: checked }
                        }))}
                      />
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h3 className="font-medium text-gray-900">Bank Account Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="accountHolder">Account Holder Name</Label>
                      <Input
                        id="accountHolder"
                        value={billingSettings.bankDetails.accountHolder}
                        onChange={(e) => setBillingSettings(prev => ({
                          ...prev,
                          bankDetails: { ...prev.bankDetails, accountHolder: e.target.value }
                        }))}
                        className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="bankName">Bank Name</Label>
                      <Input
                        id="bankName"
                        value={billingSettings.bankDetails.bankName}
                        onChange={(e) => setBillingSettings(prev => ({
                          ...prev,
                          bankDetails: { ...prev.bankDetails, bankName: e.target.value }
                        }))}
                        className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="accountNumber">Account Number</Label>
                      <Input
                        id="accountNumber"
                        value={billingSettings.bankDetails.accountNumber}
                        onChange={(e) => setBillingSettings(prev => ({
                          ...prev,
                          bankDetails: { ...prev.bankDetails, accountNumber: e.target.value }
                        }))}
                        className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="routingNumber">Routing Number</Label>
                      <Input
                        id="routingNumber"
                        value={billingSettings.bankDetails.routingNumber}
                        onChange={(e) => setBillingSettings(prev => ({
                          ...prev,
                          bankDetails: { ...prev.bankDetails, routingNumber: e.target.value }
                        }))}
                        className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Save Button */}
            <div className="flex justify-end">
              <Button
                onClick={handleSave}
                disabled={isLoading}
                className="bg-green-600 hover:bg-green-700 text-white px-8"
              >
                {isLoading ? (
                  <>
                    <Save className="h-4 w-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4 mr-2" />
                    Save Changes
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
