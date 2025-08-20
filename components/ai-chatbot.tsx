"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  MessageCircle,
  Send,
  X,
  Minimize2,
  Maximize2,
  Bot,
  User,
  Paperclip,
  Mic,
  Settings,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface Message {
  id: string
  content: string
  sender: "user" | "ai"
  timestamp: Date
  type?: "text" | "image" | "file"
}

interface AIChatbotProps {
  className?: string
  isPermanent?: boolean // For consultation page permanent chatbot
  position?: "bottom-right" | "embedded"
  context?: "general" | "consultation" | "pharmacy" | "lab"
}

export function AIChatbot({ 
  className, 
  isPermanent = false, 
  position = "bottom-right",
  context = "general"
}: AIChatbotProps) {
  const [isOpen, setIsOpen] = useState(isPermanent)
  const [isMinimized, setIsMinimized] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content: getWelcomeMessage(context),
      sender: "ai",
      timestamp: new Date(),
    },
  ])
  const [inputMessage, setInputMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  function getWelcomeMessage(context: string): string {
    switch (context) {
      case "consultation":
        return "Hi! I'm your AI assistant for medical consultations. I can help with symptom analysis, medical history management, and consultation preparation. How can I assist you today?"
      case "pharmacy":
        return "Hello! I'm your pharmacy AI assistant. I can help with prescription information, drug interactions, dosage guidance, and medication management. What do you need help with?"
      case "lab":
        return "Hi! I'm your laboratory AI assistant. I can help explain test procedures, preparation instructions, result interpretation, and answer questions about lab services. How may I help you?"
      default:
        return "Hello! I'm your AI healthcare assistant. I can help with general health questions, appointment scheduling, navigation, and basic medical guidance. How can I assist you today?"
    }
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage("")
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        content: generateAIResponse(inputMessage, context),
        sender: "ai",
        timestamp: new Date(),
      }
      setMessages(prev => [...prev, aiResponse])
      setIsTyping(false)
    }, 1500)
  }

  function generateAIResponse(userInput: string, context: string): string {
    const input = userInput.toLowerCase()
    
    // Context-specific responses
    if (context === "consultation") {
      if (input.includes("symptom") || input.includes("pain") || input.includes("feel")) {
        return "I understand you're experiencing symptoms. While I can provide general information, please remember that a proper medical consultation with your doctor is essential for accurate diagnosis. Can you describe your symptoms in more detail? This will help prepare for your consultation."
      }
      if (input.includes("appointment") || input.includes("schedule")) {
        return "I can help you prepare for your appointment. Would you like me to help you organize your symptoms, medical history, or current medications to discuss with your doctor?"
      }
      if (input.includes("prescription") || input.includes("medication")) {
        return "For prescription-related queries during consultation, I can help you understand medication instructions, potential side effects, or drug interactions. What specific medication information do you need?"
      }
    }

    if (context === "pharmacy") {
      if (input.includes("prescription") || input.includes("medication")) {
        return "I can help with prescription-related questions. For safety reasons, please ensure all prescriptions are verified by a licensed pharmacist. What would you like to know about your medication?"
      }
      if (input.includes("interaction") || input.includes("side effect")) {
        return "Drug interactions and side effects are important considerations. I can provide general information, but please consult with your pharmacist for personalized advice. What medications are you asking about?"
      }
    }

    if (context === "lab") {
      if (input.includes("test") || input.includes("result") || input.includes("lab")) {
        return "I can help explain lab test procedures and general result interpretation. However, specific medical results should always be discussed with your healthcare provider. What test are you inquiring about?"
      }
      if (input.includes("preparation") || input.includes("fasting")) {
        return "Test preparation is crucial for accurate results. I can provide general preparation guidelines, but please follow the specific instructions given by your lab or doctor. Which test are you preparing for?"
      }
    }

    // General responses
    const generalResponses = [
      "I'm here to help with your healthcare questions. Could you please provide more details so I can assist you better?",
      "That's a great question. Based on what you've shared, here's what I can tell you... For specific medical advice, please consult with your healthcare provider.",
      "I understand your concern. Let me provide some general information that might help. Remember, this doesn't replace professional medical advice.",
      "Thank you for reaching out. I'm here to support you with healthcare information and guidance. What specific aspect would you like to explore further?",
    ]

    return generalResponses[Math.floor(Math.random() * generalResponses.length)]
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  // Permanent/embedded chatbot (for consultation page)
  if (isPermanent || position === "embedded") {
    return (
      <Card className={cn("h-full flex flex-col", className)}>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <Bot className="h-4 w-4 text-green-600" />
            </div>
            <span className="text-lg">AI Assistant</span>
            <Badge className="bg-green-100 text-green-800 text-xs">Online</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col p-0">
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`flex space-x-2 max-w-xs lg:max-w-sm ${message.sender === "user" ? "flex-row-reverse space-x-reverse" : ""}`}>
                    <Avatar className="w-6 h-6">
                      <AvatarFallback className={message.sender === "user" ? "bg-green-100 text-green-600" : "bg-green-100 text-green-600"}>
                        {message.sender === "user" ? <User className="h-3 w-3" /> : <Bot className="h-3 w-3" />}
                      </AvatarFallback>
                    </Avatar>
                    <div
                      className={`px-3 py-2 rounded-lg ${
                        message.sender === "user"
                          ? "bg-green-600 text-white"
                          : "bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-gray-100"
                      }`}
                    >
                      <p className="text-sm">{message.content}</p>
                      <p className={`text-xs mt-1 ${message.sender === "user" ? "text-green-100" : "text-gray-500 dark:text-gray-400"}`}>
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex space-x-2">
                    <Avatar className="w-6 h-6">
                    <AvatarFallback className="bg-green-100 text-green-600">
                      <Bot className="h-3 w-3" />
                    </AvatarFallback>
                    </Avatar>
                    <div className="bg-gray-100 px-3 py-2 rounded-lg">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>
          
          <div className="p-4 border-t">
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Paperclip className="h-4 w-4" />
              </Button>
              <div className="flex-1 relative">
                <Input
                  placeholder="Type your message..."
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="pr-8"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-1 top-1/2 transform -translate-y-1/2 h-6 w-6"
                >
                  <Mic className="h-3 w-3" />
                </Button>
              </div>
                <Button
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim()}
                  size="sm"
                  className="bg-green-600 hover:bg-green-700 text-white"
                >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  // Floating chatbot (for main page and other pages)
  return (
    <>
      {/* Chat Toggle Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-green-600 hover:bg-green-700 text-white shadow-lg z-50"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className={cn(
          "fixed bottom-6 right-6 z-50 w-80 transition-all duration-300",
          isMinimized ? "h-16" : "h-96"
        )}>
          <Card className="h-full flex flex-col shadow-xl border-2">
            {/* Chat Header */}
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <Bot className="h-4 w-4 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm">AI Assistant</h3>
                    <Badge className="bg-green-100 text-green-800 text-xs">Online</Badge>
                  </div>
                </div>
                <div className="flex items-center space-x-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6"
                    onClick={() => setIsMinimized(!isMinimized)}
                  >
                    {isMinimized ? <Maximize2 className="h-3 w-3" /> : <Minimize2 className="h-3 w-3" />}
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6"
                    onClick={() => setIsOpen(false)}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </CardHeader>

            {!isMinimized && (
              <CardContent className="flex-1 flex flex-col p-0">
                <ScrollArea className="flex-1 p-3">
                  <div className="space-y-3">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                      >
                        <div className={`flex space-x-2 max-w-xs ${message.sender === "user" ? "flex-row-reverse space-x-reverse" : ""}`}>
                          <Avatar className="w-6 h-6">
                            <AvatarFallback className={message.sender === "user" ? "bg-green-100 text-green-600" : "bg-green-100 text-green-600"}>
                              {message.sender === "user" ? <User className="h-3 w-3" /> : <Bot className="h-3 w-3" />}
                            </AvatarFallback>
                          </Avatar>
                          <div
                            className={`px-3 py-2 rounded-lg text-xs ${
                              message.sender === "user"
                                ? "bg-green-600 text-white"
                                : "bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-gray-100"
                            }`}
                          >
                            <p>{message.content}</p>
                            <p className={`text-xs mt-1 ${message.sender === "user" ? "text-green-100" : "text-gray-500 dark:text-gray-400"}`}>
                              {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                    {isTyping && (
                      <div className="flex justify-start">
                        <div className="flex space-x-2">
                          <Avatar className="w-6 h-6">
                            <AvatarFallback className="bg-green-100 text-green-600">
                              <Bot className="h-3 w-3" />
                            </AvatarFallback>
                          </Avatar>
                          <div className="bg-gray-100 px-3 py-2 rounded-lg">
                            <div className="flex space-x-1">
                              <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></div>
                              <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                              <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>
                </ScrollArea>
                
                <div className="p-3 border-t">
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 relative">
                      <Input
                        placeholder="Type your message..."
                        value={inputMessage}
                        onChange={(e) => setInputMessage(e.target.value)}
                        onKeyPress={handleKeyPress}
                        className="text-xs h-8"
                      />
                    </div>
                    <Button
                      onClick={handleSendMessage}
                      disabled={!inputMessage.trim()}
                      size="sm"
                      className="bg-green-600 hover:bg-green-700 text-white h-8 w-8 p-0"
                    >
                      <Send className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            )}
          </Card>
        </div>
      )}
    </>
  )
}
