"use client"

import { useMemo, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"

interface ResultItem { id: number; name: string; type: string; status: string; date: string }

export default function PatientTestResultsPage() {
  const [query, setQuery] = useState("")
  const [type, setType] = useState("all")
  const [items] = useState<ResultItem[]>([
    { id: 1, name: "CBC Panel", type: "lab", status: "Normal", date: "2025-03-18" },
    { id: 2, name: "Chest X-ray", type: "imaging", status: "Action Needed", date: "2025-03-17" },
    { id: 3, name: "Lipid Panel", type: "lab", status: "Elevated LDL", date: "2025-03-16" },
  ])

  const filtered = useMemo(() => items.filter(i =>
    (type === 'all' || i.type === type) &&
    i.name.toLowerCase().includes(query.toLowerCase())
  ), [items, query, type])

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Test Results</h1>
        <p className="text-gray-600 mb-6">View, sort, and filter your results</p>

        <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between mb-6">
          <Input placeholder="Search by name" value={query} onChange={(e) => setQuery(e.target.value)} />
          <Select value={type} onValueChange={setType}>
            <SelectTrigger className="md:w-48">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="lab">Lab</SelectItem>
              <SelectItem value="imaging">Imaging</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((r) => (
            <Card key={r.id}>
              <CardHeader>
                <CardTitle className="text-lg">{r.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">Type: {r.type}</p>
                <p className="text-sm text-gray-600">Status: {r.status}</p>
                <p className="text-xs text-gray-500">Date: {r.date}</p>
                <div className="mt-3">
                  <Link href={`/patient/test-results/${r.id}`}>
                    <span className="text-green-600 hover:underline">View details</span>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

