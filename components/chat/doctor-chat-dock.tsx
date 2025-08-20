"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Sheet, SheetContent } from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, X, Send } from "lucide-react"

interface Message {
  id: number
  sender: "doctor" | "patient"
  content: string
  time: string
}

export default function DoctorChatDock() {
  const [open, setOpen] = useState(false)
  const [unread, setUnread] = useState(3)
  const [message, setMessage] = useState("")
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, sender: "patient", content: "Hi Doctor, could you review my latest labs?", time: "10:02" },
    { id: 2, sender: "doctor", content: "Sure, I will check them now.", time: "10:05" },
    { id: 3, sender: "patient", content: "Thank you!", time: "10:06" },
  ])

  const handleOpen = (v: boolean) => {
    setOpen(v)
    if (v) setUnread(0)
  }

  const canSend = useMemo(() => message.trim().length > 0, [message])

  const sendMessage = () => {
    if (!canSend) return
    const newMsg: Message = {
      id: Date.now(),
      sender: "doctor",
      content: message.trim(),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    }
    setMessages((prev) => [...prev, newMsg])
    setMessage("")
  }

  return (
    <>
      {/* Floating Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button onClick={() => handleOpen(true)} className="relative rounded-full h-12 w-12 p-0 bg-green-600 hover:bg-green-700">
          <MessageCircle className="h-6 w-6 text-white" />
          {unread > 0 && (
            <Badge className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full h-5 w-5 p-0 flex items-center justify-center text-[10px]">
              {unread}
            </Badge>
          )}
        </Button>
      </div>

      {/* Chat Sheet */}
      <Sheet open={open} onOpenChange={handleOpen}>
        <SheetContent side="right" className="w-[22rem] p-0 flex flex-col">
          <div className="flex items-center justify-between border-b p-3">
            <div className="flex items-center">
              <Avatar className="h-8 w-8">
                <AvatarImage src="/placeholder.svg" />
                <AvatarFallback>PT</AvatarFallback>
              </Avatar>
              <div className="ml-2">
                <p className="text-sm font-medium text-gray-900">Patient Chat</p>
                <p className="text-xs text-gray-500">Online</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={() => handleOpen(false)}>
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-3 bg-gray-50">
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.sender === "doctor" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] rounded-lg px-3 py-2 text-sm ${m.sender === "doctor" ? "bg-green-600 text-white" : "bg-white border"}`}>
                  <p>{m.content}</p>
                  <p className={`text-[10px] mt-1 text-right ${m.sender === "doctor" ? "text-green-100" : "text-gray-500"}`}>{m.time}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t p-2 flex items-center gap-2 bg-white">
            <Input
              placeholder="Type a message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault()
                  sendMessage()
                }
              }}
            />
            <Button disabled={!canSend} onClick={sendMessage} className="bg-green-600 hover:bg-green-700" size="icon">
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </>
  )
}

