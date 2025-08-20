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
  FileText,
  Lock,
  Download,
  Database,
  Wifi,
  WifiOff,
  Settings,
  FlaskConical,
  Building2,
  Award,
  Clock,
  File,
  Microscope,
  TestTube,
  Timer,
  Users,
  MonitorSpeaker,
} from "lucide-react"
import { Sidebar } from "@/components/layout/sidebar"

export default function LabSettingsPage() {
  const [profileData, setProfileData] = useState({
    labName: "MediLab Diagnostics",
    email: "contact@medilab.com",
    phone: "+1 (555) 123-4567",
    address: {
      street: "123 Medical Center Drive",
      city: "New York",
      state: "NY",
      zipCode: "10001",
      country: "United States",
    },
    servicesOffered: [
      "Blood Chemistry",
      "Hematology",
      "Microbiology",
      "Immunology",
      "Molecular Diagnostics",
      "Pathology"
    ],
    accreditations: [
      { name: "CAP Accreditation", issuingBody: "College of American Pathologists", issueDate: "2023-01-15", expiryDate: "2025-01-15" },
      { name: "CLIA Certification", issuingBody: "Centers for Medicare & Medicaid Services", issueDate: "2023-06-01", expiryDate: "2025-06-01" },
    ],
    operatingHours: {
      monday: { open: "07:00", close: "18:00", isOpen: true },
      tuesday: { open: "07:00", close: "18:00", isOpen: true },
      wednesday: { open: "07:00", close: "18:00", isOpen: true },
      thursday: { open: "07:00", close: "18:00", isOpen: true },
      friday: { open: "07:00", close: "16:00", isOpen: true },
      saturday: { open: "08:00", close: "12:00", isOpen: true },
      sunday: { open: "09:00", close: "12:00", isOpen: false },
    },
    website: "https://www.medilab.com",
    description: "Full-service medical laboratory providing comprehensive diagnostic testing services.",
    profileImage: null,
  })

  const [notifications, setNotifications] = useState({
    newTestOrderAlerts: true,
    resultReadyNotifications: true,
    urgentResultAlerts: true,
    equipmentStatusAlerts: true,
    emailNotifications: true,
    smsNotifications: true,
    pushNotifications: true,
    systemMaintenanceAlerts: true,
    inventoryAlerts: true,
  })

  const [servicePreferences, setServicePreferences] = useState({
    resultDeliveryFormat: "pdf", // pdf, digital, both
    defaultTurnaroundTime: 24, // hours
    allowUrgentTests: true,
    autoResultSending: true,
    requireDoctorApproval: false,
    enableOnlineReports: true,
  })

  const [privacySettings, setPrivacySettings] = useState({
    dataRetentionPeriod: "7years", // 1year, 3years, 5years, 7years, 10years
    allowDataSharing: false,
    encryptResults: true,
    allowResearchUse: false,
  })

  const [labEquipment, setLabEquipment] = useState([
    {
      id: 1,
      name: "Automated Chemistry Analyzer",
      type: "chemistry-analyzer",
      connected: true,
      lastSync: "2024-03-15T14:30:00Z",
      capabilities: ["glucose", "cholesterol", "liver-enzymes", "kidney-function"],
      autoSync: true,
      status: "operational",
    },
    {
      id: 2,
      name: "Hematology Analyzer",
      type: "hematology-analyzer",
      connected: true,
      lastSync: "2024-03-15T15:45:00Z",
      capabilities: ["complete-blood-count", "differential", "platelet-count"],
      autoSync: true,
      status: "operational",
    },
    {
      id: 3,
      name: "PCR Machine",
      type: "molecular-analyzer",
      connected: false,
      lastSync: null,
      capabilities: ["dna-testing", "viral-load", "genetic-testing"],
      autoSync: false,
      status: "maintenance",
    },
    {
      id: 4,
      name: "LIMS Integration",
      type: "software-system",
      connected: true,
      lastSync: "2024-03-15T16:00:00Z",
      capabilities: ["result-management", "report-generation", "data-storage"],
      autoSync: true,
      status: "operational",
    },
  ])

  const [security, setSecurity] = useState({
    twoFactorAuth: true,
    biometricLogin: false,
    sessionTimeout: "120",
    encryptData: true,
    auditTrail: true,
  })

  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  // Calculate profile completion percentage
  const calculateProfileCompletion = () => {
    const requiredFields = [
      profileData.labName,
      profileData.email,
      profileData.phone,
      profileData.address.street,
      profileData.address.city,
      profileData.servicesOffered.length > 0,
      profileData.description,
      profileData.accreditations.length > 0,
    ]

    const completedFields = requiredFields.filter(field => 
      typeof field === 'boolean' ? field : field && field.toString().trim() !== ""
    ).length
    return Math.round((completedFields / requiredFields.length) * 100)
  }

  const profileCompletion = calculateProfileCompletion()

  const handleInputChange = (section: string, field: string, value: any) => {
    if (section === "profile") {
      setProfileData((prev) => ({ ...prev, [field]: value }))
    } else if (section === "address") {
      setProfileData((prev) => ({ ...prev, address: { ...prev.address, [field]: value } }))
    }
  }

  const handleNotificationChange = (field: string, value: boolean) => {
    setNotifications((prev) => ({ ...prev, [field]: value }))
  }

  const handleSecurityChange = (field: string, value: boolean | string) => {
    setSecurity((prev) => ({ ...prev, [field]: value }))
  }

  const getEquipmentStatusBadge = (status: string) => {
    switch (status) {
      case "operational":
        return <Badge className="bg-green-100 text-green-800">Operational</Badge>
      case "maintenance":
        return <Badge className="bg-yellow-100 text-yellow-800">Maintenance</Badge>
      case "offline":
        return <Badge className="bg-red-100 text-red-800">Offline</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const handleSave = async () => {
    setIsLoading(true)

    // Simulate saving
    setTimeout(() => {
      setIsLoading(false)
      alert("Settings saved successfully!")
    }, 1000)
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar userRole="ancillary" />

      <div className="flex-1 overflow-auto">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <Link href="/labs/dashboard" className="flex items-center text-green-600 hover:text-green-700 mr-4">
                  <ArrowLeft className="h-5 w-5 mr-2" />
                  Back to Dashboard
                </Link>
                <Heart className="h-8 w-8 text-green-600" />
                <span className="ml-2 text-xl font-bold text-gray-900">Lab Settings</span>
              </div>
            </div>
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900">Laboratory Settings</h1>
            <p className="text-gray-600">Manage your lab profile, services, and equipment integration</p>
          </div>

          {/* Profile Completion Status */}
          <Card className="mb-8 border border-gray-200">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-gray-900">Lab Profile Completion</CardTitle>
                  <CardDescription>Complete your profile to improve visibility and trust</CardDescription>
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
                  Complete all required fields to improve your lab's credibility and service visibility
                </p>
              )}
            </CardContent>
          </Card>

          <div className="space-y-8">
            {/* Lab Information */}
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle className="flex items-center text-gray-900">
                  <FlaskConical className="h-5 w-5 mr-2" />
                  Laboratory Information
                </CardTitle>
                <CardDescription>Your laboratory details and contact information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Lab Photo */}
                <div className="flex items-center space-x-6">
                  <div className="relative">
                    <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
                      <Building2 className="h-8 w-8 text-blue-600" />
                    </div>
                    <button className="absolute -bottom-1 -right-1 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700">
                      <Camera className="h-3 w-3 text-white" />
                    </button>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">Lab Logo/Photo</h3>
                    <p className="text-sm text-gray-600">Upload your laboratory logo or facility photo</p>
                    <Button variant="outline" size="sm" className="mt-2 bg-transparent">
                      <Upload className="h-4 w-4 mr-2" />
                      Upload Image
                    </Button>
                  </div>
                </div>

                <Separator />

                {/* Basic Lab Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="labName">Laboratory Name *</Label>
                    <Input
                      id="labName"
                      value={profileData.labName}
                      onChange={(e) => handleInputChange("profile", "labName", e.target.value)}
                      className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="website">Website</Label>
                    <Input
                      id="website"
                      type="url"
                      value={profileData.website}
                      onChange={(e) => handleInputChange("profile", "website", e.target.value)}
                      className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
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
                        className="pl-10 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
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
                        className="pl-10 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Laboratory Description *</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe your laboratory services, specializations, and capabilities..."
                    value={profileData.description}
                    onChange={(e) => handleInputChange("profile", "description", e.target.value)}
                    className="border-gray-300 focus:border-blue-500 focus:ring-blue-500 min-h-[120px]"
                  />
                  <p className="text-xs text-gray-500">This will be displayed to help doctors and patients understand your services</p>
                </div>

                {/* Services Offered */}
                <div className="space-y-3">
                  <Label>Services Offered *</Label>
                  <div className="flex flex-wrap gap-2">
                    {profileData.servicesOffered.map((service, index) => (
                      <Badge key={index} className="bg-blue-100 text-blue-800">
                        {service}
                        <button 
                          onClick={() => {
                            const newServices = profileData.servicesOffered.filter((_, i) => i !== index)
                            handleInputChange("profile", "servicesOffered", newServices)
                          }}
                          className="ml-2 hover:text-blue-900"
                        >
                          ×
                        </button>
                      </Badge>
                    ))}
                  </div>
                  <Button variant="outline" size="sm">Add Service</Button>
                </div>
              </CardContent>
            </Card>

            {/* Address Information */}
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle className="flex items-center text-gray-900">
                  <MapPin className="h-5 w-5 mr-2" />
                  Laboratory Address
                </CardTitle>
                <CardDescription>Physical location of your laboratory facility</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2 space-y-2">
                    <Label htmlFor="street">Street Address *</Label>
                    <Input
                      id="street"
                      value={profileData.address.street}
                      onChange={(e) => handleInputChange("address", "street", e.target.value)}
                      className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="city">City *</Label>
                    <Input
                      id="city"
                      value={profileData.address.city}
                      onChange={(e) => handleInputChange("address", "city", e.target.value)}
                      className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="state">State *</Label>
                    <Input
                      id="state"
                      value={profileData.address.state}
                      onChange={(e) => handleInputChange("address", "state", e.target.value)}
                      className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="zipCode">ZIP Code *</Label>
                    <Input
                      id="zipCode"
                      value={profileData.address.zipCode}
                      onChange={(e) => handleInputChange("address", "zipCode", e.target.value)}
                      className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="country">Country</Label>
                    <Input
                      id="country"
                      value={profileData.address.country}
                      onChange={(e) => handleInputChange("address", "country", e.target.value)}
                      className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Operating Hours */}
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle className="flex items-center text-gray-900">
                  <Clock className="h-5 w-5 mr-2" />
                  Operating Hours
                </CardTitle>
                <CardDescription>Set your laboratory's operating schedule</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  {Object.entries(profileData.operatingHours).map(([day, hours]) => (
                    <div key={day} className="flex items-center justify-between border rounded-lg p-3">
                      <div className="flex items-center space-x-3">
                        <Switch
                          checked={hours.isOpen}
                          onCheckedChange={(checked) => {
                            const newHours = { ...profileData.operatingHours }
                            newHours[day].isOpen = checked
                            handleInputChange("profile", "operatingHours", newHours)
                          }}
                        />
                        <span className="font-medium capitalize">{day}</span>
                      </div>
                      {hours.isOpen && (
                        <div className="flex items-center space-x-2 text-sm">
                          <Input 
                            type="time" 
                            value={hours.open} 
                            className="w-20 h-8"
                            onChange={(e) => {
                              const newHours = { ...profileData.operatingHours }
                              newHours[day].open = e.target.value
                              handleInputChange("profile", "operatingHours", newHours)
                            }}
                          />
                          <span>-</span>
                          <Input 
                            type="time" 
                            value={hours.close} 
                            className="w-20 h-8"
                            onChange={(e) => {
                              const newHours = { ...profileData.operatingHours }
                              newHours[day].close = e.target.value
                              handleInputChange("profile", "operatingHours", newHours)
                            }}
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Accreditations & Licenses */}
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle className="flex items-center text-gray-900">
                  <Award className="h-5 w-5 mr-2" />
                  Accreditations & Licenses
                </CardTitle>
                <CardDescription>Your laboratory certifications and regulatory compliance</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  {profileData.accreditations.map((accreditation, index) => (
                    <div key={index} className="border rounded-lg p-4 space-y-2">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-medium text-gray-900">{accreditation.name}</h4>
                          <p className="text-sm text-gray-600">{accreditation.issuingBody}</p>
                          <div className="flex space-x-4 text-sm text-gray-500 mt-1">
                            <span>Issued: {new Date(accreditation.issueDate).toLocaleDateString()}</span>
                            <span>Expires: {new Date(accreditation.expiryDate).toLocaleDateString()}</span>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">Edit</Button>
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" className="w-full">
                    <Award className="h-4 w-4 mr-2" />
                    Add Accreditation
                  </Button>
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
                <CardDescription>Choose how you want to be notified about lab activities</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="newTestOrderAlerts">New Test Order Alerts</Label>
                      <p className="text-sm text-gray-600">Get notified when new test orders are received</p>
                    </div>
                    <Switch
                      id="newTestOrderAlerts"
                      checked={notifications.newTestOrderAlerts}
                      onCheckedChange={(checked) => handleNotificationChange("newTestOrderAlerts", checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="resultReadyNotifications">Result Ready Notifications</Label>
                      <p className="text-sm text-gray-600">Get notified when test results are ready for review</p>
                    </div>
                    <Switch
                      id="resultReadyNotifications"
                      checked={notifications.resultReadyNotifications}
                      onCheckedChange={(checked) => handleNotificationChange("resultReadyNotifications", checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="urgentResultAlerts">Urgent Result Alerts</Label>
                      <p className="text-sm text-gray-600">High-priority alerts for critical test results</p>
                    </div>
                    <Switch
                      id="urgentResultAlerts"
                      checked={notifications.urgentResultAlerts}
                      onCheckedChange={(checked) => handleNotificationChange("urgentResultAlerts", checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="equipmentStatusAlerts">Equipment Status Alerts</Label>
                      <p className="text-sm text-gray-600">Get notified about equipment issues or maintenance needs</p>
                    </div>
                    <Switch
                      id="equipmentStatusAlerts"
                      checked={notifications.equipmentStatusAlerts}
                      onCheckedChange={(checked) => handleNotificationChange("equipmentStatusAlerts", checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="inventoryAlerts">Inventory Alerts</Label>
                      <p className="text-sm text-gray-600">Get notified about low inventory or supply needs</p>
                    </div>
                    <Switch
                      id="inventoryAlerts"
                      checked={notifications.inventoryAlerts}
                      onCheckedChange={(checked) => handleNotificationChange("inventoryAlerts", checked)}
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
                </div>
              </CardContent>
            </Card>

            {/* Service Preferences */}
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle className="flex items-center text-gray-900">
                  <TestTube className="h-5 w-5 mr-2" />
                  Service Preferences
                </CardTitle>
                <CardDescription>Configure your test result delivery and service options</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Result Delivery Format</Label>
                    <Select
                      value={servicePreferences.resultDeliveryFormat}
                      onValueChange={(value) => setServicePreferences(prev => ({...prev, resultDeliveryFormat: value}))}
                    >
                      <SelectTrigger className="border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pdf">PDF Reports</SelectItem>
                        <SelectItem value="digital">Digital In-App</SelectItem>
                        <SelectItem value="both">Both PDF & Digital</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Default Turnaround Time</Label>
                    <Select
                      value={servicePreferences.defaultTurnaroundTime.toString()}
                      onValueChange={(value) => setServicePreferences(prev => ({...prev, defaultTurnaroundTime: parseInt(value)}))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="2">2 hours (STAT)</SelectItem>
                        <SelectItem value="4">4 hours</SelectItem>
                        <SelectItem value="24">24 hours</SelectItem>
                        <SelectItem value="48">48 hours</SelectItem>
                        <SelectItem value="72">72 hours</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="allowUrgentTests">Allow Urgent/STAT Tests</Label>
                      <p className="text-sm text-gray-600">Accept high-priority test orders with faster turnaround</p>
                    </div>
                    <Switch
                      id="allowUrgentTests"
                      checked={servicePreferences.allowUrgentTests}
                      onCheckedChange={(checked) => setServicePreferences(prev => ({...prev, allowUrgentTests: checked}))}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="autoResultSending">Automatic Result Sending</Label>
                      <p className="text-sm text-gray-600">Automatically send results to doctors when ready</p>
                    </div>
                    <Switch
                      id="autoResultSending"
                      checked={servicePreferences.autoResultSending}
                      onCheckedChange={(checked) => setServicePreferences(prev => ({...prev, autoResultSending: checked}))}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="requireDoctorApproval">Require Doctor Approval</Label>
                      <p className="text-sm text-gray-600">Require pathologist approval before releasing results</p>
                    </div>
                    <Switch
                      id="requireDoctorApproval"
                      checked={servicePreferences.requireDoctorApproval}
                      onCheckedChange={(checked) => setServicePreferences(prev => ({...prev, requireDoctorApproval: checked}))}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="enableOnlineReports">Enable Online Reports</Label>
                      <p className="text-sm text-gray-600">Allow patients to access their results online</p>
                    </div>
                    <Switch
                      id="enableOnlineReports"
                      checked={servicePreferences.enableOnlineReports}
                      onCheckedChange={(checked) => setServicePreferences(prev => ({...prev, enableOnlineReports: checked}))}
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
                <CardDescription>Control data retention and privacy compliance</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Data Retention Period</Label>
                    <Select
                      value={privacySettings.dataRetentionPeriod}
                      onValueChange={(value) => setPrivacySettings(prev => ({...prev, dataRetentionPeriod: value}))}
                    >
                      <SelectTrigger className="border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1year">1 Year</SelectItem>
                        <SelectItem value="3years">3 Years</SelectItem>
                        <SelectItem value="5years">5 Years</SelectItem>
                        <SelectItem value="7years">7 Years</SelectItem>
                        <SelectItem value="10years">10 Years</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-gray-500">How long to retain test results and patient data</p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="encryptResults">Encrypt Test Results</Label>
                      <p className="text-sm text-gray-600">Add end-to-end encryption to all test results</p>
                    </div>
                    <Switch
                      id="encryptResults"
                      checked={privacySettings.encryptResults}
                      onCheckedChange={(checked) => setPrivacySettings(prev => ({...prev, encryptResults: checked}))}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="allowDataSharing">Allow Data Sharing</Label>
                      <p className="text-sm text-gray-600">Share anonymized data with healthcare network partners</p>
                    </div>
                    <Switch
                      id="allowDataSharing"
                      checked={privacySettings.allowDataSharing}
                      onCheckedChange={(checked) => setPrivacySettings(prev => ({...prev, allowDataSharing: checked}))}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="allowResearchUse">Allow Research Use</Label>
                      <p className="text-sm text-gray-600">Contribute anonymized test data for medical research</p>
                    </div>
                    <Switch
                      id="allowResearchUse"
                      checked={privacySettings.allowResearchUse}
                      onCheckedChange={(checked) => setPrivacySettings(prev => ({...prev, allowResearchUse: checked}))}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Lab Equipment Integration */}
            <Card className="border border-gray-200">
              <CardHeader>
                <CardTitle className="flex items-center text-gray-900">
                  <MonitorSpeaker className="h-5 w-5 mr-2" />
                  Lab Equipment Integration
                </CardTitle>
                <CardDescription>Connect and manage your laboratory instruments and systems</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  {labEquipment.map((equipment) => (
                    <div key={equipment.id} className="border rounded-lg p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                            {equipment.type.includes("analyzer") ? (
                              <Microscope className="h-5 w-5 text-purple-600" />
                            ) : (
                              <Database className="h-5 w-5 text-purple-600" />
                            )}
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900">{equipment.name}</h4>
                            <p className="text-sm text-gray-600 capitalize">{equipment.type.replace("-", " ")}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          {equipment.connected ? (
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
                          {getEquipmentStatusBadge(equipment.status)}
                        </div>
                      </div>

                      {equipment.connected && (
                        <>
                          <div className="flex flex-wrap gap-1">
                            {equipment.capabilities.map((capability) => (
                              <Badge key={capability} variant="secondary" className="text-xs">
                                {capability.replace("-", " ").replace(/\b\w/g, l => l.toUpperCase())}
                              </Badge>
                            ))}
                          </div>

                          <div className="flex items-center justify-between text-sm">
                            <div>
                              <span className="text-gray-600">Last Sync: </span>
                              <span className="font-medium">
                                {equipment.lastSync ? new Date(equipment.lastSync).toLocaleString() : "Never"}
                              </span>
                            </div>
                            <div className="flex items-center space-x-4">
                              <div className="flex items-center space-x-2">
                                <Label htmlFor={`autoSync-${equipment.id}`} className="text-sm">Auto-sync</Label>
                                <Switch
                                  id={`autoSync-${equipment.id}`}
                                  checked={equipment.autoSync}
                                  onCheckedChange={(checked) => {
                                    setLabEquipment(prev => prev.map(d => 
                                      d.id === equipment.id ? {...d, autoSync: checked} : d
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
                            setLabEquipment(prev => prev.map(d => 
                              d.id === equipment.id 
                                ? {...d, connected: !d.connected, lastSync: d.connected ? null : new Date().toISOString()}
                                : d
                            ))
                          }}
                        >
                          {equipment.connected ? "Disconnect" : "Connect"}
                        </Button>
                        <div className="flex space-x-2">
                          <Button variant="ghost" size="sm">
                            <Settings className="h-4 w-4 mr-1" />
                            Configure
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => {
                              setLabEquipment(prev => prev.map(d => 
                                d.id === equipment.id 
                                  ? {...d, status: d.status === "operational" ? "maintenance" : "operational"}
                                  : d
                              ))
                            }}
                          >
                            <Timer className="h-4 w-4 mr-1" />
                            {equipment.status === "operational" ? "Maintenance" : "Operational"}
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}

                  <Button variant="outline" className="w-full">
                    <Database className="h-4 w-4 mr-2" />
                    Add New Equipment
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
                <CardDescription>Manage your account security and compliance</CardDescription>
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
                      <Label htmlFor="encryptData">Encrypt All Data</Label>
                      <p className="text-sm text-gray-600">Encrypt all stored laboratory data and results</p>
                    </div>
                    <Switch
                      id="encryptData"
                      checked={security.encryptData}
                      onCheckedChange={(checked) => handleSecurityChange("encryptData", checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="auditTrail">Enable Audit Trail</Label>
                      <p className="text-sm text-gray-600">Track all access and changes to test results and data</p>
                    </div>
                    <Switch
                      id="auditTrail"
                      checked={security.auditTrail}
                      onCheckedChange={(checked) => handleSecurityChange("auditTrail", checked)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="sessionTimeout">Session Timeout</Label>
                    <Select
                      value={security.sessionTimeout}
                      onValueChange={(value) => handleSecurityChange("sessionTimeout", value)}
                    >
                      <SelectTrigger className="border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="60">1 hour</SelectItem>
                        <SelectItem value="120">2 hours</SelectItem>
                        <SelectItem value="240">4 hours</SelectItem>
                        <SelectItem value="480">8 hours</SelectItem>
                        <SelectItem value="never">Never</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <h3 className="font-medium text-gray-900">Change Password</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="currentPassword">Current Password</Label>
                        <div className="relative">
                          <Input
                            id="currentPassword"
                            type={showPassword ? "text" : "password"}
                            className="pr-10 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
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
                          className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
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
                className="bg-blue-600 hover:bg-blue-700 text-white px-8"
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
