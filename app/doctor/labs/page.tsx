"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { MessageCircle, TestTube, Clock, User, CheckCircle, AlertTriangle, ExternalLink, ArrowLeft, Home } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function DoctorLabsPage() {
  const [filter, setFilter] = useState("")
  const [activeTab, setActiveTab] = useState("referrals")
  const router = useRouter()
  
  // Available patients in consultation system
  const availablePatients = [
    { id: 1, name: "Sarah Johnson", status: "online", avatar: "SJ" },
    { id: 2, name: "Michael Chen", status: "online", avatar: "MC" },
    { id: 3, name: "Emily Rodriguez", status: "offline", avatar: "ER" },
    { id: 4, name: "David Wilson", status: "online", avatar: "DW" },
    { id: 5, name: "John Doe", status: "offline", avatar: "JD" },
  ]
  
  // Lab referrals with enhanced data
  const [labReferrals] = useState([
    { 
      id: 1, 
      patient: "Sarah Johnson", 
      referralCode: "REF-12345678",
      tests: ["Complete Blood Count (CBC)", "Basic Metabolic Panel"], 
      status: "Pending", 
      urgency: "routine",
      lab: "City Medical Laboratory",
      createdDate: "2024-01-15",
      expectedResults: "2024-01-17",
      diagnosis: "Routine checkup",
      hasChat: true
    },
    { 
      id: 2, 
      patient: "Michael Chen", 
      referralCode: "REF-87654321",
      tests: ["Lipid Panel", "HbA1c"], 
      status: "Completed", 
      urgency: "urgent",
      lab: "Advanced Diagnostics Center",
      createdDate: "2024-01-12",
      expectedResults: "2024-01-14",
      diagnosis: "Chest pain investigation",
      hasChat: true
    },
    { 
      id: 3, 
      patient: "Emily Rodriguez", 
      referralCode: "REF-11223344",
      tests: ["Thyroid Stimulating Hormone", "Vitamin D"], 
      status: "In Progress", 
      urgency: "routine",
      lab: "QuickTest Lab Services",
      createdDate: "2024-01-14",
      expectedResults: "2024-01-16",
      diagnosis: "Diabetes management follow-up",
      hasChat: true
    },
    { 
      id: 4, 
      patient: "John Doe", 
      referralCode: "REF-99887766",
      tests: ["C-Reactive Protein", "Erythrocyte Sedimentation Rate"], 
      status: "Pending", 
      urgency: "stat",
      lab: "City Medical Laboratory",
      createdDate: "2024-01-16",
      expectedResults: "2024-01-16",
      diagnosis: "Inflammatory condition",
      hasChat: false
    },
  ])
  
  // Function to check if patient is available for chat
  const isPatientChatAvailable = (patientName: string) => {
    return availablePatients.some(p => p.name === patientName)
  }
  
  // Function to get patient chat status
  const getPatientChatStatus = (patientName: string) => {
    const patient = availablePatients.find(p => p.name === patientName)
    return patient?.status || "offline"
  }
  
  // Function to navigate to patient chat
  const openPatientChat = (patientName: string) => {
    // Navigate to consultations with patient pre-selected
    router.push(`/consultations?patient=${encodeURIComponent(patientName)}`)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <Link href="/dashboard" className="flex items-center text-gray-600 hover:text-gray-900 transition-colors">
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Dashboard
            </Link>
            <div className="h-6 w-px bg-gray-300" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Labs</h1>
              <p className="text-gray-600">Create lab orders and view results</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Quick Actions Card */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TestTube className="h-5 w-5" />
                <span>Quick Actions</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Link href="/lab-referral">
                <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                  <TestTube className="h-4 w-4 mr-2" />
                  Create New Lab Referral
                </Button>
              </Link>
              
              <div className="pt-4 border-t border-gray-200">
                <h4 className="text-sm font-medium text-gray-900 mb-3">Patients Available for Chat</h4>
                <div className="space-y-2">
                  {availablePatients.slice(0, 4).map((patient) => (
                    <div key={patient.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50">
                      <div className="flex items-center space-x-2">
                        <div className="relative">
                          <Avatar className="w-6 h-6">
                            <AvatarFallback className="bg-green-100 text-green-600 text-xs">
                              {patient.avatar}
                            </AvatarFallback>
                          </Avatar>
                          {patient.status === "online" && (
                            <div className="absolute -bottom-0.5 -right-0.5 w-2 h-2 bg-green-500 rounded-full border border-white"></div>
                          )}
                        </div>
                        <span className="text-xs text-gray-700">{patient.name}</span>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => openPatientChat(patient.name)}
                        className="h-6 px-2 text-xs"
                      >
                        <MessageCircle className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Lab Referrals Card */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TestTube className="h-5 w-5" />
                <span>Lab Referrals</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3 mb-4">
                <Input 
                  placeholder="Filter by patient, test, or lab..." 
                  value={filter} 
                  onChange={(e) => setFilter(e.target.value)} 
                  className="flex-1"
                />
              </div>
              
              <div className="space-y-4">
                {labReferrals
                  .filter((referral) => 
                    `${referral.patient} ${referral.tests.join(' ')} ${referral.lab}`.toLowerCase().includes(filter.toLowerCase())
                  )
                  .map((referral) => {
                    const chatAvailable = isPatientChatAvailable(referral.patient)
                    const chatStatus = getPatientChatStatus(referral.patient)
                    
                    return (
                      <div key={referral.id} className="border border-gray-200 rounded-lg p-4 bg-white hover:shadow-md transition-shadow">
                        {/* Header with patient info and chat button */}
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <div className="relative">
                              <Avatar className="w-10 h-10">
                                <AvatarFallback className="bg-green-100 text-green-600 text-sm">
                                  {referral.patient.split(' ').map(n => n[0]).join('')}
                                </AvatarFallback>
                              </Avatar>
                              {chatAvailable && chatStatus === "online" && (
                                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                              )}
                            </div>
                            <div>
                              <div className="flex items-center space-x-2">
                                <h3 className="font-medium text-gray-900">{referral.patient}</h3>
                                {chatAvailable && (
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => openPatientChat(referral.patient)}
                                    className="h-6 px-2 text-xs bg-green-50 border-green-200 text-green-700 hover:bg-green-100"
                                  >
                                    <MessageCircle className="h-3 w-3 mr-1" />
                                    Chat
                                  </Button>
                                )}
                              </div>
                              <p className="text-xs text-gray-500">Referral: {referral.referralCode}</p>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <Badge 
                              className={
                                referral.urgency === 'stat' ? 'bg-red-100 text-red-800' :
                                referral.urgency === 'urgent' ? 'bg-orange-100 text-orange-800' :
                                'bg-blue-100 text-blue-800'
                              }
                            >
                              {referral.urgency.toUpperCase()}
                            </Badge>
                            <Badge 
                              className={
                                referral.status === 'Completed' ? 'bg-green-100 text-green-800' :
                                referral.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-gray-100 text-gray-800'
                              }
                            >
                              {referral.status === 'Completed' && <CheckCircle className="h-3 w-3 mr-1" />}
                              {referral.status === 'Pending' && <Clock className="h-3 w-3 mr-1" />}
                              {referral.status === 'In Progress' && <AlertTriangle className="h-3 w-3 mr-1" />}
                              {referral.status}
                            </Badge>
                          </div>
                        </div>
                        
                        {/* Tests and lab info */}
                        <div className="mb-3">
                          <h4 className="text-sm font-medium text-gray-700 mb-1">Requested Tests:</h4>
                          <div className="flex flex-wrap gap-1">
                            {referral.tests.map((test, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {test}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-gray-600">
                          <div>
                            <p><strong>Lab:</strong> {referral.lab}</p>
                            <p><strong>Diagnosis:</strong> {referral.diagnosis}</p>
                          </div>
                          <div>
                            <p><strong>Created:</strong> {referral.createdDate}</p>
                            <p><strong>Expected Results:</strong> {referral.expectedResults}</p>
                          </div>
                        </div>
                        
                        {/* Action buttons */}
                        <div className="mt-4 flex items-center justify-between">
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm">
                              View Details
                            </Button>
                            {referral.status === 'Completed' && (
                              <Button variant="outline" size="sm">
                                <ExternalLink className="h-3 w-3 mr-1" />
                                View Results
                              </Button>
                            )}
                          </div>
                          
                          {chatAvailable && (
                            <div className="flex items-center text-xs text-gray-500">
                              <div className={`w-2 h-2 rounded-full mr-1 ${
                                chatStatus === 'online' ? 'bg-green-500' : 'bg-gray-400'
                              }`}></div>
                              {chatStatus === 'online' ? 'Available for chat' : 'Offline'}
                            </div>
                          )}
                        </div>
                      </div>
                    )
                  })}
              </div>
              
              {labReferrals.filter((referral) => 
                `${referral.patient} ${referral.tests.join(' ')} ${referral.lab}`.toLowerCase().includes(filter.toLowerCase())
              ).length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <TestTube className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>No lab referrals found matching your search.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

