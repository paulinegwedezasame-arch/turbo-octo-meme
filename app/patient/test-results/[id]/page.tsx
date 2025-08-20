import { notFound } from "next/navigation"

export default function PatientTestResultDetail({ params }: { params: { id: string } }) {
  const { id } = params
  const resultId = Number(id)
  if (!resultId) return notFound()

  // In a real app, fetch by id. Here we simulate a PDF or image.
  const fileUrl = "/placeholder.pdf"

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Result #{id}</h1>
        <div className="bg-white border rounded-lg p-4">
          <div className="aspect-[4/3] w-full border rounded-md overflow-hidden">
            <iframe src={fileUrl} className="w-full h-full" title={`Result ${id}`} />
          </div>
          <p className="text-sm text-gray-600 mt-3">Embedded viewer. If the PDF doesn't load, use the download button.</p>
          <div className="mt-3">
            <a href={fileUrl} download className="text-green-600 hover:underline">Download PDF</a>
          </div>
        </div>
      </div>
    </div>
  )
}

