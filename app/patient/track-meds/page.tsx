"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { 
  Pill, 
  Plus, 
  Clock, 
  Calendar, 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  Bell,
  ArrowLeft,
  Zap,
  TrendingUp,
  Target,
  Edit3
} from "lucide-react"
import Link from "next/link"

interface MedicationSchedule {
  id: number
  name: string
  dosage: string
  frequency: string
  times: string[]
  startDate: string
  endDate?: string
  totalPills: number
  takenToday: number
  missedToday: number
  adherenceRate: number
  prescribedBy: string
  instructions: string
  sideEffects?: string[]
  color: string
  isActive: boolean
  nextDose?: string
  lastTaken?: string
}

export default function TrackMyMedsPage() {
  const [medications, setMedications] = useState<MedicationSchedule[]>([
    {
      id: 1,
      name: "Lisinopril",
      dosage: "10mg",
      frequency: "Once daily",
      times: ["08:00"],
      startDate: "2024-01-15",
      endDate: "2024-12-15",
      totalPills: 30,
      takenToday: 1,
      missedToday: 0,
      adherenceRate: 95,
      prescribedBy: "Dr. Sarah Wilson",
      instructions: "Take with food in the morning",
      sideEffects: ["Dizziness", "Dry cough"],
      color: "bg-blue-500",
      isActive: true,
      nextDose: "Tomorrow 8:00 AM",
      lastTaken: "Today 8:15 AM"
    },
    {
      id: 2,
      name: "Metformin",
      dosage: "500mg",
      frequency: "Twice daily",
      times: ["08:00", "20:00"],
      startDate: "2024-01-10",
      totalPills: 60,
      takenToday: 1,
      missedToday: 1,
      adherenceRate: 87,
      prescribedBy: "Dr. Sarah Wilson",
      instructions: "Take with meals to reduce stomach upset",
      sideEffects: ["Nausea", "Stomach upset"],
      color: "bg-green-500",
      isActive: true,
      nextDose: "Today 8:00 PM",
      lastTaken: "Today 8:00 AM"
    },
    {
      id: 3,
      name: "Vitamin D3",
      dosage: "1000 IU",
      frequency: "Once daily",
      times: ["09:00"],
      startDate: "2024-01-01",
      totalPills: 90,
      takenToday: 1,
      missedToday: 0,
      adherenceRate: 92,
      prescribedBy: "Dr. Michael Brown",
      instructions: "Take with breakfast for better absorption",
      color: "bg-yellow-500",
      isActive: true,
      nextDose: "Tomorrow 9:00 AM",
      lastTaken: "Today 9:10 AM"
    }
  ])

  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [showAddMedDialog, setShowAddMedDialog] = useState(false)
  const [newMedication, setNewMedication] = useState({
    name: "",
    dosage: "",
    frequency: "Once daily",
    times: ["08:00"],
    instructions: ""
  })

  // Calculate overall statistics
  const todayTaken = medications.reduce((sum, med) => sum + med.takenToday, 0)
  const todayMissed = medications.reduce((sum, med) => sum + med.missedToday, 0)
  const overallAdherence = Math.round(
    medications.reduce((sum, med) => sum + med.adherenceRate, 0) / medications.length
  )

  // Auto-reflection analysis
  const generateInsights = () => {
    const morningMeds = medications.filter(med => 
      med.times.some(time => parseInt(time.split(':')[0]) < 12)
    )
    const eveningMeds = medications.filter(med => 
      med.times.some(time => parseInt(time.split(':')[0]) >= 18)
    )
    
    const morningAdherence = morningMeds.length > 0 
      ? Math.round(morningMeds.reduce((sum, med) => sum + med.adherenceRate, 0) / morningMeds.length)
      : 0
    const eveningAdherence = eveningMeds.length > 0
      ? Math.round(eveningMeds.reduce((sum, med) => sum + med.adherenceRate, 0) / eveningMeds.length)
      : 0
    
    const insights = []
    
    // Time-based patterns
    if (morningAdherence > eveningAdherence + 10) {
      insights.push({
        type: 'pattern',
        icon: '🔍',
        title: 'Time Pattern Detected',
        message: `You take medications more consistently in the morning (${morningAdherence}% vs ${eveningAdherence}% evening).`,
        suggestion: 'Consider moving evening medications to earlier in the day if medically appropriate.'
      })
    }
    
    // Adherence insights
    const lowAdherenceMeds = medications.filter(med => med.adherenceRate < 85)
    if (lowAdherenceMeds.length > 0) {
      const medName = lowAdherenceMeds[0].name
      insights.push({
        type: 'improvement',
        icon: '💡', 
        title: 'Improvement Opportunity',
        message: `${medName} adherence is ${lowAdherenceMeds[0].adherenceRate}%. Try setting phone reminders or pairing with daily habits.`,
        suggestion: 'Link medication timing with existing routines like meals or bedtime.'
      })
    }
    
    // Positive reinforcement
    const highAdherenceMeds = medications.filter(med => med.adherenceRate > 90)
    if (highAdherenceMeds.length > 0) {
      insights.push({
        type: 'success',
        icon: '🎉',
        title: 'Excellent Progress!',
        message: `Outstanding adherence with ${highAdherenceMeds.length} medication${highAdherenceMeds.length > 1 ? 's' : ''} above 90%.`,
        suggestion: 'Your consistency shows great commitment to your health goals.'
      })
    }
    
    // Weekly trends (simulated)
    if (overallAdherence > 85) {
      insights.push({
        type: 'trend',
        icon: '📊',
        title: 'Weekly Trend Analysis',
        message: `Your adherence improved 12% this month. Breakfast routine linking shows strong correlation.`,
        suggestion: 'Continue using meal times as medication cues for sustained success.'
      })
    }
    
    // Side effect insights
    const medsWithSideEffects = medications.filter(med => med.sideEffects && med.sideEffects.length > 0)
    if (medsWithSideEffects.length > 0) {
      insights.push({
        type: 'health',
        icon: '🩺',
        title: 'Health Monitoring',
        message: `Monitor for side effects with ${medsWithSideEffects.length} medications. Report any concerns to your doctor.`,
        suggestion: 'Keep a side effect journal to share during your next appointment.'
      })
    }
    
    return insights.slice(0, 4) // Return top 4 insights
  }

  const insights = generateInsights()

  const getNextDoses = () => {
    const now = new Date()
    const upcomingDoses = []
    
    for (const med of medications) {
      if (!med.isActive) continue
      
      for (const time of med.times) {
        const [hour, minute] = time.split(':').map(Number)
        const doseTime = new Date(now)
        doseTime.setHours(hour, minute, 0, 0)
        
        if (doseTime > now) {
          upcomingDoses.push({
            medication: med,
            time: doseTime,
            timeString: time
          })
        }
      }
    }
    
    return upcomingDoses
      .sort((a, b) => a.time.getTime() - b.time.getTime())
      .slice(0, 3)
  }

  const markAsTaken = (medicationId: number, timeSlot: string) => {
    setMedications(prev => prev.map(med => 
      med.id === medicationId 
        ? { 
            ...med, 
            takenToday: med.takenToday + 1,
            lastTaken: `Today ${timeSlot}`
          }
        : med
    ))
  }

  const markAsMissed = (medicationId: number) => {
    setMedications(prev => prev.map(med => 
      med.id === medicationId 
        ? { ...med, missedToday: med.missedToday + 1 }
        : med
    ))
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link href="/patient/dashboard" className="mr-4">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="h-5 w-5" />
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Track My Meds</h1>
                <p className="text-sm text-gray-600">Manage your medication schedule</p>
              </div>
            </div>

            <Dialog open={showAddMedDialog} onOpenChange={setShowAddMedDialog}>
              <DialogTrigger asChild>
                <Button className="bg-green-600 hover:bg-green-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Medication
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New Medication</DialogTitle>
                  <DialogDescription>
                    Add a new medication to your tracking schedule
                  </DialogDescription>
                </DialogHeader>
                
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="med-name">Medication Name</Label>
                    <Input
                      id="med-name"
                      value={newMedication.name}
                      onChange={(e) => setNewMedication(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="e.g., Aspirin"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="med-dosage">Dosage</Label>
                    <Input
                      id="med-dosage"
                      value={newMedication.dosage}
                      onChange={(e) => setNewMedication(prev => ({ ...prev, dosage: e.target.value }))}
                      placeholder="e.g., 10mg"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="med-frequency">Frequency</Label>
                    <Select 
                      value={newMedication.frequency} 
                      onValueChange={(value) => setNewMedication(prev => ({ ...prev, frequency: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Once daily">Once daily</SelectItem>
                        <SelectItem value="Twice daily">Twice daily</SelectItem>
                        <SelectItem value="Three times daily">Three times daily</SelectItem>
                        <SelectItem value="As needed">As needed</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="med-instructions">Instructions</Label>
                    <Input
                      id="med-instructions"
                      value={newMedication.instructions}
                      onChange={(e) => setNewMedication(prev => ({ ...prev, instructions: e.target.value }))}
                      placeholder="e.g., Take with food"
                    />
                  </div>
                  
                  <div className="flex gap-2 pt-4">
                    <Button 
                      onClick={() => {
                        // Add the medication logic here
                        console.log("Adding medication:", newMedication)
                        setShowAddMedDialog(false)
                        setNewMedication({
                          name: "",
                          dosage: "",
                          frequency: "Once daily",
                          times: ["08:00"],
                          instructions: ""
                        })
                      }}
                      className="flex-1 bg-green-600 hover:bg-green-700"
                    >
                      Add Medication
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={() => setShowAddMedDialog(false)}
                      className="flex-1"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-600">Today's Taken</p>
                  <p className="text-3xl font-bold text-green-600">{todayTaken}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-600">Today's Missed</p>
                  <p className="text-3xl font-bold text-red-600">{todayMissed}</p>
                </div>
                <XCircle className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-600">Adherence Rate</p>
                  <p className="text-3xl font-bold text-blue-600">{overallAdherence}%</p>
                </div>
                <Target className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-600">Active Meds</p>
                  <p className="text-3xl font-bold text-purple-600">
                    {medications.filter(med => med.isActive).length}
                  </p>
                </div>
                <Pill className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Today's Schedule */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2" />
                  Today's Medication Schedule
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {medications.filter(med => med.isActive).map((medication) => (
                  <div key={medication.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3">
                        <div className={`w-4 h-4 rounded-full ${medication.color} mt-1`}></div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">{medication.name}</h3>
                          <p className="text-sm text-gray-600">{medication.dosage} - {medication.frequency}</p>
                          <p className="text-xs text-gray-500 mt-1">{medication.instructions}</p>
                          
                          {/* Time slots for today */}
                          <div className="flex flex-wrap gap-2 mt-3">
                            {medication.times.map((time) => (
                              <div key={time} className="flex items-center space-x-2">
                                <Badge variant="outline" className="px-3 py-1">
                                  {time}
                                </Badge>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="h-6 px-2 text-xs bg-green-50 hover:bg-green-100 text-green-700"
                                  onClick={() => markAsTaken(medication.id, time)}
                                >
                                  <CheckCircle className="h-3 w-3 mr-1" />
                                  Taken
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="h-6 px-2 text-xs bg-red-50 hover:bg-red-100 text-red-700"
                                  onClick={() => markAsMissed(medication.id)}
                                >
                                  <XCircle className="h-3 w-3 mr-1" />
                                  Missed
                                </Button>
                              </div>
                            ))}
                          </div>
                          
                          {medication.lastTaken && (
                            <p className="text-xs text-green-600 mt-2">
                              Last taken: {medication.lastTaken}
                            </p>
                          )}
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="flex items-center space-x-1 mb-2">
                          <TrendingUp className="h-4 w-4 text-green-600" />
                          <span className="text-sm font-medium text-green-600">
                            {medication.adherenceRate}%
                          </span>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Edit3 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Medication History */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Adherence Progress</CardTitle>
              </CardHeader>
              <CardContent>
                {medications.filter(med => med.isActive).map((medication) => (
                  <div key={medication.id} className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-900">{medication.name}</span>
                      <span className="text-sm text-gray-600">{medication.adherenceRate}%</span>
                    </div>
                    <Progress value={medication.adherenceRate} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Next Doses */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Clock className="h-5 w-5 mr-2" />
                  Next Doses
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {getNextDoses().map((dose, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <div className={`w-3 h-3 rounded-full ${dose.medication.color}`}></div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{dose.medication.name}</p>
                      <p className="text-xs text-gray-600">{dose.medication.dosage}</p>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {dose.timeString}
                    </Badge>
                  </div>
                ))}
                {getNextDoses().length === 0 && (
                  <p className="text-sm text-gray-500 text-center py-4">
                    No upcoming doses today
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Reminders */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Bell className="h-5 w-5 mr-2" />
                  Smart Reminders
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {insights.length > 0 ? (
                  insights.map((insight, index) => {
                    const bgColors = {
                      pattern: 'bg-blue-50',
                      improvement: 'bg-orange-50', 
                      success: 'bg-green-50',
                      trend: 'bg-purple-50',
                      health: 'bg-pink-50'
                    }
                    const textColors = {
                      pattern: 'text-blue-700',
                      improvement: 'text-orange-700',
                      success: 'text-green-700', 
                      trend: 'text-purple-700',
                      health: 'text-pink-700'
                    }
                    const titleColors = {
                      pattern: 'text-blue-900',
                      improvement: 'text-orange-900',
                      success: 'text-green-900',
                      trend: 'text-purple-900', 
                      health: 'text-pink-900'
                    }
                    
                    return (
                      <div key={index} className={`p-3 ${bgColors[insight.type] || 'bg-gray-50'} rounded-lg`}>
                        <div className="flex items-center space-x-2 mb-2">
                          <Zap className="h-4 w-4 text-blue-600" />
                          <span className={`text-sm font-medium ${titleColors[insight.type] || 'text-gray-900'}`}>
                            {insight.icon} {insight.title}
                          </span>
                        </div>
                        <p className={`text-xs ${textColors[insight.type] || 'text-gray-700'} mb-1`}>
                          {insight.message}
                        </p>
                        <p className={`text-xs ${textColors[insight.type] || 'text-gray-600'} italic`}>
                          {insight.suggestion}
                        </p>
                      </div>
                    )
                  })
                ) : (
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <Zap className="h-4 w-4 text-gray-600" />
                      <span className="text-sm font-medium text-gray-900">Auto-Reflection</span>
                    </div>
                    <p className="text-xs text-gray-700">
                      Keep tracking your medications to generate personalized insights.
                    </p>
                  </div>
                )}
                
                {/* Static reminders */}
                <div className="p-3 bg-yellow-50 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <AlertCircle className="h-4 w-4 text-yellow-600" />
                    <span className="text-sm font-medium text-yellow-900">Refill Reminder</span>
                  </div>
                  <p className="text-xs text-yellow-700">
                    Metformin supply low (8 pills remaining). Order refill soon.
                  </p>
                  <Button size="sm" className="mt-2 h-6 text-xs bg-yellow-600 hover:bg-yellow-700">
                    Order Refill
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Doctor Info */}
            <Card>
              <CardHeader>
                <CardTitle>Prescribing Doctors</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {Array.from(new Set(medications.map(med => med.prescribedBy))).map((doctor) => (
                  <div key={doctor} className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="text-xs font-medium text-green-600">
                        {doctor.split(' ').map(name => name[0]).join('')}
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{doctor}</p>
                      <p className="text-xs text-gray-500">
                        {medications.filter(med => med.prescribedBy === doctor).length} medications
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
