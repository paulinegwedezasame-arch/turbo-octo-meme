"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Send, Paperclip, Phone, Video, MoreHorizontal, ImageIcon, File, Smile, Mic } from "lucide-react"
import { Sidebar } from "@/components/layout/sidebar"

export default function DoctorChatsPage() {
  const [selectedChat, setSelectedChat] = useState<number | null>(1)
  const [messageInput, setMessageInput] = useState("")
  const [searchQuery, setSearchQuery] = useState("")

  // Sample chats data
  const chats = [
    {
      id: 1,
      patient: {
        name: "Anita Clark",
        avatar: "/placeholder.svg?height=40&width=40&text=AC",
      },
      lastMessage: "Thank you doctor, I'll follow your advice.",
      time: "10:30 AM",
      unread: 0,
      online: true,
    },
    {
      id: 2,
      patient: {
        name: "Jessica Taylor",
        avatar: "/placeholder.svg?height=40&width=40&text=JT",
      },
      lastMessage: "When should I take the medication?",
      time: "Yesterday",
      unread: 2,
      online: false,
    },
    {
      id: 3,
      patient: {
        name: "Olivia Moore",
        avatar: "/placeholder.svg?height=40&width=40&text=OM",
      },
      lastMessage: "I've uploaded my latest blood sugar readings.",
      time: "Yesterday",
      unread: 0,
      online: true,
    },
    {
      id: 4,
      patient: {
        name: "Tom Davis",
        avatar: "/placeholder.svg?height=40&width=40&text=TD",
      },
      lastMessage: "Looking forward to our appointment tomorrow.",
      time: "Monday",
      unread: 0,
      online: false,
    },
    {
      id: 5,
      patient: {
        name: "Andrew Smith",
        avatar: "/placeholder.svg?height=40&width=40&text=AS",
      },
      lastMessage: "The rash seems to be getting better with the cream.",
      time: "Sunday",
      unread: 0,
      online: false,
    },
  ]

  // Sample messages for the selected chat
  const messages = [
    {
      id: 1,
      sender: "patient",
      content: "Hello Dr. White, I've been experiencing headaches for the past few days.",
      time: "10:00 AM",
    },
    {
      id: 2,
      sender: "doctor",
      content: "Hello Anita, I'm sorry to hear that. Can you describe the pain? Is it constant or intermittent?",
      time: "10:05 AM",
    },
    {
      id: 3,
      sender: "patient",
      content: "It's mostly in the afternoon and evening. Feels like pressure on both sides of my head.",
      time: "10:10 AM",
    },
    {
      id: 4,
      sender: "doctor",
      content:
        "I see. Have you been experiencing any other symptoms like nausea, sensitivity to light, or changes in vision?",
      time: "10:15 AM",
    },
    {
      id: 5,
      sender: "patient",
      content: "Yes, I'm a bit sensitive to bright lights. No nausea though.",
      time: "10:20 AM",
    },
    {
      id: 6,
      sender: "doctor",
      content:
        "Based on your symptoms, it sounds like tension headaches or possibly migraines. I'd recommend taking ibuprofen for the pain and trying to rest in a dark, quiet room when the headaches occur. Also, make sure you're staying hydrated and getting enough sleep.",
      time: "10:25 AM",
    },
    {
      id: 7,
      sender: "patient",
      content: "Thank you doctor, I'll follow your advice.",
      time: "10:30 AM",
    },
  ]

  // Filter chats based on search
  const filteredChats = chats.filter((chat) => chat.patient.name.toLowerCase().includes(searchQuery.toLowerCase()))

  // Handle sending a message
  const handleSendMessage = () => {
    if (messageInput.trim()) {
      // In a real app, you would send the message to the backend
      console.log("Sending message:", messageInput)
      setMessageInput("")
    }
  }

  // Handle key press in message input
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar userRole="practitioner" />

      <div className="flex-1 flex flex-col md:flex-row">
        {/* Chat List */}
        <div className="w-full md:w-80 border-b md:border-b-0 md:border-r border-gray-200 bg-white">
          <div className="p-4 border-b border-gray-200">
            <h1 className="text-xl font-bold text-gray-900 mb-4">Messages</h1>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search conversations"
                className="pl-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="overflow-y-auto h-[calc(100vh-8rem)]">
            {filteredChats.map((chat) => (
              <div
                key={chat.id}
                className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 ${
                  selectedChat === chat.id ? "bg-green-50" : ""
                }`}
                onClick={() => setSelectedChat(chat.id)}
              >
                <div className="flex items-center">
                  <div className="relative">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={chat.patient.avatar || "/placeholder.svg"} alt={chat.patient.name} />
                      <AvatarFallback>
                        {chat.patient.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    {chat.online && (
                      <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 border-2 border-white"></span>
                    )}
                  </div>
                  <div className="ml-3 flex-1 min-w-0">
                    <div className="flex justify-between items-center">
                      <p className="font-medium text-gray-900 truncate">{chat.patient.name}</p>
                      <p className="text-xs text-gray-500">{chat.time}</p>
                    </div>
                    <div className="flex justify-between items-center mt-1">
                      <p className="text-sm text-gray-600 truncate">{chat.lastMessage}</p>
                      {chat.unread > 0 && <Badge className="bg-green-500 text-white">{chat.unread}</Badge>}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        {selectedChat ? (
          <div className="flex-1 flex flex-col">
            {/* Chat Header */}
            <div className="p-4 border-b border-gray-200 bg-white flex justify-between items-center">
              <div className="flex items-center">
                <Avatar className="h-10 w-10">
                  <AvatarImage
                    src={chats.find((c) => c.id === selectedChat)?.patient.avatar || "/placeholder.svg"}
                    alt={chats.find((c) => c.id === selectedChat)?.patient.name}
                  />
                  <AvatarFallback>
                    {chats
                      .find((c) => c.id === selectedChat)
                      ?.patient.name.split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="ml-3">
                  <p className="font-medium text-gray-900">{chats.find((c) => c.id === selectedChat)?.patient.name}</p>
                  <p className="text-xs text-gray-500">
                    {chats.find((c) => c.id === selectedChat)?.online ? "Online" : "Offline"}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="icon">
                  <Phone className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Video className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon">
                  <MoreHorizontal className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === "doctor" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[70%] rounded-lg p-3 ${
                        message.sender === "doctor" ? "bg-green-600 text-white" : "bg-white border border-gray-200"
                      }`}
                    >
                      <p className={message.sender === "doctor" ? "text-white" : "text-gray-900"}>{message.content}</p>
                      <p
                        className={`text-xs mt-1 text-right ${
                          message.sender === "doctor" ? "text-green-100" : "text-gray-500"
                        }`}
                      >
                        {message.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Message Input */}
            <div className="p-4 border-t border-gray-200 bg-white">
              <div className="flex items-center">
                <Button variant="ghost" size="icon">
                  <Paperclip className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon">
                  <ImageIcon className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon">
                  <File className="h-5 w-5" />
                </Button>
                <Input
                  placeholder="Type a message..."
                  className="mx-2"
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  onKeyDown={handleKeyPress}
                />
                <Button variant="ghost" size="icon">
                  <Smile className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Mic className="h-5 w-5" />
                </Button>
                <Button
                  className="bg-green-600 hover:bg-green-700 ml-2"
                  size="icon"
                  onClick={handleSendMessage}
                  disabled={!messageInput.trim()}
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <h2 className="text-xl font-medium text-gray-900 mb-2">Select a conversation</h2>
              <p className="text-gray-600">Choose a patient from the list to start messaging</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
