"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import {
  ArrowLeft,
  Shield,
  CreditCard,
  Calendar,
  Clock,
  User,
  CheckCircle,
  AlertCircle,
  ExternalLink,
} from "lucide-react"

// Mock Stripe integration for demonstration
const processPayment = async (paymentData: any) => {
  // Simulate payment processing delay
  await new Promise(resolve => setTimeout(resolve, 2000))
  
  // Simulate success (in production, this would involve actual Stripe API)
  return {
    success: true,
    transactionId: `txn_${Math.random().toString(36).substring(2, 15)}`,
    timestamp: new Date().toISOString(),
  }
}

export default function AppointmentPaymentPage() {
  const searchParams = useSearchParams()
  const [appointmentData, setAppointmentData] = useState<any>(null)
  const [processing, setProcessing] = useState(false)
  const [paymentComplete, setPaymentComplete] = useState(false)
  const [paymentResult, setPaymentResult] = useState<any>(null)

  // Card details state
  const [cardNumber, setCardNumber] = useState("")
  const [expiryDate, setExpiryDate] = useState("")
  const [cvv, setCvv] = useState("")
  const [cardholderName, setCardholderName] = useState("")
  const [billingZip, setBillingZip] = useState("")
  const [saveCard, setSaveCard] = useState(false)

  // Get appointment data from session storage
  useEffect(() => {
    const pendingAppointment = sessionStorage.getItem("pendingAppointment")
    if (pendingAppointment) {
      setAppointmentData(JSON.parse(pendingAppointment))
    }
  }, [])

  const amount = parseFloat(searchParams.get("amount") || "0")
  const doctorName = searchParams.get("doctor") || ""

  const handlePayment = async () => {
    if (!appointmentData || !cardNumber || !expiryDate || !cvv || !cardholderName) {
      alert("Please fill in all payment details")
      return
    }

    setProcessing(true)

    try {
      const paymentData = {
        amount,
        cardNumber,
        expiryDate,
        cvv,
        cardholderName,
        billingZip,
        appointmentData,
      }

      const result = await processPayment(paymentData)
      
      if (result.success) {
        // Generate Google Meet link
        const meetId = Math.random().toString(36).substring(2, 15)
        const meetLink = `https://meet.google.com/${meetId}`

        // Create final appointment object
        const completedAppointment = {
          ...appointmentData,
          id: `apt_${Math.random().toString(36).substring(2, 15)}`,
          status: "confirmed",
          paymentId: result.transactionId,
          meetLink,
          bookedAt: result.timestamp,
        }

        // Store appointment in localStorage
        const existingAppointments = JSON.parse(localStorage.getItem("appointments") || "[]")
        existingAppointments.push(completedAppointment)
        localStorage.setItem("appointments", JSON.stringify(existingAppointments))

        // Clear pending appointment
        sessionStorage.removeItem("pendingAppointment")

        setPaymentResult({ ...result, meetLink })
        setPaymentComplete(true)

        // Send notifications (mock)
        const notifications = {
          patient: {
            email: "Appointment confirmed! You'll receive the Google Meet link 30 minutes before your scheduled time.",
            sms: "Appointment booked successfully with " + appointmentData.doctorName,
          },
          doctor: {
            email: "New appointment booked by patient",
            notification: "New paid consultation scheduled",
          }
        }
        
        console.log("Notifications sent:", notifications)
      }
    } catch (error) {
      alert("Payment failed. Please try again.")
      console.error("Payment error:", error)
    } finally {
      setProcessing(false)
    }
  }

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\D/g, "")
    const formatted = cleaned.replace(/(\d{4})(?=\d)/g, "$1 ")
    return formatted.substring(0, 19)
  }

  if (paymentComplete && paymentResult) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-2xl mx-4">
          <CardContent className="p-8 text-center">
            <div className="mb-6">
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Payment Successful!</h1>
              <p className="text-gray-600">Your appointment has been confirmed and booked.</p>
            </div>

            <div className="space-y-4 mb-8">
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <h3 className="font-semibold text-green-900 mb-2">Appointment Details</h3>
                <div className="text-sm text-green-800 space-y-1">
                  <p><strong>Doctor:</strong> {appointmentData?.doctorName}</p>
                  <p><strong>Date:</strong> {appointmentData?.date}</p>
                  <p><strong>Time:</strong> {appointmentData?.time}</p>
                  <p><strong>Amount Paid:</strong> ${appointmentData?.fee}</p>
                  <p><strong>Transaction ID:</strong> {paymentResult.transactionId}</p>
                </div>
              </div>

              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-center mb-2">
                  <ExternalLink className="h-5 w-5 text-blue-600 mr-2" />
                  <h3 className="font-semibold text-blue-900">Google Meet Link</h3>
                </div>
                <p className="text-sm text-blue-800 mb-2">
                  Your Google Meet link has been generated and will be sent to you via email and SMS 30 minutes before your appointment.
                </p>
                <div className="bg-white p-2 rounded border text-sm font-mono text-gray-700 break-all">
                  {paymentResult.meetLink}
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/patient/appointments">
                <Button className="w-full sm:w-auto">View My Appointments</Button>
              </Link>
              <Link href="/patient/dashboard">
                <Button variant="outline" className="w-full sm:w-auto">Back to Dashboard</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!appointmentData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md mx-4">
          <CardContent className="p-8 text-center">
            <AlertCircle className="h-12 w-12 text-orange-500 mx-auto mb-4" />
            <h1 className="text-xl font-semibold text-gray-900 mb-2">No Appointment Data</h1>
            <p className="text-gray-600 mb-4">Please go back and book an appointment first.</p>
            <Link href="/patient/appointments/book">
              <Button>Book Appointment</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link href="/patient/appointments/book" className="mr-4">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="h-5 w-5" />
                </Button>
              </Link>
              <h1 className="text-2xl font-bold text-gray-900">Complete Payment</h1>
            </div>
            <div className="flex items-center">
              <Shield className="h-5 w-5 text-green-600 mr-2" />
              <span className="text-sm text-gray-600">Secure Payment</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Payment Form */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CreditCard className="h-5 w-5 mr-2" />
                  Payment Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Card Number */}
                <div className="space-y-2">
                  <Label>Card Number *</Label>
                  <Input
                    placeholder="1234 5678 9012 3456"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                    maxLength={19}
                  />
                </div>

                {/* Expiry and CVV */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Expiry Date *</Label>
                    <Input
                      placeholder="MM/YY"
                      value={expiryDate}
                      onChange={(e) => {
                        const value = e.target.value.replace(/\D/g, "")
                        const formatted = value.replace(/(\d{2})(?=\d)/, "$1/")
                        setExpiryDate(formatted.substring(0, 5))
                      }}
                      maxLength={5}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>CVV *</Label>
                    <Input
                      placeholder="123"
                      value={cvv}
                      onChange={(e) => setCvv(e.target.value.replace(/\D/g, "").substring(0, 4))}
                      maxLength={4}
                      type="password"
                    />
                  </div>
                </div>

                {/* Cardholder Name */}
                <div className="space-y-2">
                  <Label>Cardholder Name *</Label>
                  <Input
                    placeholder="John Doe"
                    value={cardholderName}
                    onChange={(e) => setCardholderName(e.target.value)}
                  />
                </div>

                {/* Billing ZIP */}
                <div className="space-y-2">
                  <Label>Billing ZIP Code</Label>
                  <Input
                    placeholder="12345"
                    value={billingZip}
                    onChange={(e) => setBillingZip(e.target.value.replace(/\D/g, "").substring(0, 5))}
                    maxLength={5}
                  />
                </div>

                {/* Save Card */}
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="saveCard"
                    checked={saveCard}
                    onCheckedChange={(checked) => setSaveCard(checked as boolean)}
                  />
                  <Label htmlFor="saveCard" className="text-sm">Save card for future appointments</Label>
                </div>

                {/* Payment Button */}
                <Button
                  onClick={handlePayment}
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-3"
                  disabled={processing || !cardNumber || !expiryDate || !cvv || !cardholderName}
                >
                  {processing ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Processing...
                    </>
                  ) : (
                    `Pay $${amount} - Confirm Appointment`
                  )}
                </Button>

                {/* Security Notice */}
                <div className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center text-sm text-gray-600">
                    <Shield className="h-4 w-4 mr-2 text-green-600" />
                    Your payment information is encrypted and secure. We use industry-standard SSL encryption.
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Appointment Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <User className="h-8 w-8 text-gray-400" />
                  <div>
                    <h3 className="font-semibold text-gray-900">{appointmentData.doctorName}</h3>
                    <p className="text-green-600">{appointmentData.specialty}</p>
                  </div>
                </div>

                <div className="space-y-2 pt-4 border-t">
                  <div className="flex items-center text-sm">
                    <Calendar className="h-4 w-4 mr-2 text-gray-400" />
                    <span className="text-gray-600">Date:</span>
                    <span className="ml-auto font-medium">{appointmentData.date}</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Clock className="h-4 w-4 mr-2 text-gray-400" />
                    <span className="text-gray-600">Time:</span>
                    <span className="ml-auto font-medium">{appointmentData.time}</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <ExternalLink className="h-4 w-4 mr-2 text-gray-400" />
                    <span className="text-gray-600">Type:</span>
                    <span className="ml-auto">
                      <Badge variant="outline">Google Meet</Badge>
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <div className="flex items-center justify-between text-lg font-semibold">
                    <span>Total Amount</span>
                    <span className="text-green-600">${appointmentData.fee}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Payment required to confirm appointment</p>
                </div>

                {/* What happens next */}
                <div className="pt-4 border-t">
                  <h4 className="font-medium text-gray-900 mb-2">What happens next?</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Instant confirmation via email and SMS</li>
                    <li>• Google Meet link sent 30 minutes before</li>
                    <li>• Doctor will review your symptoms</li>
                    <li>• Prescription sent digitally if needed</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
