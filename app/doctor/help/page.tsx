"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  Search,
  ChevronDown,
  ChevronRight,
  MessageSquare,
  Phone,
  Mail,
  HelpCircle,
  BookOpen,
  Video,
  CheckCircle,
} from "lucide-react"
import { Sidebar } from "@/components/layout/sidebar"

export default function DoctorHelpPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)

  // Sample FAQs
  const faqs = [
    {
      id: 1,
      question: "How do I schedule a new appointment?",
      answer:
        "To schedule a new appointment, go to the Appointments page and click on the 'New Appointment' button. Fill in the required details including patient information, date, time, and appointment type. You can also set up recurring appointments for regular check-ups.",
    },
    {
      id: 2,
      question: "How do I update my availability?",
      answer:
        "You can update your availability by going to the Settings page and selecting the 'Availability' tab. There you can set your working hours, block specific dates or times, and configure your appointment slots duration.",
    },
    {
      id: 3,
      question: "How do I access patient medical records?",
      answer:
        "Patient medical records can be accessed from the Patients page. Click on a specific patient to view their profile, which includes their medical history, previous appointments, prescriptions, and test results. You can also add new notes and update existing information.",
    },
    {
      id: 4,
      question: "How do I start a video consultation?",
      answer:
        "To start a video consultation, go to the Appointments page and find the scheduled online appointment. Click on the 'Join Meeting' button that appears 15 minutes before the scheduled time. Make sure your camera and microphone are working properly before joining.",
    },
    {
      id: 5,
      question: "How do I issue a prescription?",
      answer:
        "You can issue a prescription during or after an appointment. In the patient's appointment details, click on the 'Prescriptions' tab and then 'Add New Prescription'. Fill in the medication details, dosage, and instructions. You can then digitally sign and send it to the patient or directly to their preferred pharmacy.",
    },
  ]

  // Filter FAQs based on search
  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  // Toggle FAQ expansion
  const toggleFaq = (id: number) => {
    setExpandedFaq(expandedFaq === id ? null : id)
  }

  // Sample quick help topics
  const quickHelpTopics = [
    { icon: BookOpen, title: "User Guide", description: "Complete documentation for doctors" },
    { icon: Video, title: "Video Tutorials", description: "Step-by-step visual guides" },
    { icon: CheckCircle, title: "Getting Started", description: "Quick setup for new doctors" },
    { icon: MessageSquare, title: "Community Forum", description: "Connect with other healthcare professionals" },
  ]

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar userRole="practitioner" />

      <div className="flex-1 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Help Center</h1>
            <p className="text-gray-600">Find answers to your questions and get support</p>
          </div>

          {/* Search */}
          <div className="relative mb-8">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              placeholder="Search for help topics..."
              className="pl-10 h-12 text-lg"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Quick Help Topics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {quickHelpTopics.map((topic, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-6 flex flex-col items-center text-center">
                  <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                    <topic.icon className="h-6 w-6 text-green-600" />
                  </div>
                  <h3 className="font-medium mb-1">{topic.title}</h3>
                  <p className="text-sm text-gray-600">{topic.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* FAQs */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-lg">Frequently Asked Questions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {filteredFaqs.length === 0 ? (
                <div className="text-center py-8">
                  <HelpCircle className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No results found</h3>
                  <p className="text-gray-600">Try adjusting your search query.</p>
                </div>
              ) : (
                filteredFaqs.map((faq) => (
                  <div key={faq.id} className="border rounded-lg overflow-hidden">
                    <div
                      className="flex justify-between items-center p-4 cursor-pointer bg-white hover:bg-gray-50"
                      onClick={() => toggleFaq(faq.id)}
                    >
                      <h3 className="font-medium">{faq.question}</h3>
                      {expandedFaq === faq.id ? (
                        <ChevronDown className="h-5 w-5 text-gray-500" />
                      ) : (
                        <ChevronRight className="h-5 w-5 text-gray-500" />
                      )}
                    </div>
                    {expandedFaq === faq.id && (
                      <div className="p-4 bg-gray-50 border-t">
                        <p className="text-gray-700">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          {/* Contact Support */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Contact Support</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="flex items-center p-4 border rounded-lg">
                  <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                    <MessageSquare className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-medium">Live Chat</h3>
                    <p className="text-sm text-gray-600">Chat with our support team</p>
                    <Badge className="mt-2 bg-green-100 text-green-800">Available Now</Badge>
                  </div>
                </div>

                <div className="flex items-center p-4 border rounded-lg">
                  <div className="h-10 w-10 bg-purple-100 rounded-full flex items-center justify-center mr-4">
                    <Phone className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-medium">Phone Support</h3>
                    <p className="text-sm text-gray-600">Call us at +1 (555) 123-4567</p>
                    <p className="text-xs text-gray-500 mt-1">Mon-Fri, 9am-5pm EST</p>
                  </div>
                </div>
              </div>

              <div className="border-t pt-6">
                <h3 className="font-medium mb-4">Send us a message</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Name</label>
                      <Input placeholder="Your name" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Email</label>
                      <Input placeholder="Your email" type="email" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Subject</label>
                    <Input placeholder="How can we help you?" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Message</label>
                    <Textarea placeholder="Describe your issue in detail..." className="min-h-[120px]" />
                  </div>
                  <div className="flex justify-end">
                    <Button className="bg-green-600 hover:bg-green-700">
                      <Mail className="h-4 w-4 mr-2" />
                      Send Message
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
