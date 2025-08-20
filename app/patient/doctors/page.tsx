"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Search,
  Filter,
  Star,
  MapPin,
  Clock,
  Calendar,
  MessageCircle,
  Video,
  Phone,
  Heart,
} from "lucide-react"
import Link from "next/link"
import { SmartBackButton } from "@/components/navigation/smart-back-button"

// Doctors listing page - allows users to search and filter doctors
export default function DoctorsPage() {
  // State for search and filter functionality
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedSpecialty, setSelectedSpecialty] = useState("")
  const [selectedLocation, setSelectedLocation] = useState("")
  const [sortBy, setSortBy] = useState("rating")

  // Sample doctors data with detailed availability based on appointment slots
  const doctors = [
    {
      id: 1,
      name: "Dr. Sarah Wilson",
      specialty: "Cardiologist",
      rating: 4.9,
      reviews: 127,
      image: "/placeholder.svg?height=150&width=150&text=Dr.Sarah",
      experience: "15 years",
      location: "New York, NY",
      available: true,
      consultationFee: 150,
      languages: ["English", "Spanish"],
      education: "Harvard Medical School",
      about: "Specialized in cardiovascular diseases with extensive experience in interventional cardiology.",
      nextAvailable: "Today 2:00 PM",
      availableSlots: {
        today: ["2:00 PM", "3:00 PM", "4:30 PM"],
        tomorrow: ["9:00 AM", "10:30 AM", "2:00 PM", "4:00 PM"],
        thisWeek: 12,
      },
      schedule: {
        monday: { start: "9:00 AM", end: "5:00 PM", slots: 8 },
        tuesday: { start: "9:00 AM", end: "5:00 PM", slots: 8 },
        wednesday: { start: "9:00 AM", end: "5:00 PM", slots: 8 },
        thursday: { start: "9:00 AM", end: "3:00 PM", slots: 6 },
        friday: { start: "9:00 AM", end: "5:00 PM", slots: 8 },
        saturday: { start: "10:00 AM", end: "2:00 PM", slots: 4 },
        sunday: "off",
      },
      bookedSlots: 15, // Number of appointments this week
      avgWaitTime: "2-3 days",
    },
    {
      id: 2,
      name: "Dr. Michael Chen",
      specialty: "Dermatologist",
      rating: 4.8,
      reviews: 89,
      image: "/placeholder.svg?height=150&width=150&text=Dr.Michael",
      experience: "12 years",
      location: "Los Angeles, CA",
      available: true,
      consultationFee: 120,
      languages: ["English", "Mandarin"],
      education: "Stanford University School of Medicine",
      about: "Expert in skin conditions, cosmetic dermatology, and dermatologic surgery.",
      nextAvailable: "Tomorrow 10:00 AM",
      availableSlots: {
        today: [],
        tomorrow: ["10:00 AM", "11:30 AM", "3:00 PM"],
        thisWeek: 8,
      },
      schedule: {
        monday: { start: "10:00 AM", end: "6:00 PM", slots: 8 },
        tuesday: { start: "10:00 AM", end: "6:00 PM", slots: 8 },
        wednesday: { start: "10:00 AM", end: "4:00 PM", slots: 6 },
        thursday: { start: "10:00 AM", end: "6:00 PM", slots: 8 },
        friday: { start: "10:00 AM", end: "6:00 PM", slots: 8 },
        saturday: "off",
        sunday: "off",
      },
      bookedSlots: 32, // Number of appointments this week
      avgWaitTime: "3-5 days",
    },
    {
      id: 3,
      name: "Dr. Jennifer Lee",
      specialty: "Pediatrician",
      rating: 4.7,
      reviews: 156,
      image: "/placeholder.svg?height=150&width=150&text=Dr.Jennifer",
      experience: "10 years",
      location: "Chicago, IL",
      available: true,
      consultationFee: 100,
      languages: ["English", "Korean"],
      education: "Johns Hopkins Medical School",
      about: "Dedicated to providing comprehensive pediatric care with a focus on preventive medicine.",
      nextAvailable: "Dec 20, 3:00 PM",
      availableSlots: {
        today: [],
        tomorrow: ["11:00 AM", "2:00 PM"],
        thisWeek: 6,
      },
      schedule: {
        monday: { start: "8:00 AM", end: "4:00 PM", slots: 8 },
        tuesday: { start: "8:00 AM", end: "4:00 PM", slots: 8 },
        wednesday: { start: "8:00 AM", end: "4:00 PM", slots: 8 },
        thursday: { start: "8:00 AM", end: "4:00 PM", slots: 8 },
        friday: { start: "8:00 AM", end: "2:00 PM", slots: 6 },
        saturday: { start: "9:00 AM", end: "1:00 PM", slots: 4 },
        sunday: "off",
      },
      bookedSlots: 36, // Number of appointments this week
      avgWaitTime: "5-7 days",
    },
    {
      id: 4,
      name: "Dr. Robert Kim",
      specialty: "General Practitioner",
      rating: 4.6,
      reviews: 203,
      image: "/placeholder.svg?height=150&width=150&text=Dr.Robert",
      experience: "8 years",
      location: "Houston, TX",
      available: false, // Currently booked
      consultationFee: 90,
      languages: ["English", "Spanish"],
      education: "University of Texas Medical School",
      about: "Family medicine specialist providing comprehensive healthcare for all ages.",
      nextAvailable: "Dec 22, 9:00 AM",
      availableSlots: {
        today: [],
        tomorrow: [],
        thisWeek: 2,
      },
      schedule: {
        monday: { start: "7:00 AM", end: "7:00 PM", slots: 12 },
        tuesday: { start: "7:00 AM", end: "7:00 PM", slots: 12 },
        wednesday: { start: "7:00 AM", end: "7:00 PM", slots: 12 },
        thursday: { start: "7:00 AM", end: "7:00 PM", slots: 12 },
        friday: { start: "7:00 AM", end: "5:00 PM", slots: 10 },
        saturday: { start: "8:00 AM", end: "2:00 PM", slots: 6 },
        sunday: "off",
      },
      bookedSlots: 62, // Number of appointments this week - very busy
      avgWaitTime: "7-10 days",
    },
  ]

  // Specialty options for filtering
  const specialties = [
    "All Specialties",
    "Cardiologist",
    "Dermatologist",
    "Pediatrician",
    "Orthopedic Surgeon",
    "Psychiatrist",
    "General Practitioner",
    "Neurologist",
    "Gynecologist",
  ]

  // Filter doctors based on search criteria
  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSearch =
      doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSpecialty =
      !selectedSpecialty || selectedSpecialty === "All Specialties" || doctor.specialty === selectedSpecialty
    const matchesLocation = !selectedLocation || doctor.location.toLowerCase().includes(selectedLocation.toLowerCase())

    return matchesSearch && matchesSpecialty && matchesLocation
  })

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-background transition-colors duration-300">
      {/* Header with back navigation */}
      <div className="bg-white dark:bg-background shadow-sm border-b border-gray-200 dark:border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <div className="mr-4">
              <SmartBackButton />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-foreground">Find Doctors</h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filter Section */}
        <div className="bg-white dark:bg-card rounded-lg shadow-sm p-6 mb-8 border border-gray-100 dark:border-border transition-colors duration-300">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            {/* Search input */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-muted-foreground h-5 w-5" />
              <Input
                placeholder="Search doctors, specialties..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 search-input"
              />
            </div>

            {/* Specialty filter */}
            <Select value={selectedSpecialty} onValueChange={setSelectedSpecialty}>
              <SelectTrigger>
                <SelectValue placeholder="Select Specialty" />
              </SelectTrigger>
              <SelectContent>
                {specialties.map((specialty) => (
                  <SelectItem key={specialty} value={specialty}>
                    {specialty}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Location filter */}
            <Input
              placeholder="Location (City, State)"
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
            />

            {/* Sort options */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger>
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="experience">Most Experienced</SelectItem>
                <SelectItem value="fee">Lowest Fee</SelectItem>
                <SelectItem value="availability">Available Now</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Results count */}
          <div className="flex justify-between items-center">
            <p className="text-gray-600 dark:text-muted-foreground">Showing {filteredDoctors.length} doctors</p>
            <Button variant="outline" size="sm" className="filter-button">
              <Filter className="h-4 w-4 mr-2" />
              More Filters
            </Button>
          </div>
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredDoctors.map((doctor) => (
            <Card key={doctor.id} className="doctor-card hover:shadow-lg dark:hover:shadow-emerald-500/10 transition-shadow duration-300 border border-gray-200 dark:border-border">
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row gap-4">
                  {/* Doctor Image and Basic Info */}
                  <div className="flex-shrink-0">
                    <Avatar className="w-24 h-24">
                      <AvatarImage src={doctor.image || "/placeholder.svg"} alt={doctor.name} />
                      <AvatarFallback className="bg-green-100 dark:bg-emerald-500/20 text-green-600 dark:text-emerald-400">
                        {doctor.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                  </div>

                  {/* Doctor Details */}
                  <div className="flex-1 space-y-3">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-foreground">{doctor.name}</h3>
                      <p className="text-green-600 dark:text-emerald-400 font-medium">{doctor.specialty}</p>
                    </div>

                    {/* Rating and Reviews */}
                    <div className="flex items-center gap-2">
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="ml-1 font-medium text-gray-900 dark:text-foreground">{doctor.rating}</span>
                      </div>
                      <span className="text-gray-500 dark:text-muted-foreground">({doctor.reviews} reviews)</span>
                      <Badge
                        variant={doctor.available ? "default" : "secondary"}
                        className={doctor.available ? "bg-green-100 dark:bg-emerald-500/20 text-green-800 dark:text-emerald-400 border border-green-200 dark:border-emerald-500/30" : "bg-red-100 dark:bg-red-500/20 text-red-800 dark:text-red-400 border border-red-200 dark:border-red-500/30"}
                      >
                        {doctor.available ? "Available" : "Busy"}
                      </Badge>
                    </div>

                    {/* Location and Experience */}
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-muted-foreground">
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        {doctor.location}
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {doctor.experience} experience
                      </div>
                    </div>

                    {/* Languages and Education */}
                    <div className="text-sm text-gray-600 dark:text-muted-foreground">
                      <p>
                        <strong className="text-gray-900 dark:text-foreground">Languages:</strong> {doctor.languages.join(", ")}
                      </p>
                      <p>
                        <strong className="text-gray-900 dark:text-foreground">Education:</strong> {doctor.education}
                      </p>
                    </div>

                    {/* About */}
                    <p className="text-sm text-gray-600 dark:text-muted-foreground line-clamp-2">{doctor.about}</p>

                    {/* Availability Information */}
                    <div className="bg-gray-50 dark:bg-muted rounded-lg p-3 space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-medium text-gray-900 dark:text-foreground">Availability</h4>
                        <Badge 
                          className={doctor.available ? "bg-green-100 dark:bg-emerald-500/20 text-green-800 dark:text-emerald-400 border border-green-200 dark:border-emerald-500/30" : "bg-red-100 dark:bg-red-500/20 text-red-800 dark:text-red-400 border border-red-200 dark:border-red-500/30"}
                        >
                          {doctor.available ? "Taking Appointments" : "Fully Booked"}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <p className="text-gray-500 dark:text-muted-foreground">Next Available:</p>
                          <p className="font-medium text-gray-900 dark:text-foreground">{doctor.nextAvailable}</p>
                        </div>
                        <div>
                          <p className="text-gray-500 dark:text-muted-foreground">Avg Wait Time:</p>
                          <p className="font-medium text-gray-900 dark:text-foreground">{doctor.avgWaitTime}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between text-xs text-gray-600 dark:text-muted-foreground">
                        <span>This week: {doctor.availableSlots.thisWeek} slots available</span>
                        {doctor.availableSlots.today.length > 0 && (
                          <Badge variant="outline" className="bg-green-50 dark:bg-emerald-500/10 text-green-700 dark:text-emerald-400 border-green-200 dark:border-emerald-500/30">
                            {doctor.availableSlots.today.length} today
                          </Badge>
                        )}
                        {doctor.availableSlots.tomorrow.length > 0 && doctor.availableSlots.today.length === 0 && (
                          <Badge variant="outline" className="bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-500/30">
                            {doctor.availableSlots.tomorrow.length} tomorrow
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* Consultation Fee */}
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">${doctor.consultationFee}</span>
                        <span className="text-gray-500 dark:text-muted-foreground ml-1">consultation</span>
                      </div>

                      {/* Favorite button */}
                      <Button variant="ghost" size="icon" className="text-gray-400 dark:text-muted-foreground hover:text-red-500 dark:hover:text-red-400 hover:bg-gray-100 dark:hover:bg-muted">
                        <Heart className="h-5 w-5" />
                      </Button>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      <Link href="/patient/appointments/book">
                        <Button className="flex-1 bg-green-600 hover:bg-green-700 dark:bg-emerald-600 dark:hover:bg-emerald-700 text-white" disabled={!doctor.available}>
                          <Calendar className="h-4 w-4 mr-2" />
                          Book Appointment
                        </Button>
                      </Link>
                      <Button variant="outline" size="icon" className="hover:bg-gray-100 dark:hover:bg-muted border-gray-200 dark:border-border">
                        <MessageCircle className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="icon" className="hover:bg-gray-100 dark:hover:bg-muted border-gray-200 dark:border-border">
                        <Video className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="icon" className="hover:bg-gray-100 dark:hover:bg-muted border-gray-200 dark:border-border">
                        <Phone className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More Button */}
        {filteredDoctors.length > 0 && (
          <div className="text-center mt-8">
            <Button variant="outline" size="lg">
              Load More Doctors
            </Button>
          </div>
        )}

        {/* No Results */}
        {filteredDoctors.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No doctors found</h3>
            <p className="text-gray-600 mb-4">Try adjusting your search criteria or browse all available doctors.</p>
            <Button
              onClick={() => {
                setSearchTerm("")
                setSelectedSpecialty("")
                setSelectedLocation("")
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
