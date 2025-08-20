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
import { Progress } from "@/components/ui/progress"
import {
  Heart,
  ArrowLeft,
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Shield,
  Bell,
  Eye,
  EyeOff,
  Save,
  Upload,
  CheckCircle,
  AlertCircle,
  Camera,
  MessageCircle,
  Video,
  Mic,
  FileText,
  Lock,
  Download,
  Database,
  Smartphone,
  Watch,
  Activity,
  Wifi,
  WifiOff,
  Settings,
  Stethoscope,
  Pill2,
  Users,
  Trash2,
  AlertTriangle,
  Key,
  Monitor,
  HeartHandshake,
  Building2,
  X,
} from "lucide-react"

export default function PatientSettingsPage() {
  const [profileData, setProfileData] = useState({
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567",
    dateOfBirth: "1990-01-15",
    gender: "male",
    avatar: "/placeholder.svg?height=80&width=80&text=JD",
    address: {
      street: "123 Main St",
      city: "New York",
      state: "NY",
      zipCode: "10001",
      country: "United States",
    },
    emergencyContact: {
      name: "Jane Doe",
      relationship: "Spouse",
      phone: "+1 (555) 987-6543",
      email: "jane.doe@example.com",
    },
    medicalInfo: {
      bloodType: "O+",
      allergies: "Penicillin, Shellfish",
      chronicConditions: "Hypertension",
      currentMedications: "Lisinopril 10mg daily",
      insuranceProvider: "Blue Cross Blue Shield",
      insuranceNumber: "BC123456789",
      organDonor: false,
    },
    healthPreferences: {
      preferredDoctor: "Dr. Sarah Wilson",
      preferredDepartment: "Cardiology",
      preferredPharmacy: "CVS Pharmacy - Main St",
    },
  })

  const [notifications, setNotifications] = useState({
    appointmentReminders: {
      sms: true,
      email: true,
      app: true,
    },
    medicationReminders: true,
    testResults: true,
    followupReminders: true,
    orderStatusUpdates: true,
    healthAlerts: true,
    emailNotifications: true,
    smsNotifications: true,
    pushNotifications: true,
    healthTips: false,
    marketingEmails: false,
  })

  const [consultationPreferences, setConsultationPreferences] = useState({
    preferredType: "video", // chat, video, voice
    fileSharingPermissions: true,
    allowRecording: true,
    autoTranscription: false,
  })

  const [privacySettings, setPrivacySettings] = useState({
    medicalHistoryVisibility: "doctors-only", // public, doctors-only, private
    allowDataDownload: true,
    shareDataForResearch: false,
    allowMarketing: false,
    consentForDataSharing: false,
    exportMedicalRecords: true,
    deleteAccountRequested: false,
  })

  const [smartDevices, setSmartDevices] = useState([
    {
      id: 1,
      name: "Apple Watch Series 9",
      type: "fitness-tracker",
      connected: true,
      lastSync: "2024-03-15T10:30:00Z",
      metrics: ["heart-rate", "steps", "sleep", "blood-oxygen"],
      autoSync: true,
    },
    {
      id: 2,
      name: "Omron Blood Pressure Monitor",
      type: "blood-pressure",
      connected: false,
      lastSync: null,
      metrics: ["systolic", "diastolic", "pulse"],
      autoSync: false,
    },
    {
      id: 3,
      name: "Fitbit Charge 5",
      type: "fitness-tracker",
      connected: true,
      lastSync: "2024-03-15T09:15:00Z",
      metrics: ["heart-rate", "steps", "sleep", "stress"],
      autoSync: true,
    },
  ])

  const [security, setSecurity] = useState({
    twoFactorAuth: false,
    biometricLogin: true,
    sessionTimeout: "30",
    loginDevices: [
      {
        id: 1,
        device: "iPhone 15 Pro",
        browser: "Safari",
        location: "New York, NY",
        lastActive: "Active now",
        current: true,
      },
      {
        id: 2,
        device: "MacBook Pro",
        browser: "Chrome",
        location: "New York, NY", 
        lastActive: "2 hours ago",
        current: false,
      },
    ],
  })

  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [profileImageFile, setProfileImageFile] = useState<File | null>(null)
  const [profileImagePreview, setProfileImagePreview] = useState<string | null>(null)

  // Calculate profile completion percentage
  const calculateProfileCompletion = () => {
    const requiredFields = [
      profileData.firstName,
      profileData.lastName,
      profileData.email,
      profileData.phone,
      profileData.dateOfBirth,
      profileData.gender,
      profileData.address.street,
      profileData.address.city,
      profileData.address.state,
      profileData.address.zipCode,
      profileData.emergencyContact.name,
      profileData.emergencyContact.phone,
      profileData.medicalInfo.bloodType,
    ]

    const completedFields = requiredFields.filter((field) => field && field.trim() !== "").length
    return Math.round((completedFields / requiredFields.length) * 100)
  }

  const profileCompletion = calculateProfileCompletion()

  const handleInputChange = (section: string, field: string, value: string) => {
    if (section === "profile") {
      setProfileData((prev) => ({ ...prev, [field]: value }))
    } else if (section === "address") {
      setProfileData((prev) => ({
        ...prev,
        address: { ...prev.address, [field]: value },
      }))
    } else if (section === "emergency") {
      setProfileData((prev) => ({
        ...prev,
        emergencyContact: { ...prev.emergencyContact, [field]: value },
      }))
    } else if (section === "medical") {
      setProfileData((prev) => ({
        ...prev,
        medicalInfo: { ...prev.medicalInfo, [field]: value },
      }))
    }
  }

  const handleNotificationChange = (field: string, value: boolean) => {
    setNotifications((prev) => ({ ...prev, [field]: value }))
  }

  const handleSecurityChange = (field: string, value: boolean | string) => {
    setSecurity((prev) => ({ ...prev, [field]: value }))
  }

  const handleProfileImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert("File size must be less than 5MB")
        return
      }

      // Check file type
      if (!file.type.startsWith("image/")) {
        alert("Please select a valid image file")
        return
      }

      setProfileImageFile(file)
      
      // Create preview URL
      const reader = new FileReader()
      reader.onloadend = () => {
        setProfileImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const removeProfileImage = () => {
    setProfileImageFile(null)
    setProfileImagePreview(null)
  }

  const handleSave = async () => {
    setIsLoading(true)

    // Simulate saving profile image and other data
    setTimeout(() => {
      setIsLoading(false)

      // Update profile data with new avatar if image was uploaded
      if (profileImagePreview) {
        setProfileData(prev => ({ ...prev, avatar: profileImagePreview }))
        setProfileImageFile(null)
        setProfileImagePreview(null)
      }

      // Mark profile as complete if completion is 100%
      if (profileCompletion === 100) {
        localStorage.setItem("profileComplete", "true")
      }

      alert("Settings saved successfully!")
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/patient/dashboard" className="flex items-center text-green-600 hover:text-green-700 mr-4">
                <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                <span className="hidden sm:inline">Back to Dashboard</span>
                <span className="sm:hidden">Back</span>
              </Link>
              <Heart className="h-6 w-6 sm:h-8 sm:w-8 text-green-600" />
              <span className="ml-2 text-lg sm:text-xl font-bold text-gray-900">Medicare</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Account Settings</h1>
          <p className="text-gray-600">Manage your profile, preferences, and security settings</p>
        </div>

        {/* Profile Completion Status */}
        <Card className="mb-8 border border-gray-200">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-gray-900">Profile Completion</CardTitle>
                <CardDescription>Complete your profile to access all features</CardDescription>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-green-600">{profileCompletion}%</div>
                {profileCompletion === 100 ? (
                  <Badge className="bg-green-100 text-green-800">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Complete
                  </Badge>
                ) : (
                  <Badge variant="outline" className="border-yellow-200 text-yellow-700">
                    <AlertCircle className="h-3 w-3 mr-1" />
                    Incomplete
                  </Badge>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Progress value={profileCompletion} className="h-3" />
            {profileCompletion < 100 && (
              <p className="text-sm text-gray-600 mt-2">
                Complete all required fields to unlock full dashboard functionality
              </p>
            )}
          </CardContent>
        </Card>

        <div className="space-y-8">
          {/* Personal Information */}
          <Card className="border border-gray-200">
            <CardHeader>
              <CardTitle className="flex items-center text-gray-900">
                <User className="h-5 w-5 mr-2" />
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Profile Photo */}
              <div className="flex items-center space-x-6">
                <div className="relative">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center overflow-hidden">
                    {profileImagePreview || profileData.avatar ? (
                      <img
                        src={profileImagePreview || profileData.avatar}
                        alt="Profile"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <User className="h-8 w-8 text-green-600" />
                    )}
                  </div>
                  <input
                    type="file"
                    id="profile-image-upload"
                    accept="image/*"
                    onChange={handleProfileImageUpload}
                    className="hidden"
                  />
                  <label htmlFor="profile-image-upload">
                    <button 
                      type="button"
                      onClick={() => document.getElementById('profile-image-upload')?.click()}
                      className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-600 rounded-full flex items-center justify-center hover:bg-green-700"
                    >
                      <Camera className="h-3 w-3 text-white" />
                    </button>
                  </label>
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">Profile Photo</h3>
                  <p className="text-sm text-gray-600">Upload a photo to personalize your account</p>
                  <div className="flex items-center space-x-2 mt-2">
                    <input
                      type="file"
                      id="profile-upload-btn"
                      accept="image/*"
                      onChange={handleProfileImageUpload}
                      className="hidden"
                    />
                    <label htmlFor="profile-upload-btn">
                      <Button variant="outline" size="sm" className="bg-transparent" asChild>
                        <span>
                          <Upload className="h-4 w-4 mr-2" />
                          Upload Photo
                        </span>
                      </Button>
                    </label>
                    {(profileImagePreview || profileData.avatar) && (
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={removeProfileImage}
                        className="text-red-600 hover:text-red-700"
                      >
                        <X className="h-4 w-4 mr-1" />
                        Remove
                      </Button>
                    )}
                  </div>
                  {profileImageFile && (
                    <p className="text-xs text-gray-500 mt-1">
                      Selected: {profileImageFile.name} ({(profileImageFile.size / 1024 / 1024).toFixed(2)} MB)
                    </p>
                  )}
                </div>
              </div>

              <Separator />

              {/* Basic Info */}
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
                  <Label htmlFor="email">Email Address *</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="email"
                      type="email"
                      value={profileData.email}
                      onChange={(e) => handleInputChange("profile", "email", e.target.value)}
                      className="pl-10 border-gray-300 focus:border-green-500 focus:ring-green-500"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="phone"
                      type="tel"
                      value={profileData.phone}
                      onChange={(e) => handleInputChange("profile", "phone", e.target.value)}
                      className="pl-10 border-gray-300 focus:border-green-500 focus:ring-green-500"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="dateOfBirth"
                      type="date"
                      value={profileData.dateOfBirth}
                      onChange={(e) => handleInputChange("profile", "dateOfBirth", e.target.value)}
                      className="pl-10 border-gray-300 focus:border-green-500 focus:ring-green-500"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Gender *</Label>
                  <Select
                    value={profileData.gender}
                    onValueChange={(value) => handleInputChange("profile", "gender", value)}
                  >
                    <SelectTrigger className="border-gray-300 focus:border-green-500 focus:ring-green-500">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                      <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Address Information */}
          <Card className="border border-gray-200">
            <CardHeader>
              <CardTitle className="flex items-center text-gray-900">
                <MapPin className="h-5 w-5 mr-2" />
                Address Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2 space-y-2">
                  <Label htmlFor="street">Street Address *</Label>
                  <Input
                    id="street"
                    value={profileData.address.street}
                    onChange={(e) => handleInputChange("address", "street", e.target.value)}
                    className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="city">City *</Label>
                  <Input
                    id="city"
                    value={profileData.address.city}
                    onChange={(e) => handleInputChange("address", "city", e.target.value)}
                    className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="state">State *</Label>
                  <Input
                    id="state"
                    value={profileData.address.state}
                    onChange={(e) => handleInputChange("address", "state", e.target.value)}
                    className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="zipCode">ZIP Code *</Label>
                  <Input
                    id="zipCode"
                    value={profileData.address.zipCode}
                    onChange={(e) => handleInputChange("address", "zipCode", e.target.value)}
                    className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="country">Country</Label>
                  <Input
                    id="country"
                    value={profileData.address.country}
                    onChange={(e) => handleInputChange("address", "country", e.target.value)}
                    className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Emergency Contact */}
          <Card className="border border-gray-200">
            <CardHeader>
              <CardTitle className="flex items-center text-gray-900">
                <Phone className="h-5 w-5 mr-2" />
                Emergency Contact
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="emergencyName">Contact Name *</Label>
                  <Input
                    id="emergencyName"
                    value={profileData.emergencyContact.name}
                    onChange={(e) => handleInputChange("emergency", "name", e.target.value)}
                    className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="relationship">Relationship</Label>
                  <Select
                    value={profileData.emergencyContact.relationship}
                    onValueChange={(value) => handleInputChange("emergency", "relationship", value)}
                  >
                    <SelectTrigger className="border-gray-300 focus:border-green-500 focus:ring-green-500">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="spouse">Spouse</SelectItem>
                      <SelectItem value="parent">Parent</SelectItem>
                      <SelectItem value="child">Child</SelectItem>
                      <SelectItem value="sibling">Sibling</SelectItem>
                      <SelectItem value="friend">Friend</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="emergencyPhone">Phone Number *</Label>
                  <Input
                    id="emergencyPhone"
                    type="tel"
                    value={profileData.emergencyContact.phone}
                    onChange={(e) => handleInputChange("emergency", "phone", e.target.value)}
                    className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Health & Medical Preferences */}
          <Card className="border border-gray-200">
            <CardHeader>
              <CardTitle className="flex items-center text-gray-900">
                <Stethoscope className="h-5 w-5 mr-2" />
                Health & Medical Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="preferredDoctor">Preferred Doctor</Label>
                  <Select
                    value={profileData.healthPreferences.preferredDoctor}
                    onValueChange={(value) => setProfileData(prev => ({
                      ...prev,
                      healthPreferences: { ...prev.healthPreferences, preferredDoctor: value }
                    }))}
                  >
                    <SelectTrigger className="border-gray-300 focus:border-green-500 focus:ring-green-500">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Dr. Sarah Wilson">Dr. Sarah Wilson</SelectItem>
                      <SelectItem value="Dr. Michael Brown">Dr. Michael Brown</SelectItem>
                      <SelectItem value="Dr. Jennifer Lee">Dr. Jennifer Lee</SelectItem>
                      <SelectItem value="Dr. Robert Kim">Dr. Robert Kim</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="preferredDepartment">Preferred Department</Label>
                  <Select
                    value={profileData.healthPreferences.preferredDepartment}
                    onValueChange={(value) => setProfileData(prev => ({
                      ...prev,
                      healthPreferences: { ...prev.healthPreferences, preferredDepartment: value }
                    }))}
                  >
                    <SelectTrigger className="border-gray-300 focus:border-green-500 focus:ring-green-500">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Cardiology">Cardiology</SelectItem>
                      <SelectItem value="Dermatology">Dermatology</SelectItem>
                      <SelectItem value="General Medicine">General Medicine</SelectItem>
                      <SelectItem value="Pediatrics">Pediatrics</SelectItem>
                      <SelectItem value="Orthopedics">Orthopedics</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="preferredPharmacy">Preferred Pharmacy</Label>
                  <Select
                    value={profileData.healthPreferences.preferredPharmacy}
                    onValueChange={(value) => setProfileData(prev => ({
                      ...prev,
                      healthPreferences: { ...prev.healthPreferences, preferredPharmacy: value }
                    }))}
                  >
                    <SelectTrigger className="border-gray-300 focus:border-green-500 focus:ring-green-500">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="CVS Pharmacy - Main St">CVS Pharmacy - Main St</SelectItem>
                      <SelectItem value="Walgreens - Downtown">Walgreens - Downtown</SelectItem>
                      <SelectItem value="Rite Aid - Central Ave">Rite Aid - Central Ave</SelectItem>
                      <SelectItem value="Local Pharmacy">Local Pharmacy</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Organ Donor Status</Label>
                  <div className="flex items-center space-x-2">
                    <Switch
                      id="organDonor"
                      checked={profileData.medicalInfo.organDonor}
                      onCheckedChange={(checked) => setProfileData(prev => ({
                        ...prev,
                        medicalInfo: { ...prev.medicalInfo, organDonor: checked }
                      }))}
                    />
                    <Label htmlFor="organDonor" className="text-sm">
                      {profileData.medicalInfo.organDonor ? "Yes, I am an organ donor" : "No, I am not an organ donor"}
                    </Label>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Medical Information */}
          <Card className="border border-gray-200">
            <CardHeader>
              <CardTitle className="flex items-center text-gray-900">
                <Heart className="h-5 w-5 mr-2" />
                Medical Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="bloodType">Blood Type *</Label>
                  <Select
                    value={profileData.medicalInfo.bloodType}
                    onValueChange={(value) => handleInputChange("medical", "bloodType", value)}
                  >
                    <SelectTrigger className="border-gray-300 focus:border-green-500 focus:ring-green-500">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="A+">A+</SelectItem>
                      <SelectItem value="A-">A-</SelectItem>
                      <SelectItem value="B+">B+</SelectItem>
                      <SelectItem value="B-">B-</SelectItem>
                      <SelectItem value="AB+">AB+</SelectItem>
                      <SelectItem value="AB-">AB-</SelectItem>
                      <SelectItem value="O+">O+</SelectItem>
                      <SelectItem value="O-">O-</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="insuranceProvider">Insurance Provider</Label>
                  <Input
                    id="insuranceProvider"
                    value={profileData.medicalInfo.insuranceProvider}
                    onChange={(e) => handleInputChange("medical", "insuranceProvider", e.target.value)}
                    className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="insuranceNumber">Insurance Number</Label>
                  <Input
                    id="insuranceNumber"
                    value={profileData.medicalInfo.insuranceNumber}
                    onChange={(e) => handleInputChange("medical", "insuranceNumber", e.target.value)}
                    className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="allergies">Allergies</Label>
                  <Textarea
                    id="allergies"
                    placeholder="List any known allergies..."
                    value={profileData.medicalInfo.allergies}
                    onChange={(e) => handleInputChange("medical", "allergies", e.target.value)}
                    className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="chronicConditions">Chronic Conditions</Label>
                  <Textarea
                    id="chronicConditions"
                    placeholder="List any chronic medical conditions..."
                    value={profileData.medicalInfo.chronicConditions}
                    onChange={(e) => handleInputChange("medical", "chronicConditions", e.target.value)}
                    className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="currentMedications">Current Medications</Label>
                  <Textarea
                    id="currentMedications"
                    placeholder="List current medications and dosages..."
                    value={profileData.medicalInfo.currentMedications}
                    onChange={(e) => handleInputChange("medical", "currentMedications", e.target.value)}
                    className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Notification Preferences */}
          <Card className="border border-gray-200">
            <CardHeader>
              <CardTitle className="flex items-center text-gray-900">
                <Bell className="h-5 w-5 mr-2" />
                Notification Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                {/* Appointment Reminder Preferences */}
                <div className="space-y-3">
                  <Label className="font-medium">Appointment Reminder Preferences</Label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="appointmentSMS">SMS</Label>
                        <p className="text-xs text-gray-600">Text reminders</p>
                      </div>
                      <Switch
                        id="appointmentSMS"
                        checked={notifications.appointmentReminders.sms}
                        onCheckedChange={(checked) => setNotifications(prev => ({
                          ...prev,
                          appointmentReminders: { ...prev.appointmentReminders, sms: checked }
                        }))}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="appointmentEmail">Email</Label>
                        <p className="text-xs text-gray-600">Email reminders</p>
                      </div>
                      <Switch
                        id="appointmentEmail"
                        checked={notifications.appointmentReminders.email}
                        onCheckedChange={(checked) => setNotifications(prev => ({
                          ...prev,
                          appointmentReminders: { ...prev.appointmentReminders, email: checked }
                        }))}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="appointmentApp">App Notification</Label>
                        <p className="text-xs text-gray-600">Push notifications</p>
                      </div>
                      <Switch
                        id="appointmentApp"
                        checked={notifications.appointmentReminders.app}
                        onCheckedChange={(checked) => setNotifications(prev => ({
                          ...prev,
                          appointmentReminders: { ...prev.appointmentReminders, app: checked }
                        }))}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="testResults">Test Result Notifications</Label>
                    <p className="text-sm text-gray-600">Get notified when lab results are available</p>
                  </div>
                  <Switch
                    id="testResults"
                    checked={notifications.testResults}
                    onCheckedChange={(checked) => handleNotificationChange("testResults", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="followupReminders">Follow-up Reminder Settings</Label>
                    <p className="text-sm text-gray-600">Reminders for follow-up appointments and care</p>
                  </div>
                  <Switch
                    id="followupReminders"
                    checked={notifications.followupReminders}
                    onCheckedChange={(checked) => handleNotificationChange("followupReminders", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="medicationReminders">Medication Reminders</Label>
                    <p className="text-sm text-gray-600">Get reminded to take your medications</p>
                  </div>
                  <Switch
                    id="medicationReminders"
                    checked={notifications.medicationReminders}
                    onCheckedChange={(checked) => handleNotificationChange("medicationReminders", checked)}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="emailNotifications">Email Notifications</Label>
                    <p className="text-sm text-gray-600">Receive notifications via email</p>
                  </div>
                  <Switch
                    id="emailNotifications"
                    checked={notifications.emailNotifications}
                    onCheckedChange={(checked) => handleNotificationChange("emailNotifications", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="smsNotifications">SMS Notifications</Label>
                    <p className="text-sm text-gray-600">Receive notifications via text message</p>
                  </div>
                  <Switch
                    id="smsNotifications"
                    checked={notifications.smsNotifications}
                    onCheckedChange={(checked) => handleNotificationChange("smsNotifications", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="healthTips">Health Tips</Label>
                    <p className="text-sm text-gray-600">Receive personalized health tips</p>
                  </div>
                  <Switch
                    id="healthTips"
                    checked={notifications.healthTips}
                    onCheckedChange={(checked) => handleNotificationChange("healthTips", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="marketingEmails">Marketing Emails</Label>
                    <p className="text-sm text-gray-600">Receive promotional emails and updates</p>
                  </div>
                  <Switch
                    id="marketingEmails"
                    checked={notifications.marketingEmails}
                    onCheckedChange={(checked) => handleNotificationChange("marketingEmails", checked)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Consultation Preferences */}
          <Card className="border border-gray-200">
            <CardHeader>
              <CardTitle className="flex items-center text-gray-900">
                <MessageCircle className="h-5 w-5 mr-2" />
                Consultation Preferences
              </CardTitle>
              <CardDescription>Set your preferred consultation methods and permissions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Preferred Consultation Type</Label>
                  <Select
                    value={consultationPreferences.preferredType}
                    onValueChange={(value) => setConsultationPreferences(prev => ({...prev, preferredType: value}))}
                  >
                    <SelectTrigger className="border-gray-300 focus:border-green-500 focus:ring-green-500">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="video">
                        <div className="flex items-center">
                          <Video className="h-4 w-4 mr-2" />
                          Video Call
                        </div>
                      </SelectItem>
                      <SelectItem value="voice">
                        <div className="flex items-center">
                          <Mic className="h-4 w-4 mr-2" />
                          Voice Call
                        </div>
                      </SelectItem>
                      <SelectItem value="chat">
                        <div className="flex items-center">
                          <MessageCircle className="h-4 w-4 mr-2" />
                          Chat/Messaging
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="fileSharingPermissions">File Sharing Permissions</Label>
                    <p className="text-sm text-gray-600">Allow doctors to share documents and images during consultations</p>
                  </div>
                  <Switch
                    id="fileSharingPermissions"
                    checked={consultationPreferences.fileSharingPermissions}
                    onCheckedChange={(checked) => setConsultationPreferences(prev => ({...prev, fileSharingPermissions: checked}))}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="allowRecording">Allow Session Recording</Label>
                    <p className="text-sm text-gray-600">Permit recording of video/voice calls for medical records</p>
                  </div>
                  <Switch
                    id="allowRecording"
                    checked={consultationPreferences.allowRecording}
                    onCheckedChange={(checked) => setConsultationPreferences(prev => ({...prev, allowRecording: checked}))}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="autoTranscription">Auto-Transcription</Label>
                    <p className="text-sm text-gray-600">Automatically transcribe voice consultations for your records</p>
                  </div>
                  <Switch
                    id="autoTranscription"
                    checked={consultationPreferences.autoTranscription}
                    onCheckedChange={(checked) => setConsultationPreferences(prev => ({...prev, autoTranscription: checked}))}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Privacy & Data Settings */}
          <Card className="border border-gray-200">
            <CardHeader>
              <CardTitle className="flex items-center text-gray-900">
                <Lock className="h-5 w-5 mr-2" />
                Privacy & Data Settings
              </CardTitle>
              <CardDescription>Control who can view your medical data and how it's used</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Medical History Visibility</Label>
                  <Select
                    value={privacySettings.medicalHistoryVisibility}
                    onValueChange={(value) => setPrivacySettings(prev => ({...prev, medicalHistoryVisibility: value}))}
                  >
                    <SelectTrigger className="border-gray-300 focus:border-green-500 focus:ring-green-500">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="doctors-only">Only My Doctors</SelectItem>
                      <SelectItem value="network">Medicare Network</SelectItem>
                      <SelectItem value="private">Private (Me Only)</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-gray-500">Controls who can access your complete medical history</p>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="consentForDataSharing">Consent for Sharing Medical Data</Label>
                    <p className="text-sm text-gray-600">Allow sharing medical data with healthcare providers in your network</p>
                  </div>
                  <Switch
                    id="consentForDataSharing"
                    checked={privacySettings.consentForDataSharing}
                    onCheckedChange={(checked) => setPrivacySettings(prev => ({...prev, consentForDataSharing: checked}))}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="exportMedicalRecords">Download/Export Medical Records</Label>
                    <p className="text-sm text-gray-600">Allow downloading your complete health records in standard formats</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch
                      id="exportMedicalRecords"
                      checked={privacySettings.exportMedicalRecords}
                      onCheckedChange={(checked) => setPrivacySettings(prev => ({...prev, exportMedicalRecords: checked}))}
                    />
                    {privacySettings.exportMedicalRecords && (
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4 mr-1" />
                        Export Now
                      </Button>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="shareDataForResearch">Share Data for Medical Research</Label>
                    <p className="text-sm text-gray-600">Anonymously contribute your data to medical research (HIPAA compliant)</p>
                  </div>
                  <Switch
                    id="shareDataForResearch"
                    checked={privacySettings.shareDataForResearch}
                    onCheckedChange={(checked) => setPrivacySettings(prev => ({...prev, shareDataForResearch: checked}))}
                  />
                </div>

                <Separator />

                <div className="space-y-2">
                  <Label className="flex items-center text-red-600">
                    <AlertTriangle className="h-4 w-4 mr-2" />
                    Request Account Deletion
                  </Label>
                  <p className="text-sm text-gray-600">Permanently delete your account and all associated medical data. This action cannot be undone.</p>
                  <Button 
                    variant="outline" 
                    className="text-red-600 border-red-200 hover:bg-red-50"
                    onClick={() => setPrivacySettings(prev => ({...prev, deleteAccountRequested: true}))}
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Request Account Deletion
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Smart Device Integration */}
          <Card className="border border-gray-200">
            <CardHeader>
              <CardTitle className="flex items-center text-gray-900">
                <Smartphone className="h-5 w-5 mr-2" />
                Smart Device Integration
              </CardTitle>
              <CardDescription>Connect wearables and health devices to sync your health data</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                {smartDevices.map((device) => (
                  <div key={device.id} className="border rounded-lg p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                          {device.type === "fitness-tracker" ? (
                            <Watch className="h-5 w-5 text-gray-600" />
                          ) : (
                            <Activity className="h-5 w-5 text-gray-600" />
                          )}
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">{device.name}</h4>
                          <p className="text-sm text-gray-600 capitalize">{device.type.replace("-", " ")}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {device.connected ? (
                          <>
                            <Wifi className="h-4 w-4 text-green-500" />
                            <Badge className="bg-green-100 text-green-800">Connected</Badge>
                          </>
                        ) : (
                          <>
                            <WifiOff className="h-4 w-4 text-gray-400" />
                            <Badge variant="outline">Disconnected</Badge>
                          </>
                        )}
                      </div>
                    </div>

                    {device.connected && (
                      <>
                        <div className="flex flex-wrap gap-1">
                          {device.metrics.map((metric) => (
                            <Badge key={metric} variant="secondary" className="text-xs">
                              {metric.replace("-", " ").replace(/\b\w/g, l => l.toUpperCase())}
                            </Badge>
                          ))}
                        </div>

                        <div className="flex items-center justify-between text-sm">
                          <div>
                            <span className="text-gray-600">Last Sync: </span>
                            <span className="font-medium">
                              {device.lastSync ? new Date(device.lastSync).toLocaleString() : "Never"}
                            </span>
                          </div>
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-2">
                              <Label htmlFor={`autoSync-${device.id}`} className="text-sm">Auto-sync</Label>
                              <Switch
                                id={`autoSync-${device.id}`}
                                checked={device.autoSync}
                                onCheckedChange={(checked) => {
                                  setSmartDevices(prev => prev.map(d => 
                                    d.id === device.id ? {...d, autoSync: checked} : d
                                  ))
                                }}
                              />
                            </div>
                          </div>
                        </div>
                      </>
                    )}

                    <div className="flex justify-between items-center pt-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setSmartDevices(prev => prev.map(d => 
                            d.id === device.id 
                              ? {...d, connected: !d.connected, lastSync: d.connected ? null : new Date().toISOString()}
                              : d
                          ))
                        }}
                      >
                        {device.connected ? "Disconnect" : "Connect"}
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Settings className="h-4 w-4 mr-1" />
                        Settings
                      </Button>
                    </div>
                  </div>
                ))}

                <Button variant="outline" className="w-full">
                  <Database className="h-4 w-4 mr-2" />
                  Add New Device
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Security Settings */}
          <Card className="border border-gray-200">
            <CardHeader>
              <CardTitle className="flex items-center text-gray-900">
                <Shield className="h-5 w-5 mr-2" />
                Security Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="twoFactorAuth">Two-Factor Authentication</Label>
                    <p className="text-sm text-gray-600">Add an extra layer of security to your account</p>
                  </div>
                  <Switch
                    id="twoFactorAuth"
                    checked={security.twoFactorAuth}
                    onCheckedChange={(checked) => handleSecurityChange("twoFactorAuth", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="biometricLogin">Biometric Login</Label>
                    <p className="text-sm text-gray-600">Use fingerprint or face recognition to log in</p>
                  </div>
                  <Switch
                    id="biometricLogin"
                    checked={security.biometricLogin}
                    onCheckedChange={(checked) => handleSecurityChange("biometricLogin", checked)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="sessionTimeout">Session Timeout</Label>
                  <Select
                    value={security.sessionTimeout}
                    onValueChange={(value) => handleSecurityChange("sessionTimeout", value)}
                  >
                    <SelectTrigger className="border-gray-300 focus:border-green-500 focus:ring-green-500">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15">15 minutes</SelectItem>
                      <SelectItem value="30">30 minutes</SelectItem>
                      <SelectItem value="60">1 hour</SelectItem>
                      <SelectItem value="120">2 hours</SelectItem>
                      <SelectItem value="never">Never</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h3 className="font-medium text-gray-900 flex items-center">
                    <Monitor className="h-4 w-4 mr-2" />
                    Login Devices Management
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
  )
}
