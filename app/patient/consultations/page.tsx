"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Video,
  Phone,
  MessageCircle,
  Search,
  Plus,
  Send,
  Paperclip,
  Smile,
  MoreVertical,
  Bell,
  Settings,
  FileText,
  Image,
  File,
  X,
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { AIChatbot } from "@/components/ai-chatbot"
import { ThemeToggle } from "@/components/theme-toggle"
import { SmartBackButton } from "@/components/navigation/smart-back-button"

export default function ConsultationsPage() {
  const [activeTab, setActiveTab] = useState("inbox")
  const [selectedChat, setSelectedChat] = useState<number | null>(0)
  const [message, setMessage] = useState("")
  const [attachedFiles, setAttachedFiles] = useState<File[]>([])
  const [showAIChat, setShowAIChat] = useState(false)
  const [aiMessages, setAiMessages] = useState([
    {
      id: 1,
      sender: "ai",
      content: "Hi! I'm your AI assistant for medical consultations. I can help with symptom analysis, medical history management, and consultation preparation. How can I assist you today?",
      timestamp: "now",
    },
  ])
  const [isTyping, setIsTyping] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  // Sample consultation data - for doctors, show patients available online
  const consultations = [
    {
      id: 0,
      patientName: "Nexus AI",
      patientAge: null,
      lastMessage: "Hi! I'm your AI assistant for medical consultations. I can help with symptom analysis, medical history management, and consultation preparation. How can I assist you today?",
      timestamp: "online",
      status: "online",
      unreadCount: 0,
      consultationType: "ai-assistant",
      avatar: "/placeholder.svg?height=40&width=40&text=AI",
      condition: "AI Medical Assistant",
      isAI: true,
    },
    {
      id: 1,
      patientName: "Sarah Johnson",
      patientAge: 34,
      lastMessage: "Thank you for the consultation, Doctor. I feel much better now.",
      timestamp: "2 min ago",
      status: "online",
      unreadCount: 0,
      consultationType: "follow-up",
      avatar: "/placeholder.svg?height=40&width=40&text=SJ",
      condition: "Hypertension Follow-up",
    },
    {
      id: 2,
      patientName: "Michael Chen",
      patientAge: 28,
      lastMessage: "I'm experiencing some chest pain. Can we schedule a video call?",
      timestamp: "15 min ago",
      status: "online",
      unreadCount: 2,
      consultationType: "urgent",
      avatar: "/placeholder.svg?height=40&width=40&text=MC",
      condition: "Chest Pain",
    },
    {
      id: 3,
      patientName: "Emily Rodriguez",
      patientAge: 42,
      lastMessage: "The medication is working well. No side effects so far.",
      timestamp: "1 hour ago",
      status: "offline",
      unreadCount: 0,
      consultationType: "medication-review",
      avatar: "/placeholder.svg?height=40&width=40&text=ER",
      condition: "Diabetes Management",
    },
    {
      id: 4,
      patientName: "David Wilson",
      patientAge: 55,
      lastMessage: "When should I come for the next check-up?",
      timestamp: "3 hours ago",
      status: "online",
      unreadCount: 1,
      consultationType: "routine",
      avatar: "/placeholder.svg?height=40&width=40&text=DW",
      condition: "Routine Check-up",
    },
  ]

  const callHistory = [
    {
      id: 1,
      patientName: "Sarah Johnson",
      duration: "25 min",
      timestamp: "Today, 2:30 PM",
      type: "video",
      status: "completed",
      avatar: "/placeholder.svg?height=40&width=40&text=SJ",
    },
    {
      id: 2,
      patientName: "Michael Chen",
      duration: "18 min",
      timestamp: "Yesterday, 4:15 PM",
      type: "video",
      status: "completed",
      avatar: "/placeholder.svg?height=40&width=40&text=MC",
    },
    {
      id: 3,
      patientName: "Emily Rodriguez",
      duration: "12 min",
      timestamp: "Yesterday, 10:00 AM",
      type: "phone",
      status: "missed",
      avatar: "/placeholder.svg?height=40&width=40&text=ER",
    },
  ]

  const onlinePatients = consultations.filter((c) => c.status === "online")

  const messages = [
    {
      id: 1,
      sender: "patient",
      content: "Hello Doctor, I've been taking the medication as prescribed.",
      timestamp: "10:30 AM",
    },
    {
      id: 2,
      sender: "doctor",
      content: "That's great to hear! How are you feeling overall? Any side effects?",
      timestamp: "10:32 AM",
    },
    {
      id: 3,
      sender: "patient",
      content: "I feel much better. No side effects so far. The chest pain has reduced significantly.",
      timestamp: "10:35 AM",
    },
    {
      id: 4,
      sender: "doctor",
      content: "Excellent! Continue with the current dosage. Let's schedule a follow-up in 2 weeks.",
      timestamp: "10:37 AM",
    },
    {
      id: 5,
      sender: "patient",
      content: "Thank you for the consultation, Doctor. I feel much better now.",
      timestamp: "10:40 AM",
    },
  ]

  const handleSendMessage = () => {
    if (message.trim() || attachedFiles.length > 0) {
      const selectedConsultation = consultations.find((c) => c.id === selectedChat)
      
      if (selectedConsultation?.isAI) {
        // Handle AI chat
        const userMessage = {
          id: Date.now(),
          sender: "doctor",
          content: message,
          attachments: attachedFiles.map(file => ({ name: file.name, size: file.size, type: file.type })),
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        }
        
        setAiMessages(prev => [...prev, userMessage])
        setMessage("")
        setAttachedFiles([])
        setIsTyping(true)
        
        // Simulate AI response
        setTimeout(() => {
          const aiResponse = {
            id: Date.now() + 1,
            sender: "ai",
            content: generateAIResponse(message),
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          }
          setAiMessages(prev => [...prev, aiResponse])
          setIsTyping(false)
        }, 1500)
      } else {
        console.log("Sending message:", message, "with files:", attachedFiles)
        setMessage("")
        setAttachedFiles([])
      }
    }
  }
  
  const generateAIResponse = (userInput: string) => {
    const input = userInput.toLowerCase()
    
    if (input.includes("symptom") || input.includes("pain") || input.includes("feel")) {
      return "I understand you're discussing symptoms. While I can provide general information, please remember that a proper medical consultation with your doctor is essential for accurate diagnosis. Can you describe the symptoms in more detail? This will help prepare for consultations."
    }
    if (input.includes("appointment") || input.includes("schedule")) {
      return "I can help you prepare for appointments. Would you like me to help you organize patient symptoms, medical history, or current medications to discuss during consultations?"
    }
    if (input.includes("prescription") || input.includes("medication")) {
      return "For prescription-related queries during consultation, I can help you understand medication instructions, potential side effects, or drug interactions. What specific medication information do you need?"
    }
    if (input.includes("diagnosis") || input.includes("treatment")) {
      return "I can help with general diagnostic considerations and treatment options. However, final diagnosis and treatment decisions should always be based on thorough clinical evaluation. What condition are you considering?"
    }
    
    const responses = [
      "I'm here to assist with your medical consultations. Could you please provide more details so I can help you better?",
      "That's an excellent question. Based on what you've shared, I can provide some general guidance. For specific medical decisions, please rely on your clinical expertise.",
      "I understand your concern. Let me provide some information that might help with your consultation approach.",
      "Thank you for reaching out. I'm here to support you with medical information and consultation guidance. What specific aspect would you like to explore?",
    ]
    
    return responses[Math.floor(Math.random() * responses.length)]
  }

  const handleStartVideoCall = (patientId: number) => {
    console.log("Starting video call with patient:", patientId)
    router.push(`/consultations/video/${patientId}`)
  }

  const handleStartPhoneCall = (patientId: number) => {
    console.log("Starting phone call with patient:", patientId)
    router.push(`/consultations/phone/${patientId}`)
  }

  const handleFileSelect = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (files) {
      const newFiles = Array.from(files).filter(file => {
        // Filter for allowed file types (images, documents, PDFs)
        const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain']
        return allowedTypes.includes(file.type) && file.size <= 10 * 1024 * 1024 // 10MB limit
      })
      setAttachedFiles(prev => [...prev, ...newFiles])
    }
  }

  const removeFile = (index: number) => {
    setAttachedFiles(prev => prev.filter((_, i) => i !== index))
  }

  const getFileIcon = (fileType: string) => {
    if (fileType.startsWith('image/')) {
      return <Image className="h-4 w-4" />
    } else if (fileType === 'application/pdf') {
      return <FileText className="h-4 w-4 text-red-500" />
    } else {
      return <File className="h-4 w-4" />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <SmartBackButton className="text-gray-600 hover:text-gray-900" />
              <div className="h-6 w-px bg-gray-300" />
              <h1 className="text-xl font-semibold text-gray-900">Consultations</h1>
            </div>

          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col lg:flex-row gap-4 h-[calc(100vh-120px)]">
          {/* Left Sidebar */}
          <div className="w-full lg:w-80 flex-shrink-0">
            <Card className="h-full">
              <CardHeader className="pb-4 px-4 pt-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-medium">Messages</CardTitle>
                  <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                    <Plus className="h-4 w-4 mr-1" />
                    New
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                  <TabsList className="grid w-full grid-cols-4 mx-4 mb-4">
                    <TabsTrigger value="inbox" className="text-xs">
                      Inbox
                    </TabsTrigger>
                    <TabsTrigger value="calls" className="text-xs">
                      Calls
                    </TabsTrigger>
                    <TabsTrigger value="online" className="text-xs">
                      Online
                    </TabsTrigger>
                    <TabsTrigger value="ai-chat" className="text-xs">
                      AI Chat
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="inbox" className="mt-0">
                    <div className="px-4 mb-4">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input placeholder="Search patients..." className="pl-10 h-9" />
                      </div>
                    </div>
                    <ScrollArea className="h-[calc(100vh-320px)]">
                      <div className="space-y-1 px-2">
                        {consultations.map((consultation) => (
                          <div
                            key={consultation.id}
                            onClick={() => {
                              setSelectedChat(consultation.id)
                              setShowAIChat(consultation.isAI || false)
                            }}
                            className={`p-3 rounded-lg cursor-pointer transition-colors ${
                              selectedChat === consultation.id
                                ? "bg-green-50 border-l-4 border-green-600"
                                : "hover:bg-gray-50"
                            }`}
                          >
                            <div className="flex items-start space-x-3">
                              <div className="relative">
                                <Avatar className="w-10 h-10">
                                  <AvatarImage src={consultation.avatar || "/placeholder.svg"} />
                                  <AvatarFallback className={consultation.isAI ? "bg-green-100 text-green-600 text-sm" : "bg-green-100 text-green-600 text-sm"}>
                                    {consultation.isAI ? "AI" : consultation.patientName
                                      .split(" ")
                                      .map((n) => n[0])
                                      .join("")}
                                  </AvatarFallback>
                                </Avatar>
                                {consultation.status === "online" && (
                                  <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                                )}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between">
                                  <p className="text-sm font-medium text-gray-900 truncate">
                                    {consultation.patientName}
                                  </p>
                                  {consultation.unreadCount > 0 && (
                                    <Badge className="bg-green-600 text-white text-xs px-1.5 py-0.5">
                                      {consultation.unreadCount}
                                    </Badge>
                                  )}
                                </div>
                                <p className="text-xs text-gray-600 mb-1">{consultation.condition}</p>
                                <p className="text-xs text-gray-500 truncate">{consultation.lastMessage}</p>
                                {consultation.isAI ? (
                                  <p className="text-xs text-green-600 mt-1 font-medium">{consultation.timestamp}</p>
                                ) : (
                                  <p className="text-xs text-gray-400 mt-1">{consultation.timestamp}</p>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                  </TabsContent>

                  <TabsContent value="calls" className="mt-0">
                    <ScrollArea className="h-[calc(100vh-300px)]">
                      <div className="space-y-1 px-2">
                        {callHistory.map((call) => (
                          <div key={call.id} className="p-3 rounded-lg hover:bg-gray-50">
                            <div className="flex items-center space-x-3">
                              <Avatar className="w-10 h-10">
                                <AvatarImage src={call.avatar || "/placeholder.svg"} />
                                <AvatarFallback className="bg-green-100 text-green-600 text-sm">
                                  {call.patientName
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </AvatarFallback>
                              </Avatar>
                              <div className="flex-1">
                                <div className="flex items-center space-x-2">
                                  {call.type === "video" ? (
                                    <Video className="h-3 w-3 text-green-600" />
                                  ) : (
                                    <Phone className="h-3 w-3 text-blue-600" />
                                  )}
                                  <p className="text-sm font-medium text-gray-900">{call.patientName}</p>
                                </div>
                                <p className="text-xs text-gray-500">{call.timestamp}</p>
                                <div className="flex items-center space-x-2 mt-1">
                                  <Badge
                                    className={
                                      call.status === "completed"
                                        ? "bg-green-100 text-green-800"
                                        : "bg-red-100 text-red-800"
                                    }
                                  >
                                    {call.status}
                                  </Badge>
                                  <span className="text-xs text-gray-400">{call.duration}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                  </TabsContent>

                  <TabsContent value="online" className="mt-0">
                    <div className="px-4 mb-4">
                      <p className="text-sm text-gray-600">Patients Available Online</p>
                    </div>
                    <ScrollArea className="h-[calc(100vh-300px)]">
                      <div className="space-y-1 px-2">
                        {onlinePatients.map((patient) => (
                          <div key={patient.id} className="p-3 rounded-lg hover:bg-gray-50">
                            <div className="flex items-center space-x-3">
                              <div className="relative">
                                <Avatar className="w-10 h-10">
                                  <AvatarImage src={patient.avatar || "/placeholder.svg"} />
                                  <AvatarFallback className="bg-green-100 text-green-600 text-sm">
                                    {patient.patientName
                                      .split(" ")
                                      .map((n) => n[0])
                                      .join("")}
                                  </AvatarFallback>
                                </Avatar>
                                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                              </div>
                              <div className="flex-1">
                                <p className="text-sm font-medium text-gray-900">{patient.patientName}</p>
                                <p className="text-xs text-gray-600">{patient.condition}</p>
                                <div className="flex items-center space-x-2 mt-2">
                                  <Button
                                    size="sm"
                                    onClick={() => handleStartVideoCall(patient.id)}
                                    className="bg-green-600 hover:bg-green-700 text-white h-7 px-2 text-xs"
                                  >
                                    <Video className="h-3 w-3 mr-1" />
                                    Video
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => handleStartPhoneCall(patient.id)}
                                    className="h-7 px-2 text-xs bg-transparent"
                                  >
                                    <Phone className="h-3 w-3 mr-1" />
                                    Call
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                  </TabsContent>

                  <TabsContent value="ai-chat" className="mt-0">
                    <div className="px-4 mb-4">
                      <p className="text-sm text-gray-600">AI Medical Assistant</p>
                    </div>
                    <div className="px-2">
                      <div 
                        onClick={() => {
                          setSelectedChat(0)
                          setShowAIChat(true)
                        }}
                        className={`p-3 rounded-lg cursor-pointer transition-colors ${
                          selectedChat === 0 && showAIChat
                            ? "bg-green-50 border-l-4 border-green-600"
                            : "hover:bg-gray-50"
                        }`}
                      >
                        <div className="flex items-start space-x-3">
                          <div className="relative">
                            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                              <MessageCircle className="h-5 w-5 text-green-600" />
                            </div>
                            <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <p className="text-sm font-medium text-gray-900 truncate">
                                Nexus AI Assistant
                              </p>
                            </div>
                            <p className="text-xs text-gray-600 mb-1">AI Medical Consultant</p>
                            <p className="text-xs text-gray-500 truncate">
                              Ready to help with medical consultations
                            </p>
                            <p className="text-xs text-green-600 mt-1 font-medium">online</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Main Chat Area */}
          <div className="flex-1 min-w-0">
            {selectedChat ? (
              <Card className="h-full flex flex-col">
                {/* Chat Header */}
                <CardHeader className="pb-3 border-b">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <Avatar className="w-10 h-10">
                          <AvatarImage
                            src={consultations.find((c) => c.id === selectedChat)?.avatar || "/placeholder.svg"}
                          />
                          <AvatarFallback className="bg-green-100 text-green-600">
                            {consultations
                              .find((c) => c.id === selectedChat)
                              ?.patientName.split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        {consultations.find((c) => c.id === selectedChat)?.status === "online" && (
                          <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                        )}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          {consultations.find((c) => c.id === selectedChat)?.patientName}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {consultations.find((c) => c.id === selectedChat)?.condition}
                        </p>
                      </div>
                    </div>
                    {!consultations.find((c) => c.id === selectedChat)?.isAI && (
                      <div className="flex items-center space-x-2">
                        <Button
                          size="sm"
                          onClick={() => handleStartVideoCall(selectedChat!)}
                          className="bg-green-600 hover:bg-green-700 text-white"
                        >
                          <Video className="h-4 w-4 mr-1" />
                          Video Call
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleStartPhoneCall(selectedChat!)}
                          className="bg-transparent"
                        >
                          <Phone className="h-4 w-4 mr-1" />
                          Call
                        </Button>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </div>
                    )}
                  </div>
                </CardHeader>

                {/* Messages */}
                <CardContent className="flex-1 p-0">
                  <ScrollArea className="flex-1 p-4">
                    <div className="space-y-4">
                      {(consultations.find((c) => c.id === selectedChat)?.isAI ? aiMessages : messages).map((msg) => (
                        <div
                          key={msg.id}
                          className={`flex ${msg.sender === "doctor" || msg.sender === "patient" ? "justify-end" : "justify-start"}`}
                        >
                          <div
                            className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                              msg.sender === "doctor" ? "bg-green-600 text-white" : 
                              msg.sender === "ai" ? "bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-gray-100" :
                              "bg-gray-100 text-gray-900"
                            }`}
                          >
                            <p className="text-sm">{msg.content}</p>
                            {/* Display attachments if present */}
                            {(msg as any).attachments && (msg as any).attachments.length > 0 && (
                              <div className="mt-2 space-y-1">
                                {(msg as any).attachments.map((attachment: any, index: number) => (
                                  <div key={index} className="flex items-center space-x-2 p-2 bg-black/10 rounded text-xs">
                                    {getFileIcon(attachment.type)}
                                    <span className="truncate">{attachment.name}</span>
                                    <span className="text-xs opacity-70">({(attachment.size / 1024).toFixed(1)} KB)</span>
                                  </div>
                                ))}
                              </div>
                            )}
                            <p
                              className={`text-xs mt-1 ${msg.sender === "doctor" ? "text-green-100" : "text-gray-500 dark:text-gray-400"}`}
                            >
                              {msg.timestamp}
                            </p>
                          </div>
                        </div>
                      ))}
                      {isTyping && consultations.find((c) => c.id === selectedChat)?.isAI && (
                        <div className="flex justify-start">
                          <div className="bg-gray-100 dark:bg-gray-800 px-4 py-2 rounded-lg">
                            <div className="flex space-x-1">
                              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </ScrollArea>
                </CardContent>

                {/* Message Input */}
                <div className="p-4 border-t">
                  {/* File attachments preview */}
                  {attachedFiles.length > 0 && (
                    <div className="mb-3 flex flex-wrap gap-2">
                      {attachedFiles.map((file, index) => (
                        <div key={index} className="flex items-center space-x-2 bg-gray-100 dark:bg-gray-800 rounded-lg px-3 py-2">
                          {getFileIcon(file.type)}
                          <span className="text-sm truncate max-w-[150px]">{file.name}</span>
                          <span className="text-xs text-gray-500">({(file.size / 1024).toFixed(1)} KB)</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeFile(index)}
                            className="h-4 w-4 p-0 hover:bg-gray-200 dark:hover:bg-gray-700"
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  <div className="flex items-center space-x-2">
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileChange}
                      multiple
                      accept="image/*,.pdf,.doc,.docx,.txt"
                      className="hidden"
                    />
                    <Button variant="ghost" size="icon" onClick={handleFileSelect}>
                      <Paperclip className="h-4 w-4" />
                    </Button>
                    <div className="flex-1 relative">
                      <Input
                        placeholder="Type your message..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                        className="pr-10"
                      />
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute right-1 top-1/2 transform -translate-y-1/2"
                      >
                        <Smile className="h-4 w-4" />
                      </Button>
                    </div>
                    <Button
                      onClick={handleSendMessage}
                      disabled={!message.trim() && attachedFiles.length === 0}
                      className="bg-green-600 hover:bg-green-700 text-white"
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ) : (
              <Card className="h-full flex items-center justify-center">
                <div className="text-center">
                  <MessageCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Select a conversation</h3>
                  <p className="text-gray-600">Choose a patient from the sidebar to start messaging</p>
                </div>
              </Card>
            )}
          </div>

        </div>
      </div>
    </div>
  )
}
