"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  QrCode,
  Scan,
  Clock,
  MapPin,
  Phone,
  User,
  TestTube,
  CheckCircle,
  AlertCircle,
  Calendar,
  FileText,
  Camera,
  Upload,
  ArrowLeft,
} from "lucide-react"
import Link from "next/link"
import { AIChatbot } from "@/components/ai-chatbot"
import { ThemeToggle } from "@/components/theme-toggle"

export default function LabVisitPage() {
  const [step, setStep] = useState<'scan' | 'verify' | 'register' | 'confirmation'>('scan')
  const [referralCode, setReferralCode] = useState("")
  const [referralData, setReferralData] = useState<any>(null)
  const [patientVerified, setPatientVerified] = useState(false)

  // Sample referral data (would come from scanning QR code or entering code)
  const sampleReferralData = {
    referralCode: "REF-12345678",
    patientInfo: {
      name: "John Doe",
      age: "35",
      gender: "Male",
      phone: "+1 234-567-8900",
      nationalId: "ID123456789",
    },
    clinicalInfo: {
      diagnosis: "Routine health checkup",
      urgency: "routine",
      symptoms: "Annual physical examination",
      requestingDoctor: "Dr. Sarah Johnson",
      doctorPhone: "+1 234-567-8901",
    },
    tests: [
      { id: "cbc", name: "Complete Blood Count (CBC)", category: "Hematology", fasting: false },
      { id: "lipid", name: "Lipid Panel", category: "Chemistry", fasting: true },
      { id: "hba1c", name: "Hemoglobin A1C", category: "Diabetes", fasting: false },
    ],
    labInfo: {
      name: "City Medical Laboratory",
      address: "123 Healthcare St, Medical District",
      phone: "+1 234-567-8900",
    },
    issuedDate: "2024-01-15T10:30:00Z",
    expiryDate: "2024-01-30T23:59:59Z",
  }

  const handleScanCode = () => {
    // Simulate QR code scanning
    setReferralData(sampleReferralData)
    setReferralCode(sampleReferralData.referralCode)
    setStep('verify')
  }

  const handleManualEntry = () => {
    if (referralCode.trim()) {
      // Simulate code verification
      if (referralCode === "REF-12345678") {
        setReferralData(sampleReferralData)
        setStep('verify')
      } else {
        alert("Invalid referral code. Please check and try again.")
      }
    }
  }

  const handleVerifyPatient = () => {
    // Simulate patient verification process
    setPatientVerified(true)
    setStep('register')
  }

  const handleRegisterForTests = () => {
    setStep('confirmation')
  }

  const renderScanStep = () => (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="flex items-center justify-center space-x-2">
            <QrCode className="h-6 w-6" />
            <span>Lab Referral Check-in</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center">
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Please scan your referral QR code or enter the referral code manually
            </p>
            
            <div className="bg-gray-100 dark:bg-gray-800 p-8 rounded-lg mb-6">
              <div className="w-32 h-32 border-4 border-dashed border-gray-300 dark:border-gray-600 rounded-lg mx-auto flex items-center justify-center mb-4">
                <Camera className="h-16 w-16 text-gray-400" />
              </div>
              <Button onClick={handleScanCode} className="bg-blue-600 hover:bg-blue-700 text-white">
                <Scan className="h-4 w-4 mr-2" />
                Scan QR Code
              </Button>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-gray-200 dark:border-gray-700" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-white dark:bg-gray-900 px-2 text-gray-500 dark:text-gray-400">OR</span>
              </div>
            </div>
            
            <div className="mt-6">
              <Label htmlFor="referralCode">Enter Referral Code</Label>
              <div className="flex space-x-2 mt-2">
                <Input
                  id="referralCode"
                  value={referralCode}
                  onChange={(e) => setReferralCode(e.target.value)}
                  placeholder="REF-XXXXXXXX"
                  className="font-mono"
                />
                <Button onClick={handleManualEntry} variant="outline">
                  Verify
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderVerifyStep = () => (
    <div className="max-w-4xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileText className="h-6 w-6" />
            <span>Verify Referral Information</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
              <span className="font-medium text-green-800 dark:text-green-200">
                Referral code verified successfully
              </span>
            </div>
            <p className="text-sm text-green-700 dark:text-green-300 mt-1">
              Code: {referralData?.referralCode}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Patient Information</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <User className="h-4 w-4 text-gray-400" />
                  <div>
                    <p className="font-medium">{referralData?.patientInfo.name}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {referralData?.patientInfo.age} years, {referralData?.patientInfo.gender}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-4 w-4 text-gray-400" />
                  <p className="text-sm">{referralData?.patientInfo.phone}</p>
                </div>
                <div className="flex items-center space-x-3">
                  <FileText className="h-4 w-4 text-gray-400" />
                  <p className="text-sm">ID: {referralData?.patientInfo.nationalId}</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Clinical Information</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Requesting Doctor</p>
                  <p className="font-medium">{referralData?.clinicalInfo.requestingDoctor}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Diagnosis</p>
                  <p className="font-medium">{referralData?.clinicalInfo.diagnosis}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Urgency</p>
                  <Badge className={referralData?.clinicalInfo.urgency === 'stat' 
                    ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                    : referralData?.clinicalInfo.urgency === 'urgent'
                    ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                    : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                  }>
                    {referralData?.clinicalInfo.urgency?.toUpperCase()}
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Requested Tests</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {referralData?.tests.map((test: any, index: number) => (
                <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3">
                      <TestTube className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-white">{test.name}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-300">{test.category}</p>
                      </div>
                    </div>
                    {test.fasting && (
                      <Badge variant="secondary" className="text-xs">
                        Fasting Required
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {referralData?.tests.some((test: any) => test.fasting) && (
              <div className="mt-4 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                <div className="flex items-start space-x-2">
                  <AlertCircle className="h-5 w-5 text-yellow-600 dark:text-yellow-400 mt-0.5" />
                  <div>
                    <p className="font-medium text-yellow-800 dark:text-yellow-200">Fasting Required</p>
                    <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
                      Some tests require fasting. Please confirm that you have fasted for at least 8-12 hours 
                      before blood collection for accurate results.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex justify-end space-x-4">
            <Button variant="outline" onClick={() => setStep('scan')}>
              Back to Scan
            </Button>
            <Button onClick={handleVerifyPatient} className="bg-green-600 hover:bg-green-700 text-white">
              Confirm & Proceed
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderRegisterStep = () => (
    <div className="max-w-4xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <User className="h-6 w-6" />
            <span>Patient Registration & Test Collection</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              <span className="font-medium text-blue-800 dark:text-blue-200">
                Patient verified successfully
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Collection Schedule</h3>
              <div className="space-y-4">
                <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                  <div className="flex items-center space-x-3 mb-3">
                    <Calendar className="h-5 w-5 text-green-600 dark:text-green-400" />
                    <div>
                      <p className="font-medium">Today's Collection</p>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        {new Date().toLocaleDateString('en-US', { 
                          weekday: 'long', 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Clock className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    <div>
                      <p className="font-medium">Estimated Time</p>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        15-20 minutes for all tests
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                  <h4 className="font-medium mb-3">Preparation Checklist</h4>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                      <span className="text-sm">Patient identification verified</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                      <span className="text-sm">Referral code validated</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                      <span className="text-sm">Test requirements reviewed</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Test Collection Details</h3>
              <div className="space-y-3">
                {referralData?.tests.map((test: any, index: number) => (
                  <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg p-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-medium text-sm">{test.name}</h4>
                        <p className="text-xs text-gray-600 dark:text-gray-300">{test.category}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        {test.fasting && (
                          <Badge variant="outline" className="text-xs">Fasting</Badge>
                        )}
                        <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 text-xs">
                          Ready
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <h4 className="font-medium mb-2">Collection Notes</h4>
                <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                  <li>• Blood samples will be collected via venipuncture</li>
                  <li>• Please remain seated after collection</li>
                  <li>• Results will be available in 24-48 hours</li>
                  <li>• Notification will be sent to referring doctor</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  By proceeding, you consent to the collection of samples for the requested tests.
                </p>
              </div>
              <div className="flex space-x-4">
                <Button variant="outline" onClick={() => setStep('verify')}>
                  Back
                </Button>
                <Button onClick={handleRegisterForTests} className="bg-green-600 hover:bg-green-700 text-white">
                  Proceed to Collection
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderConfirmationStep = () => (
    <div className="max-w-3xl mx-auto">
      <Card>
        <CardHeader className="text-center">
          <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-400" />
          </div>
          <CardTitle>Registration Complete!</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center">
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              You have been successfully registered for your lab tests. Please proceed to the collection area.
            </p>
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
            <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-4">Collection Information</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-blue-700 dark:text-blue-300">Patient ID:</span>
                <span className="font-mono font-medium">PAT-{Date.now().toString().slice(-6)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-700 dark:text-blue-300">Queue Number:</span>
                <span className="font-mono font-medium text-xl">A{Math.floor(Math.random() * 50) + 1}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-700 dark:text-blue-300">Estimated Wait:</span>
                <span className="font-medium">5-10 minutes</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium mb-3">Tests Scheduled</h4>
              <div className="space-y-2">
                {referralData?.tests.map((test: any, index: number) => (
                  <div key={index} className="flex items-center space-x-2">
                    <TestTube className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    <span className="text-sm">{test.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-medium mb-3">Next Steps</h4>
              <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                <p>1. Wait for your queue number to be called</p>
                <p>2. Proceed to the collection room</p>
                <p>3. Samples will be collected by our phlebotomist</p>
                <p>4. Results will be sent to your referring doctor</p>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
            <div className="flex items-start space-x-2">
              <AlertCircle className="h-5 w-5 text-yellow-600 dark:text-yellow-400 mt-0.5" />
              <div>
                <p className="font-medium text-yellow-800 dark:text-yellow-200">Important</p>
                <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
                  Please stay hydrated and inform the staff if you feel dizzy or unwell during collection.
                </p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Button 
              onClick={() => {
                setStep('scan')
                setReferralData(null)
                setReferralCode("")
                setPatientVerified(false)
              }}
              variant="outline"
              className="mr-4"
            >
              Register Another Patient
            </Button>
            <Link href="/">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                Back to Home
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back to Home
              </Link>
              <div className="h-6 w-px bg-gray-300 dark:bg-gray-600" />
              <h1 className="text-xl font-semibold text-gray-900 dark:text-white">Lab Visit Registration</h1>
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
              { key: 'scan', label: 'Scan Referral', icon: QrCode },
              { key: 'verify', label: 'Verify Info', icon: CheckCircle },
              { key: 'register', label: 'Register', icon: User },
              { key: 'confirmation', label: 'Complete', icon: TestTube },
            ].map((stepInfo, index) => (
              <div key={stepInfo.key} className="flex items-center">
                <div className={`flex items-center space-x-2 ${
                  step === stepInfo.key 
                    ? 'text-blue-600 dark:text-blue-400' 
                    : ['verify', 'register', 'confirmation'].includes(step) && index < ['scan', 'verify', 'register', 'confirmation'].indexOf(step)
                    ? 'text-green-600 dark:text-green-400'
                    : 'text-gray-400 dark:text-gray-600'
                }`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    step === stepInfo.key
                      ? 'bg-blue-100 dark:bg-blue-900'
                      : ['verify', 'register', 'confirmation'].includes(step) && index < ['scan', 'verify', 'register', 'confirmation'].indexOf(step)
                      ? 'bg-green-100 dark:bg-green-900'
                      : 'bg-gray-100 dark:bg-gray-800'
                  }`}>
                    <stepInfo.icon className="h-4 w-4" />
                  </div>
                  <span className="font-medium">{stepInfo.label}</span>
                </div>
                {index < 3 && (
                  <div className={`w-8 h-px mx-4 ${
                    ['verify', 'register', 'confirmation'].includes(step) && index < ['scan', 'verify', 'register', 'confirmation'].indexOf(step)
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
        {step === 'scan' && renderScanStep()}
        {step === 'verify' && renderVerifyStep()}
        {step === 'register' && renderRegisterStep()}
        {step === 'confirmation' && renderConfirmationStep()}
      </div>

      <AIChatbot context="lab" />
    </div>
  )
}
