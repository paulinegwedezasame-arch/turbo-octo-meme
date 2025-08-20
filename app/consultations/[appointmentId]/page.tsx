"use client"

import { useState, useEffect, useRef } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import {
  ArrowLeft,
  Send,
  Paperclip,
  Image as ImageIcon,
  FileText,
  Download,
  Clock,
  User,
  Stethoscope,
  AlertCircle,
  CheckCircle,
  ExternalLink,
  Pill,
  TestTube,
  Calendar,
} from "lucide-react"
import { format } from "date-fns"

interface Message {
  id: string
  senderId: string
  senderName: string
  senderRole: "patient" | "doctor"
  content: string
  timestamp: Date
  type: "text" | "image" | "file" | "prescription" | "lab_request"
  attachments?: {
    id: string
    name: string
    url: string
    type: string
  }[]
}

interface Prescription {
  id: string
  medication: string
  dosage: string
  frequency: string
  duration: string
  instructions: string
}

interface LabRequest {
  id: string
  testName: string
  instructions: string
  priority: "routine" | "urgent"
}

export default function ConsultationChatPage() {
  const params = useParams()
  const appointmentId = params.appointmentId as string
  
  const [appointment, setAppointment] = useState<any>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [sessionActive, setSessionActive] = useState(false)
  const [sessionEnded, setSessionEnded] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  
  // Mock user (in production, get from auth)
  const currentUser = {
    id: "patient_123",
    name: "John Doe",
    role: "patient" as const,
  }

  // Check if session is active based on appointment time
  useEffect(() => {
    // Get appointment from localStorage
    const appointments = JSON.parse(localStorage.getItem("appointments") || "[]")
    const foundAppointment = appointments.find((apt: any) => apt.id === appointmentId)
    
    if (foundAppointment) {
      setAppointment(foundAppointment)
      
      // Check if current time is within 30 minutes of appointment time
      // For demo purposes, we'll make it always active
      setSessionActive(true)
      
      // Load existing messages
      const savedMessages = localStorage.getItem(`chat_${appointmentId}`)
      if (savedMessages) {
        setMessages(JSON.parse(savedMessages))
      } else {
        // Initialize with welcome message from doctor
        const welcomeMessage: Message = {
          id: "welcome",
          senderId: foundAppointment.doctorId,
          senderName: foundAppointment.doctorName,
          senderRole: "doctor",
          content: `Hello! I'm ${foundAppointment.doctorName}. Thank you for booking this consultation. I've reviewed your symptoms: "${foundAppointment.symptoms}". How can I help you today?`,
          timestamp: new Date(),
          type: "text",
        }
        setMessages([welcomeMessage])
      }
    }
  }, [appointmentId])

  // Save messages to localStorage
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem(`chat_${appointmentId}`, JSON.stringify(messages))
    }
  }, [messages, appointmentId])

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const sendMessage = () => {
    if (!newMessage.trim() || !appointment) return

    const message: Message = {
      id: `msg_${Date.now()}`,
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderRole: currentUser.role,
      content: newMessage,
      timestamp: new Date(),
      type: "text",
    }

    setMessages(prev => [...prev, message])
    setNewMessage("")

    // Simulate doctor response (in production, this would be real-time)
    if (currentUser.role === "patient") {
      setTimeout(() => {
        simulateDoctorResponse(newMessage)
      }, 1000 + Math.random() * 2000)
    }
  }

  const simulateDoctorResponse = (patientMessage: string) => {
    setIsTyping(true)
    
    setTimeout(() => {
      let response = ""
      const lowerMessage = patientMessage.toLowerCase()
      
      if (lowerMessage.includes("pain") || lowerMessage.includes("hurt")) {
        response = "I understand you're experiencing pain. Can you describe the intensity on a scale of 1-10 and when it started? I may need to prescribe some medication to help manage this."
      } else if (lowerMessage.includes("fever") || lowerMessage.includes("temperature")) {
        response = "Fever can indicate an infection. Have you been monitoring your temperature? I'd recommend getting some blood work done to check for any underlying issues."
      } else if (lowerMessage.includes("thank") || lowerMessage.includes("thanks")) {
        response = "You're welcome! Is there anything else you'd like to discuss about your symptoms or treatment?"
      } else if (lowerMessage.includes("prescription") || lowerMessage.includes("medication")) {
        response = "I'll prepare a prescription for you. Let me send that through our system now."
        setTimeout(() => sendPrescription(), 2000)
      } else if (lowerMessage.includes("lab") || lowerMessage.includes("test")) {
        response = "Yes, I think we should run some tests to get a better understanding. I'll send you a lab request."
        setTimeout(() => sendLabRequest(), 2000)
      } else {
        response = "I see. Based on what you've told me and your initial symptoms, I'd recommend we monitor this closely. Are there any other concerns you'd like to discuss?"
      }

      const doctorMessage: Message = {
        id: `doc_${Date.now()}`,
        senderId: appointment.doctorId,
        senderName: appointment.doctorName,
        senderRole: "doctor",
        content: response,
        timestamp: new Date(),
        type: "text",
      }

      setMessages(prev => [...prev, doctorMessage])
      setIsTyping(false)
    }, 2000)
  }

  const sendPrescription = () => {
    const prescription: Prescription = {
      id: `rx_${Date.now()}`,
      medication: "Ibuprofen 400mg",
      dosage: "400mg",
      frequency: "Every 6-8 hours as needed",
      duration: "5-7 days",
      instructions: "Take with food to prevent stomach upset. Do not exceed 3 doses in 24 hours.",
    }

    const prescriptionMessage: Message = {
      id: `presc_${Date.now()}`,
      senderId: appointment.doctorId,
      senderName: appointment.doctorName,
      senderRole: "doctor",
      content: `I've prepared a prescription for you: ${prescription.medication}. Please follow the instructions carefully.`,
      timestamp: new Date(),
      type: "prescription",
      attachments: [{
        id: prescription.id,
        name: `Prescription - ${prescription.medication}`,
        url: "#",
        type: "prescription",
      }]
    }

    setMessages(prev => [...prev, prescriptionMessage])

    // Store prescription separately
    const prescriptions = JSON.parse(localStorage.getItem("prescriptions") || "[]")
    prescriptions.push({
      ...prescription,
      appointmentId,
      doctorName: appointment.doctorName,
      patientName: currentUser.name,
      issuedAt: new Date().toISOString(),
      status: "active",
    })
    localStorage.setItem("prescriptions", JSON.stringify(prescriptions))
  }

  const sendLabRequest = () => {
    const labRequest: LabRequest = {
      id: `lab_${Date.now()}`,
      testName: "Complete Blood Count (CBC)",
      instructions: "Fasting not required. Please visit any of our partner labs within 7 days.",
      priority: "routine",
    }

    const labMessage: Message = {
      id: `lab_${Date.now()}`,
      senderId: appointment.doctorId,
      senderName: appointment.doctorName,
      senderRole: "doctor",
      content: `I've requested a ${labRequest.testName} for you. ${labRequest.instructions}`,
      timestamp: new Date(),
      type: "lab_request",
      attachments: [{
        id: labRequest.id,
        name: `Lab Request - ${labRequest.testName}`,
        url: "#",
        type: "lab_request",
      }]
    }

    setMessages(prev => [...prev, labMessage])

    // Store lab request separately
    const labRequests = JSON.parse(localStorage.getItem("labRequests") || "[]")
    labRequests.push({
      ...labRequest,
      appointmentId,
      doctorName: appointment.doctorName,
      patientName: currentUser.name,
      requestedAt: new Date().toISOString(),
      status: "pending",
    })
    localStorage.setItem("labRequests", JSON.stringify(labRequests))
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const endSession = () => {
    setSessionEnded(true)
    
    // Archive the chat
    const archivedChats = JSON.parse(localStorage.getItem("archivedChats") || "[]")
    archivedChats.push({
      appointmentId,
      appointment,
      messages,
      endedAt: new Date().toISOString(),
    })
    localStorage.setItem("archivedChats", JSON.stringify(archivedChats))
  }

  if (!appointment) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md mx-4">
          <CardContent className="p-8 text-center">
            <AlertCircle className="h-12 w-12 text-orange-500 mx-auto mb-4" />
            <h1 className="text-xl font-semibold text-gray-900 mb-2">Appointment Not Found</h1>
            <p className="text-gray-600 mb-4">This consultation session doesn't exist or has expired.</p>
            <Link href="/patient/appointments">
              <Button>View My Appointments</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!sessionActive) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md mx-4">
          <CardContent className="p-8 text-center">
            <Clock className="h-12 w-12 text-blue-500 mx-auto mb-4" />
            <h1 className="text-xl font-semibold text-gray-900 mb-2">Session Not Active</h1>
            <p className="text-gray-600 mb-4">Your consultation chat will be available 30 minutes before your scheduled appointment time.</p>
            <div className="space-y-2 text-sm text-gray-600">
              <p><strong>Appointment:</strong> {appointment.date} at {appointment.time}</p>
              <p><strong>Doctor:</strong> {appointment.doctorName}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (sessionEnded) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-2xl mx-4">
          <CardContent className="p-8 text-center">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Consultation Complete</h1>
            <p className="text-gray-600 mb-6">Thank you for using our consultation service. Your chat has been archived for your records.</p>
            
            <div className="space-y-4 mb-8">
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <h3 className="font-semibold text-green-900 mb-2">What's Next?</h3>
                <ul className="text-sm text-green-800 space-y-1 text-left">
                  <li>• Any prescriptions have been sent to your preferred pharmacy</li>
                  <li>• Lab requests are available in your account</li>
                  <li>• Follow-up instructions have been noted in your medical records</li>
                  <li>• You can access this chat in your consultation history</li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/patient/appointments">
                <Button>View Appointments</Button>
              </Link>
              <Link href="/patient/prescription">
                <Button variant="outline">View Prescriptions</Button>
              </Link>
              <Link href="/patient/dashboard">
                <Button variant="outline">Back to Dashboard</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link href="/patient/appointments" className="mr-4">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="h-5 w-5" />
                </Button>
              </Link>
              <div className="flex items-center space-x-3">
                <Avatar className="w-10 h-10">
                  <AvatarImage src="/placeholder.svg" />
                  <AvatarFallback className="bg-green-100 text-green-600">
                    {appointment.doctorName.split(" ").map((n: string) => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h1 className="text-lg font-semibold text-gray-900">{appointment.doctorName}</h1>
                  <p className="text-sm text-green-600">{appointment.specialty}</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Badge className="bg-green-100 text-green-800 border-green-200">
                <Clock className="h-3 w-3 mr-1" />
                Session Active
              </Badge>
              <Button
                onClick={endSession}
                variant="outline"
                size="sm"
                className="text-red-600 hover:text-red-700 border-red-200"
              >
                End Session
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Chat Area */}
          <div className="lg:col-span-3">
            <Card className="h-[calc(100vh-200px)] flex flex-col">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center justify-between">
                  <span>Private Consultation Chat</span>
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="h-4 w-4 mr-1" />
                    {appointment.date} • {appointment.time}
                  </div>
                </CardTitle>
              </CardHeader>
              
              {/* Messages */}
              <CardContent className="flex-1 overflow-y-auto space-y-4 px-6">
                {messages.map((message) => (
                  <div key={message.id} className={`flex ${message.senderRole === currentUser.role ? "justify-end" : "justify-start"}`}>
                    <div className={`max-w-xs lg:max-w-md ${message.senderRole === currentUser.role ? "bg-green-600 text-white" : "bg-gray-100 text-gray-900"} rounded-lg p-3`}>
                      <div className="flex items-center mb-1">
                        {message.senderRole === "doctor" && <Stethoscope className="h-3 w-3 mr-1" />}
                        {message.senderRole === "patient" && <User className="h-3 w-3 mr-1" />}
                        <span className="text-xs font-medium">{message.senderName}</span>
                      </div>
                      
                      <p className="text-sm">{message.content}</p>
                      
                      {/* Attachments */}
                      {message.attachments && message.attachments.map((attachment) => (
                        <div key={attachment.id} className="mt-2 p-2 bg-white bg-opacity-20 rounded border">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              {attachment.type === "prescription" && <Pill className="h-4 w-4 mr-2" />}
                              {attachment.type === "lab_request" && <TestTube className="h-4 w-4 mr-2" />}
                              <span className="text-xs font-medium">{attachment.name}</span>
                            </div>
                            <Button size="sm" variant="ghost" className="h-6 w-6 p-0 text-white hover:bg-white hover:bg-opacity-20">
                              <Download className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      ))}
                      
                      <div className="text-xs opacity-75 mt-1">
                        {format(message.timestamp, "HH:mm")}
                      </div>
                    </div>
                  </div>
                ))}
                
                {/* Typing Indicator */}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-gray-100 rounded-lg p-3 max-w-xs">
                      <div className="flex items-center space-x-1">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                        </div>
                        <span className="text-xs text-gray-500 ml-2">{appointment.doctorName} is typing...</span>
                      </div>
                    </div>
                  </div>
                )}
                
                <div ref={messagesEndRef} />
              </CardContent>
              
              {/* Message Input */}
              <div className="p-4 border-t">
                <div className="flex items-end space-x-2">
                  <div className="flex-1">
                    <Textarea
                      placeholder="Type your message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      rows={2}
                      className="resize-none"
                    />
                  </div>
                  <div className="flex flex-col space-y-1">
                    <Button size="sm" variant="outline" className="h-8 w-8 p-0">
                      <Paperclip className="h-4 w-4" />
                    </Button>
                    <Button 
                      onClick={sendMessage}
                      disabled={!newMessage.trim()}
                      size="sm" 
                      className="h-8 w-8 p-0 bg-green-600 hover:bg-green-700"
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Appointment Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-sm">
                  <p><strong>Date:</strong> {appointment.date}</p>
                  <p><strong>Time:</strong> {appointment.time}</p>
                  <p><strong>Type:</strong> Video Consultation</p>
                  <p><strong>Reason:</strong> {appointment.reason}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Google Meet</CardTitle>
              </CardHeader>
              <CardContent>
                <Button 
                  className="w-full" 
                  onClick={() => window.open(appointment.meetLink, "_blank")}
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Join Video Call
                </Button>
                <p className="text-xs text-gray-500 mt-2">Backup option if needed during consultation</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <FileText className="h-4 w-4 mr-2" />
                  View Medical History
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <TestTube className="h-4 w-4 mr-2" />
                  Previous Lab Results
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <Pill className="h-4 w-4 mr-2" />
                  Current Medications
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
