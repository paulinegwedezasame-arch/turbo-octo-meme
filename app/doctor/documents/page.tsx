"use client"

import { useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface DocItem {
  id: number
  name: string
  type: string
  patient: string
  sizeKB: number
}

export default function DoctorDocumentsPage() {
  const [query, setQuery] = useState("")
  const [type, setType] = useState("all")
  const [items] = useState<DocItem[]>([
    { id: 1, name: "Referral_Letter.pdf", type: "pdf", patient: "John Doe", sizeKB: 220 },
    { id: 2, name: "Skin_Rash_Image.jpg", type: "image", patient: "Jane Smith", sizeKB: 540 },
    { id: 3, name: "Medication_List.docx", type: "doc", patient: "Alex Kim", sizeKB: 120 },
  ])

  const filtered = useMemo(() => items.filter(i =>
    (type === 'all' || i.type === type) &&
    `${i.name} ${i.patient}`.toLowerCase().includes(query.toLowerCase())
  ), [items, query, type])

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Documents</h1>
        <p className="text-gray-600 mb-6">Upload and manage patient documents</p>

        <Card>
          <CardHeader>
            <CardTitle>Upload</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col sm:flex-row gap-3">
            <input type="file" className="border rounded p-2" />
            <Button className="bg-green-600 hover:bg-green-700">Upload</Button>
          </CardContent>
        </Card>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Library</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between mb-4">
              <Input placeholder="Search by file name or patient" value={query} onChange={(e) => setQuery(e.target.value)} />
              <Select value={type} onValueChange={setType}>
                <SelectTrigger className="md:w-48">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="pdf">PDF</SelectItem>
                  <SelectItem value="image">Images</SelectItem>
                  <SelectItem value="doc">Docs</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((i) => (
                <div key={i.id} className="border rounded-lg p-4 bg-white">
                  <p className="font-medium text-gray-900">{i.name}</p>
                  <p className="text-sm text-gray-600">Patient: {i.patient}</p>
                  <p className="text-xs text-gray-500">Type: {i.type.toUpperCase()} • {i.sizeKB} KB</p>
                  <div className="mt-3 flex gap-2">
                    <Button variant="outline" size="sm">Preview</Button>
                    <Button variant="outline" size="sm">Download</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

