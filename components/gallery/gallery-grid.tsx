"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { X, ChevronLeft, ChevronRight, Calendar, MapPin } from "lucide-react"

const categories = ["All", "Celebrations", "Training", "Team Trips", "Office Life", "Events"]

const galleryItems = [
  {
    id: 1,
    title: "Diwali Celebration 2024",
    category: "Celebrations",
    date: "November 2024",
    location: "WDPL Office",
    description: "Our annual Diwali celebration with the entire team, featuring traditional sweets and festivities.",
    image: "https://wdpl.in/wp-content/uploads/2024/12/pexels-artempodrez-7232396-1.jpg",
  },
  {
    id: 2,
    title: "React.js Workshop",
    category: "Training",
    date: "October 2024",
    location: "Training Room",
    description: "Intensive React.js workshop to upskill our development team on modern front-end technologies.",
    image: "https://wdpl.in/wp-content/uploads/2024/12/3d-rendering-business-meeting-working-room-office-building.jpg",
  },
  {
    id: 3,
    title: "Team Outing - Ooty",
    category: "Team Trips",
    date: "September 2024",
    location: "Ooty, Tamil Nadu",
    description: "A refreshing team trip to the hills of Ooty, building bonds outside the office.",
    image: "https://wdpl.in/wp-content/uploads/2024/12/pexels-artempodrez-7232396-1.jpg",
  },
  {
    id: 4,
    title: "New Office Inauguration",
    category: "Events",
    date: "August 2024",
    location: "WDPL New Office",
    description: "Inauguration of our new expanded office space to accommodate our growing team.",
    image: "https://wdpl.in/wp-content/uploads/2024/12/3d-rendering-business-meeting-working-room-office-building.jpg",
  },
  {
    id: 5,
    title: "Friday Fun Activities",
    category: "Office Life",
    date: "July 2024",
    location: "WDPL Office",
    description: "Weekly Friday activities to unwind and have fun with colleagues.",
    image: "https://wdpl.in/wp-content/uploads/2024/12/pexels-artempodrez-7232396-1.jpg",
  },
  {
    id: 6,
    title: "AI & Chatbots Training",
    category: "Training",
    date: "June 2024",
    location: "Conference Room",
    description: "Training session on implementing AI-powered chatbots for client projects.",
    image: "https://wdpl.in/wp-content/uploads/2024/12/3d-rendering-business-meeting-working-room-office-building.jpg",
  },
  {
    id: 7,
    title: "Pongal Celebration",
    category: "Celebrations",
    date: "January 2024",
    location: "WDPL Office",
    description: "Traditional Pongal celebration with the team, embracing our Tamil heritage.",
    image: "https://wdpl.in/wp-content/uploads/2024/12/pexels-artempodrez-7232396-1.jpg",
  },
  {
    id: 8,
    title: "Annual Day 2024",
    category: "Events",
    date: "March 2024",
    location: "Grand Hotel",
    description: "Our annual day celebration recognizing achievements and milestones.",
    image: "https://wdpl.in/wp-content/uploads/2024/12/3d-rendering-business-meeting-working-room-office-building.jpg",
  },
  {
    id: 9,
    title: "Team Building - Chennai",
    category: "Team Trips",
    date: "April 2024",
    location: "Chennai",
    description: "Team building activities and beach outing in Chennai.",
    image: "https://wdpl.in/wp-content/uploads/2024/12/pexels-artempodrez-7232396-1.jpg",
  },
]

export function GalleryGrid() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const filteredItems = selectedCategory === "All" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory)

  const currentIndex = selectedImage !== null 
    ? filteredItems.findIndex(item => item.id === selectedImage) 
    : -1

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setSelectedImage(filteredItems[currentIndex - 1].id)
    }
  }

  const handleNext = () => {
    if (currentIndex < filteredItems.length - 1) {
      setSelectedImage(filteredItems[currentIndex + 1].id)
    }
  }

  const selectedItem = galleryItems.find(item => item.id === selectedImage)

  return (
    <section className="py-20 sm:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Category Filter */}
        <div className="mb-12 flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              className={`rounded-full ${selectedCategory === category ? "bg-[#931921] hover:bg-[#7a141b] text-white" : "border-[#931921] text-[#931921] hover:bg-[#931921] hover:text-white"}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelectedImage(item.id)}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted text-left focus:outline-none focus:ring-2 focus:ring-[#931921] focus:ring-offset-2"
            >
              {/* Image */}
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform group-hover:scale-105"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              
              {/* Content */}
              <div className="absolute inset-x-0 bottom-0 p-4 text-white translate-y-4 opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
                <p className="text-xs font-medium text-white/70">{item.category}</p>
                <h3 className="mt-1 font-heading font-semibold">{item.title}</h3>
              </div>
            </button>
          ))}
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-[#404040]">No events found for this category.</p>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {selectedImage !== null && selectedItem && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            aria-label="Close lightbox"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Navigation */}
          {currentIndex > 0 && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                handlePrevious()
              }}
              className="absolute left-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          )}

          {currentIndex < filteredItems.length - 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                handleNext()
              }}
              className="absolute right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              aria-label="Next image"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          )}

          {/* Content */}
          <div 
            className="max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-video rounded-2xl overflow-hidden relative mb-6">
              <Image
                src={selectedItem.image}
                alt={selectedItem.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="text-center">
              <p className="text-sm text-white/60">{selectedItem.category}</p>
              <h2 className="mt-2 text-2xl font-heading font-semibold text-white">{selectedItem.title}</h2>
              <p className="mt-3 text-white/80 max-w-2xl mx-auto">{selectedItem.description}</p>
              <div className="mt-4 flex items-center justify-center gap-6 text-sm text-white/60">
                <span className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  {selectedItem.date}
                </span>
                <span className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  {selectedItem.location}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
