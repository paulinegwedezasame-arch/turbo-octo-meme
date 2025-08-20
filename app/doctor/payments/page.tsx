"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  DollarSign,
  Download,
  Search,
  Filter,
  ArrowUpRight,
  Calendar,
  CreditCard,
  FileText,
  CheckCircle,
  Clock,
} from "lucide-react"
import { Sidebar } from "@/components/layout/sidebar"

export default function DoctorPaymentsPage() {
  const [dateRange, setDateRange] = useState("month")
  const [statusFilter, setStatusFilter] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")

  // Sample payment data
  const paymentSummary = {
    totalEarnings: 18750,
    pendingPayments: 2450,
    completedPayments: 16300,
    nextPayout: "2025-03-25",
    payoutAmount: 4250,
  }

  // Sample transactions
  const transactions = [
    {
      id: "TRX-001",
      patient: "Anita Clark",
      date: "2025-03-18",
      amount: 150,
      type: "Consultation",
      status: "completed",
      paymentMethod: "Credit Card",
    },
    {
      id: "TRX-002",
      patient: "Jessica Taylor",
      date: "2025-03-17",
      amount: 200,
      type: "Follow-up",
      status: "completed",
      paymentMethod: "Insurance",
    },
    {
      id: "TRX-003",
      patient: "Olivia Moore",
      date: "2025-03-15",
      amount: 175,
      type: "Consultation",
      status: "completed",
      paymentMethod: "Credit Card",
    },
    {
      id: "TRX-004",
      patient: "Tom Davis",
      date: "2025-03-14",
      amount: 150,
      type: "Consultation",
      status: "completed",
      paymentMethod: "PayPal",
    },
    {
      id: "TRX-005",
      patient: "Andrew Smith",
      date: "2025-03-12",
      amount: 225,
      type: "Specialist Consultation",
      status: "pending",
      paymentMethod: "Insurance",
    },
    {
      id: "TRX-006",
      patient: "Michael Brown",
      date: "2025-03-10",
      amount: 150,
      type: "Follow-up",
      status: "completed",
      paymentMethod: "Credit Card",
    },
    {
      id: "TRX-007",
      patient: "Emma Wilson",
      date: "2025-03-08",
      amount: 175,
      type: "Consultation",
      status: "failed",
      paymentMethod: "Credit Card",
    },
    {
      id: "TRX-008",
      patient: "Robert Johnson",
      date: "2025-03-05",
      amount: 200,
      type: "Specialist Consultation",
      status: "completed",
      paymentMethod: "Insurance",
    },
  ]

  // Filter transactions based on search and filters
  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch = transaction.patient.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || transaction.status === statusFilter
    return matchesSearch && matchesStatus
  })

  // Get status badge
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-100 text-green-800">Completed</Badge>
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>
      case "failed":
        return <Badge className="bg-red-100 text-red-800">Failed</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800">{status}</Badge>
    }
  }

  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar userRole="practitioner" />

      <div className="flex-1 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Payments</h1>
              <p className="text-gray-600">Manage your earnings and transactions</p>
            </div>
            <div className="flex items-center space-x-2 mt-4 md:mt-0">
              <Select value={dateRange} onValueChange={setDateRange}>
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

          {/* Payment Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm text-gray-600">Total Earnings</p>
                    <p className="text-2xl font-bold mt-1">${paymentSummary.totalEarnings.toLocaleString()}</p>
                    <div className="flex items-center mt-1">
                      <ArrowUpRight className="h-4 w-4 text-green-500 mr-1" />
                      <span className="text-xs text-green-500">+8.2% from last month</span>
                    </div>
                  </div>
                  <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
                    <DollarSign className="h-6 w-6 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm text-gray-600">Pending Payments</p>
                    <p className="text-2xl font-bold mt-1">${paymentSummary.pendingPayments.toLocaleString()}</p>
                    <div className="flex items-center mt-1">
                      <span className="text-xs text-gray-500">
                        From {filteredTransactions.filter((t) => t.status === "pending").length} transactions
                      </span>
                    </div>
                  </div>
                  <div className="h-12 w-12 bg-yellow-100 rounded-full flex items-center justify-center">
                    <Clock className="h-6 w-6 text-yellow-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm text-gray-600">Completed Payments</p>
                    <p className="text-2xl font-bold mt-1">${paymentSummary.completedPayments.toLocaleString()}</p>
                    <div className="flex items-center mt-1">
                      <span className="text-xs text-gray-500">
                        From {filteredTransactions.filter((t) => t.status === "completed").length} transactions
                      </span>
                    </div>
                  </div>
                  <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm text-gray-600">Next Payout</p>
                    <p className="text-2xl font-bold mt-1">${paymentSummary.payoutAmount.toLocaleString()}</p>
                    <div className="flex items-center mt-1">
                      <Calendar className="h-4 w-4 text-gray-400 mr-1" />
                      <span className="text-xs text-gray-500">{formatDate(paymentSummary.nextPayout)}</span>
                    </div>
                  </div>
                  <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <CreditCard className="h-6 w-6 text-purple-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Transactions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Transactions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row justify-between mb-6 space-y-4 md:space-y-0">
                <div className="relative w-full md:w-64">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search patient"
                    className="pl-9"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <div className="flex space-x-2">
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="failed">Failed</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline">
                    <Filter className="h-4 w-4 mr-2" />
                    More Filters
                  </Button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-left text-gray-500 text-sm border-b">
                      <th className="pb-3 font-medium">Transaction ID</th>
                      <th className="pb-3 font-medium">Patient</th>
                      <th className="pb-3 font-medium">Date</th>
                      <th className="pb-3 font-medium">Amount</th>
                      <th className="pb-3 font-medium">Type</th>
                      <th className="pb-3 font-medium">Payment Method</th>
                      <th className="pb-3 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTransactions.map((transaction) => (
                      <tr key={transaction.id} className="border-b hover:bg-gray-50">
                        <td className="py-4 text-sm font-medium">{transaction.id}</td>
                        <td className="py-4 text-sm">{transaction.patient}</td>
                        <td className="py-4 text-sm">{formatDate(transaction.date)}</td>
                        <td className="py-4 text-sm font-medium">${transaction.amount}</td>
                        <td className="py-4 text-sm">{transaction.type}</td>
                        <td className="py-4 text-sm">{transaction.paymentMethod}</td>
                        <td className="py-4 text-sm">{getStatusBadge(transaction.status)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {filteredTransactions.length === 0 && (
                <div className="text-center py-12">
                  <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No transactions found</h3>
                  <p className="text-gray-600 mb-4">Try adjusting your filters or search query.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
