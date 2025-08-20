"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { TrendingUp, Users, Calendar, DollarSign, Clock, Download } from "lucide-react"
import { Sidebar } from "@/components/layout/sidebar"

export default function DoctorAnalyticsPage() {
  const [timeRange, setTimeRange] = useState("month")

  // Sample analytics data
  const analyticsData = {
    totalPatients: 247,
    newPatients: 32,
    totalAppointments: 189,
    completedAppointments: 165,
    cancelledAppointments: 24,
    revenue: 18750,
    averageRating: 4.8,
    consultationTime: 25,
  }

  // Sample chart data
  const appointmentsChartData = [
    { month: "Jan", online: 42, inClinic: 28 },
    { month: "Feb", online: 38, inClinic: 32 },
    { month: "Mar", online: 45, inClinic: 30 },
    { month: "Apr", online: 40, inClinic: 35 },
    { month: "May", online: 50, inClinic: 25 },
    { month: "Jun", online: 55, inClinic: 30 },
  ]

  const revenueChartData = [
    { month: "Jan", amount: 15200 },
    { month: "Feb", amount: 14800 },
    { month: "Mar", amount: 16500 },
    { month: "Apr", amount: 15900 },
    { month: "May", amount: 17200 },
    { month: "Jun", amount: 18750 },
  ]

  // Top diagnoses
  const topDiagnoses = [
    { name: "Hypertension", count: 45, percentage: 24 },
    { name: "Diabetes Type 2", count: 32, percentage: 17 },
    { name: "Respiratory Infections", count: 28, percentage: 15 },
    { name: "Anxiety", count: 24, percentage: 13 },
    { name: "Osteoarthritis", count: 18, percentage: 10 },
  ]

  // Patient demographics
  const patientDemographics = {
    gender: [
      { name: "Male", value: 42 },
      { name: "Female", value: 56 },
      { name: "Other", value: 2 },
    ],
    ageGroups: [
      { name: "0-18", value: 15 },
      { name: "19-35", value: 25 },
      { name: "36-50", value: 30 },
      { name: "51-65", value: 20 },
      { name: "65+", value: 10 },
    ],
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar userRole="practitioner" />

      <div className="flex-1 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
              <p className="text-gray-600">Track your performance and patient metrics</p>
            </div>
            <div className="flex items-center space-x-2 mt-4 md:mt-0">
              <Select value={timeRange} onValueChange={setTimeRange}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select time range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="week">Last 7 days</SelectItem>
                  <SelectItem value="month">Last 30 days</SelectItem>
                  <SelectItem value="quarter">Last 3 months</SelectItem>
                  <SelectItem value="year">Last 12 months</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm text-gray-600">Total Patients</p>
                    <p className="text-2xl font-bold mt-1">{analyticsData.totalPatients}</p>
                    <div className="flex items-center mt-1">
                      <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                      <span className="text-xs text-green-500">+{analyticsData.newPatients} new</span>
                    </div>
                  </div>
                  <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Users className="h-6 w-6 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm text-gray-600">Appointments</p>
                    <p className="text-2xl font-bold mt-1">{analyticsData.totalAppointments}</p>
                    <div className="flex items-center mt-1">
                      <span className="text-xs text-gray-500">{analyticsData.completedAppointments} completed</span>
                    </div>
                  </div>
                  <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Calendar className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm text-gray-600">Revenue</p>
                    <p className="text-2xl font-bold mt-1">${analyticsData.revenue.toLocaleString()}</p>
                    <div className="flex items-center mt-1">
                      <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                      <span className="text-xs text-green-500">+8.2% from last month</span>
                    </div>
                  </div>
                  <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <DollarSign className="h-6 w-6 text-purple-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm text-gray-600">Avg. Consultation</p>
                    <p className="text-2xl font-bold mt-1">{analyticsData.consultationTime} min</p>
                    <div className="flex items-center mt-1">
                      <span className="text-xs text-gray-500">Rating: {analyticsData.averageRating}/5.0</span>
                    </div>
                  </div>
                  <div className="h-12 w-12 bg-orange-100 rounded-full flex items-center justify-center">
                    <Clock className="h-6 w-6 text-orange-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Appointments</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80 flex items-end justify-between">
                  {appointmentsChartData.map((data, index) => (
                    <div key={index} className="flex flex-col items-center">
                      <div className="flex flex-col items-center space-y-1">
                        <div className="w-8 bg-green-600 rounded-t" style={{ height: `${data.online * 2}px` }}></div>
                        <div className="w-8 bg-blue-500 rounded-t" style={{ height: `${data.inClinic * 2}px` }}></div>
                      </div>
                      <span className="text-xs mt-2">{data.month}</span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-center mt-4 space-x-6">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-green-600 rounded-full mr-2"></div>
                    <span className="text-sm">Online</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                    <span className="text-sm">In-Clinic</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Revenue</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80 flex items-end justify-between">
                  {revenueChartData.map((data, index) => (
                    <div key={index} className="flex flex-col items-center">
                      <div className="w-8 bg-green-600 rounded-t" style={{ height: `${data.amount / 200}px` }}></div>
                      <span className="text-xs mt-2">{data.month}</span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between mt-4">
                  <span className="text-sm text-gray-600">
                    Total: ${revenueChartData.reduce((sum, item) => sum + item.amount, 0).toLocaleString()}
                  </span>
                  <span className="text-sm text-green-600">+12.3% YoY</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tabs for Additional Analytics */}
          <Tabs defaultValue="diagnoses" className="w-full">
            <TabsList className="mb-6">
              <TabsTrigger value="diagnoses">Top Diagnoses</TabsTrigger>
              <TabsTrigger value="demographics">Patient Demographics</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
            </TabsList>

            <TabsContent value="diagnoses">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Most Common Diagnoses</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topDiagnoses.map((diagnosis, index) => (
                      <div key={index} className="flex items-center">
                        <div className="w-1/2">
                          <div className="flex items-center">
                            <span className="text-sm font-medium">{diagnosis.name}</span>
                            <span className="ml-2 text-xs text-gray-500">({diagnosis.count} patients)</span>
                          </div>
                        </div>
                        <div className="w-1/2">
                          <div className="flex items-center">
                            <div className="w-full bg-gray-200 rounded-full h-2.5">
                              <div
                                className="bg-green-600 h-2.5 rounded-full"
                                style={{ width: `${diagnosis.percentage}%` }}
                              ></div>
                            </div>
                            <span className="ml-2 text-sm">{diagnosis.percentage}%</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="demographics">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Gender Distribution</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-center">
                      <div className="w-40 h-40 rounded-full border-8 border-gray-200 relative">
                        {patientDemographics.gender.map((item, index) => {
                          const offset = patientDemographics.gender
                            .slice(0, index)
                            .reduce((sum, curr) => sum + curr.value, 0)
                          return (
                            <div
                              key={index}
                              className="absolute inset-0"
                              style={{
                                clipPath: `conic-gradient(from 0deg, transparent ${offset}%, transparent ${offset + item.value}%, transparent 0)`,
                              }}
                            >
                              <div
                                className={`w-full h-full rounded-full ${
                                  index === 0 ? "bg-blue-500" : index === 1 ? "bg-pink-500" : "bg-purple-500"
                                }`}
                              ></div>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                    <div className="flex justify-center mt-6 space-x-6">
                      {patientDemographics.gender.map((item, index) => (
                        <div key={index} className="flex items-center">
                          <div
                            className={`w-3 h-3 rounded-full mr-2 ${
                              index === 0 ? "bg-blue-500" : index === 1 ? "bg-pink-500" : "bg-purple-500"
                            }`}
                          ></div>
                          <span className="text-sm">
                            {item.name}: {item.value}%
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Age Distribution</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {patientDemographics.ageGroups.map((group, index) => (
                        <div key={index} className="flex items-center">
                          <div className="w-1/3">
                            <span className="text-sm font-medium">{group.name} years</span>
                          </div>
                          <div className="w-2/3">
                            <div className="flex items-center">
                              <div className="w-full bg-gray-200 rounded-full h-2.5">
                                <div
                                  className="bg-green-600 h-2.5 rounded-full"
                                  style={{ width: `${group.value}%` }}
                                ></div>
                              </div>
                              <span className="ml-2 text-sm">{group.value}%</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="performance">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Performance Metrics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="flex flex-col items-center">
                      <div className="relative w-32 h-32">
                        <svg className="w-full h-full" viewBox="0 0 100 100">
                          <circle cx="50" cy="50" r="45" fill="none" stroke="#e5e7eb" strokeWidth="10" />
                          <circle
                            cx="50"
                            cy="50"
                            r="45"
                            fill="none"
                            stroke="#22c55e"
                            strokeWidth="10"
                            strokeDasharray="283"
                            strokeDashoffset="28.3"
                            transform="rotate(-90 50 50)"
                          />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-2xl font-bold">90%</span>
                        </div>
                      </div>
                      <p className="mt-2 text-sm font-medium">Patient Satisfaction</p>
                    </div>

                    <div className="flex flex-col items-center">
                      <div className="relative w-32 h-32">
                        <svg className="w-full h-full" viewBox="0 0 100 100">
                          <circle cx="50" cy="50" r="45" fill="none" stroke="#e5e7eb" strokeWidth="10" />
                          <circle
                            cx="50"
                            cy="50"
                            r="45"
                            fill="none"
                            stroke="#22c55e"
                            strokeWidth="10"
                            strokeDasharray="283"
                            strokeDashoffset="70.75"
                            transform="rotate(-90 50 50)"
                          />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-2xl font-bold">75%</span>
                        </div>
                      </div>
                      <p className="mt-2 text-sm font-medium">On-time Rate</p>
                    </div>

                    <div className="flex flex-col items-center">
                      <div className="relative w-32 h-32">
                        <svg className="w-full h-full" viewBox="0 0 100 100">
                          <circle cx="50" cy="50" r="45" fill="none" stroke="#e5e7eb" strokeWidth="10" />
                          <circle
                            cx="50"
                            cy="50"
                            r="45"
                            fill="none"
                            stroke="#22c55e"
                            strokeWidth="10"
                            strokeDasharray="283"
                            strokeDashoffset="42.45"
                            transform="rotate(-90 50 50)"
                          />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-2xl font-bold">85%</span>
                        </div>
                      </div>
                      <p className="mt-2 text-sm font-medium">Follow-up Rate</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
