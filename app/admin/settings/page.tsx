"use client"
import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Sidebar } from "@/components/layout/sidebar"
import {
  ArrowLeft,
  Save,
  Shield,
  Database,
  Plus,
  Trash2,
  Edit,
  X,
  User,
  Users,
  Settings,
} from "lucide-react"

export default function AdminSettingsPage() {
  const [adminProfile, setAdminProfile] = useState({
    firstName: "John",
    lastName: "Admin",
    email: "admin@medicare.com",
    role: "Super Admin",
  })

  const [userManagement, setUserManagement] = useState({
    autoApprovePatients: false,
    requireDoctorVerification: true,
    allowSelfRegistration: true,
    maxPatientsPerDoctor: "100",
    sessionTimeout: "30",
  })

  const [systemConfig, setSystemConfig] = useState({
    appointmentSlotDuration: "30",
    maxAdvanceBooking: "30",
    cancellationPolicy: "24",
    autoReminders: true,
    maintenanceMode: false,
    allowTelemedicine: true,
    departments: [
      { id: 1, name: "General Medicine", active: true },
      { id: 2, name: "Cardiology", active: true },
      { id: 3, name: "Dermatology", active: true },
      { id: 4, name: "Pediatrics", active: false },
    ],
  })

  // Integration settings state removed - not used in current implementation

  const [security, setSecurity] = useState({
    twoFactorAuth: true,
    ipWhitelist: [
      { id: 1, ip: "192.168.1.100", description: "Office Network" },
      { id: 2, ip: "10.0.0.50", description: "Admin Home" },
    ],
    sessionTimeout: "60",
    passwordPolicy: {
      minLength: "8",
      requireUppercase: true,
      requireNumbers: true,
      requireSpecialChars: true,
    },
    loginDevices: [
      {
        id: 1,
        device: "MacBook Pro",
        browser: "Chrome",
        location: "New York, NY",
        lastActive: "Active now",
        current: true,
      },
    ],
  })

  // Notifications state removed - not used in current implementation

  const [dataBackup, setDataBackup] = useState({
    autoBackup: true,
    backupFrequency: "daily",
    retentionPeriod: "90",
    lastBackup: "2024-01-15T10:30:00Z",
    backupLocation: "AWS S3",
    dataRetentionPolicy: "7years",
  })

  const [isLoading, setIsLoading] = useState(false)
  // Show password state removed - not used in current implementation

  const handleSave = async () => {
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      alert("Settings saved successfully!")
    }, 1000)
  }

  const addDepartment = () => {
    const newId = Math.max(...systemConfig.departments.map(d => d.id)) + 1
    setSystemConfig(prev => ({
      ...prev,
      departments: [...prev.departments, { id: newId, name: "New Department", active: true }]
    }))
  }

  const removeDepartment = (id: number) => {
    setSystemConfig(prev => ({
      ...prev,
      departments: prev.departments.filter(d => d.id !== id)
    }))
  }

  const addIPAddress = () => {
    const newId = Math.max(...security.ipWhitelist.map(ip => ip.id)) + 1
    setSecurity(prev => ({
      ...prev,
      ipWhitelist: [...prev.ipWhitelist, { id: newId, ip: "", description: "" }]
    }))
  }

  const removeIPAddress = (id: number) => {
    setSecurity(prev => ({
      ...prev,
      ipWhitelist: prev.ipWhitelist.filter(ip => ip.id !== id)
    }))
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar userRole="admin" />
      <div className="flex-1 p-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-6">
            <Link href="/admin/dashboard" className="flex items-center text-green-600 hover:text-green-700 mb-4">
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Dashboard
            </Link>
            <h1 className="text-2xl font-bold text-gray-900">Admin Settings</h1>
            <p className="text-gray-600">Manage system configuration, users, and platform settings</p>
          </div>

          <div className="space-y-8">
            {/* Admin Profile */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-gray-900">
                  <User className="h-5 w-5 mr-2" />
                  Admin Profile
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input
                      id="firstName"
                      value={adminProfile.firstName}
                      onChange={(e) => setAdminProfile(prev => ({ ...prev, firstName: e.target.value }))}
                      className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input
                      id="lastName"
                      value={adminProfile.lastName}
                      onChange={(e) => setAdminProfile(prev => ({ ...prev, lastName: e.target.value }))}
                      className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={adminProfile.email}
                      onChange={(e) => setAdminProfile(prev => ({ ...prev, email: e.target.value }))}
                      className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="role">Role</Label>
                    <Select
                      value={adminProfile.role}
                      onValueChange={(value) => setAdminProfile(prev => ({ ...prev, role: value }))}
                    >
                      <SelectTrigger className="border-gray-300 focus:border-green-500 focus:ring-green-500">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Super Admin">Super Admin</SelectItem>
                        <SelectItem value="Staff Admin">Staff Admin</SelectItem>
                        <SelectItem value="Support Admin">Support Admin</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* User Management */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-gray-900">
                  <Users className="h-5 w-5 mr-2" />
                  User Management
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <Label htmlFor="autoApprovePatients">Auto-approve Patients</Label>
                        <p className="text-sm text-gray-600">Automatically approve new patient registrations</p>
                      </div>
                      <Switch
                        id="autoApprovePatients"
                        checked={userManagement.autoApprovePatients}
                        onCheckedChange={(checked) => setUserManagement(prev => ({ ...prev, autoApprovePatients: checked }))}
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <Label htmlFor="requireDoctorVerification">Require Doctor Verification</Label>
                        <p className="text-sm text-gray-600">Manually verify doctor credentials before approval</p>
                      </div>
                      <Switch
                        id="requireDoctorVerification"
                        checked={userManagement.requireDoctorVerification}
                        onCheckedChange={(checked) => setUserManagement(prev => ({ ...prev, requireDoctorVerification: checked }))}
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <Label htmlFor="allowSelfRegistration">Allow Self Registration</Label>
                        <p className="text-sm text-gray-600">Enable public user registration</p>
                      </div>
                      <Switch
                        id="allowSelfRegistration"
                        checked={userManagement.allowSelfRegistration}
                        onCheckedChange={(checked) => setUserManagement(prev => ({ ...prev, allowSelfRegistration: checked }))}
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="maxPatients">Max Patients per Doctor</Label>
                      <Input
                        id="maxPatients"
                        type="number"
                        value={userManagement.maxPatientsPerDoctor}
                        onChange={(e) => setUserManagement(prev => ({ ...prev, maxPatientsPerDoctor: e.target.value }))}
                        className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="sessionTimeout">Default Session Timeout (minutes)</Label>
                      <Select
                        value={userManagement.sessionTimeout}
                        onValueChange={(value) => setUserManagement(prev => ({ ...prev, sessionTimeout: value }))}
                      >
                        <SelectTrigger className="border-gray-300 focus:border-green-500 focus:ring-green-500">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="15">15 minutes</SelectItem>
                          <SelectItem value="30">30 minutes</SelectItem>
                          <SelectItem value="60">1 hour</SelectItem>
                          <SelectItem value="120">2 hours</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* System Configuration */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-gray-900">
                  <Settings className="h-5 w-5 mr-2" />
                  System Configuration
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="font-medium text-gray-900">Appointment Settings</h3>
                    
                    <div className="space-y-2">
                      <Label htmlFor="slotDuration">Appointment Slot Duration (minutes)</Label>
                      <Select
                        value={systemConfig.appointmentSlotDuration}
                        onValueChange={(value) => setSystemConfig(prev => ({ ...prev, appointmentSlotDuration: value }))}
                      >
                        <SelectTrigger className="border-gray-300 focus:border-green-500 focus:ring-green-500">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="15">15 minutes</SelectItem>
                          <SelectItem value="30">30 minutes</SelectItem>
                          <SelectItem value="45">45 minutes</SelectItem>
                          <SelectItem value="60">60 minutes</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="advanceBooking">Max Advance Booking (days)</Label>
                      <Input
                        id="advanceBooking"
                        type="number"
                        value={systemConfig.maxAdvanceBooking}
                        onChange={(e) => setSystemConfig(prev => ({ ...prev, maxAdvanceBooking: e.target.value }))}
                        className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="cancellationPolicy">Cancellation Policy (hours before)</Label>
                      <Input
                        id="cancellationPolicy"
                        type="number"
                        value={systemConfig.cancellationPolicy}
                        onChange={(e) => setSystemConfig(prev => ({ ...prev, cancellationPolicy: e.target.value }))}
                        className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <Label htmlFor="autoReminders">Automatic Reminders</Label>
                        <p className="text-sm text-gray-600">Send automated appointment reminders</p>
                      </div>
                      <Switch
                        id="autoReminders"
                        checked={systemConfig.autoReminders}
                        onCheckedChange={(checked) => setSystemConfig(prev => ({ ...prev, autoReminders: checked }))}
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <Label htmlFor="telemedicine">Allow Telemedicine</Label>
                        <p className="text-sm text-gray-600">Enable video consultations platform-wide</p>
                      </div>
                      <Switch
                        id="telemedicine"
                        checked={systemConfig.allowTelemedicine}
                        onCheckedChange={(checked) => setSystemConfig(prev => ({ ...prev, allowTelemedicine: checked }))}
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <Label htmlFor="maintenanceMode">Maintenance Mode</Label>
                        <p className="text-sm text-gray-600">Enable system maintenance mode</p>
                      </div>
                      <Switch
                        id="maintenanceMode"
                        checked={systemConfig.maintenanceMode}
                        onCheckedChange={(checked) => setSystemConfig(prev => ({ ...prev, maintenanceMode: checked }))}
                      />
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium text-gray-900">Department & Service Management</h3>
                    <Button onClick={addDepartment} variant="outline" size="sm">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Department
                    </Button>
                  </div>
                  
                  <div className="space-y-2">
                    {systemConfig.departments.map((dept) => (
                      <div key={dept.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <Switch
                            checked={dept.active}
                            onCheckedChange={(checked) => setSystemConfig(prev => ({
                              ...prev,
                              departments: prev.departments.map(d => 
                                d.id === dept.id ? { ...d, active: checked } : d
                              )
                            }))}
                          />
                          <span className={dept.active ? "text-gray-900" : "text-gray-500"}>{dept.name}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={() => removeDepartment(dept.id)}
                            className="text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Security & Access Control */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-gray-900">
                  <Shield className="h-5 w-5 mr-2" />
                  Security & Access Control
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <Label htmlFor="twoFactorAuth">Two-Factor Authentication</Label>
                        <p className="text-sm text-gray-600">Require 2FA for admin accounts</p>
                      </div>
                      <Switch
                        id="twoFactorAuth"
                        checked={security.twoFactorAuth}
                        onCheckedChange={(checked) => setSecurity(prev => ({ ...prev, twoFactorAuth: checked }))}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="adminSessionTimeout">Admin Session Timeout (minutes)</Label>
                      <Select
                        value={security.sessionTimeout}
                        onValueChange={(value) => setSecurity(prev => ({ ...prev, sessionTimeout: value }))}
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

                    <div className="space-y-4 p-4 border rounded-lg">
                      <h4 className="font-medium text-gray-900">Password Policy</h4>
                      <div className="space-y-3">
                        <div className="space-y-2">
                          <Label>Minimum Length</Label>
                          <Input
                            type="number"
                            value={security.passwordPolicy.minLength}
                            onChange={(e) => setSecurity(prev => ({
                              ...prev,
                              passwordPolicy: { ...prev.passwordPolicy, minLength: e.target.value }
                            }))}
                            className="w-20 border-gray-300"
                          />
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <Switch
                              checked={security.passwordPolicy.requireUppercase}
                              onCheckedChange={(checked) => setSecurity(prev => ({
                                ...prev,
                                passwordPolicy: { ...prev.passwordPolicy, requireUppercase: checked }
                              }))}
                            />
                            <Label>Require uppercase letters</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Switch
                              checked={security.passwordPolicy.requireNumbers}
                              onCheckedChange={(checked) => setSecurity(prev => ({
                                ...prev,
                                passwordPolicy: { ...prev.passwordPolicy, requireNumbers: checked }
                              }))}
                            />
                            <Label>Require numbers</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Switch
                              checked={security.passwordPolicy.requireSpecialChars}
                              onCheckedChange={(checked) => setSecurity(prev => ({
                                ...prev,
                                passwordPolicy: { ...prev.passwordPolicy, requireSpecialChars: checked }
                              }))}
                            />
                            <Label>Require special characters</Label>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium text-gray-900">IP Whitelist</h4>
                        <Button onClick={addIPAddress} variant="outline" size="sm">
                          <Plus className="h-4 w-4 mr-2" />
                          Add IP
                        </Button>
                      </div>
                      
                      <div className="space-y-2">
                        {security.ipWhitelist.map((ip) => (
                          <div key={ip.id} className="flex items-center space-x-2 p-2 border rounded">
                            <Input
                              placeholder="IP Address"
                              value={ip.ip}
                              onChange={(e) => setSecurity(prev => ({
                                ...prev,
                                ipWhitelist: prev.ipWhitelist.map(item => 
                                  item.id === ip.id ? { ...item, ip: e.target.value } : item
                                )
                              }))}
                              className="flex-1 border-gray-300 text-sm"
                            />
                            <Input
                              placeholder="Description"
                              value={ip.description}
                              onChange={(e) => setSecurity(prev => ({
                                ...prev,
                                ipWhitelist: prev.ipWhitelist.map(item => 
                                  item.id === ip.id ? { ...item, description: e.target.value } : item
                                )
                              }))}
                              className="flex-1 border-gray-300 text-sm"
                            />
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              onClick={() => removeIPAddress(ip.id)}
                              className="text-red-600 hover:bg-red-50 p-1"
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Data & Backup */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-gray-900">
                  <Database className="h-5 w-5 mr-2" />
                  Data & Backup
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <Label htmlFor="autoBackup">Automatic Backup</Label>
                        <p className="text-sm text-gray-600">Enable scheduled database backups</p>
                      </div>
                      <Switch
                        id="autoBackup"
                        checked={dataBackup.autoBackup}
                        onCheckedChange={(checked) => setDataBackup(prev => ({ ...prev, autoBackup: checked }))}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="backupFrequency">Backup Frequency</Label>
                      <Select
                        value={dataBackup.backupFrequency}
                        onValueChange={(value) => setDataBackup(prev => ({ ...prev, backupFrequency: value }))}
                      >
                        <SelectTrigger className="border-gray-300 focus:border-green-500 focus:ring-green-500">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="hourly">Hourly</SelectItem>
                          <SelectItem value="daily">Daily</SelectItem>
                          <SelectItem value="weekly">Weekly</SelectItem>
                          <SelectItem value="monthly">Monthly</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="retentionPeriod">Retention Period (days)</Label>
                      <Input
                        id="retentionPeriod"
                        type="number"
                        value={dataBackup.retentionPeriod}
                        onChange={(e) => setDataBackup(prev => ({ ...prev, retentionPeriod: e.target.value }))}
                        className="border-gray-300 focus:border-green-500 focus:ring-green-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <h4 className="font-medium text-gray-900 mb-2">Backup Status</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Last Backup:</span>
                          <span className="font-medium">{new Date(dataBackup.lastBackup).toLocaleDateString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Location:</span>
                          <span className="font-medium">{dataBackup.backupLocation}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Status:</span>
                          <Badge className="bg-green-100 text-green-800">Active</Badge>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" className="w-full mt-4">
                        <Database className="h-4 w-4 mr-2" />
                        Backup Now
                      </Button>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="dataRetention">Data Retention Policy</Label>
                      <Select
                        value={dataBackup.dataRetentionPolicy}
                        onValueChange={(value) => setDataBackup(prev => ({ ...prev, dataRetentionPolicy: value }))}
                      >
                        <SelectTrigger className="border-gray-300 focus:border-green-500 focus:ring-green-500">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1year">1 Year</SelectItem>
                          <SelectItem value="3years">3 Years</SelectItem>
                          <SelectItem value="5years">5 Years</SelectItem>
                          <SelectItem value="7years">7 Years</SelectItem>
                          <SelectItem value="indefinite">Indefinite</SelectItem>
                        </SelectContent>
                      </Select>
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
                    Save All Settings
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
