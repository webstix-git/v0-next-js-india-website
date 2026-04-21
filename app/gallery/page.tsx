import type { Metadata } from "next"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { GalleryGrid } from "@/components/gallery/gallery-grid"

export const metadata: Metadata = {
  title: "Gallery",
  description: "Explore our journey through celebrations, training sessions, team trips, and everyday moments at WDPL. See the moments that matter to us.",
  openGraph: {
    title: "Gallery | WDPL - Webstix Design Private Limited",
    description: "Explore our journey through celebrations, training sessions, team trips, and everyday moments at WDPL.",
  },
}

export default function GalleryPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-muted/30 py-20 sm:py-28">
          <div className="absolute inset-0 -z-10">
            <Image
              src="https://wdpl.in/wp-content/uploads/2024/12/pexels-artempodrez-7232396-1.jpg"
              alt="WDPL Gallery"
              fill
              className="object-cover opacity-10"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-muted/50 to-background" />
          </div>
          <div className="container mx-auto px-4 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-medium text-[#931921]">Gallery</p>
              <h1 className="mt-2 text-balance text-4xl font-heading font-bold sm:text-5xl">
                Moments That Matter
              </h1>
              <p className="mt-6 text-pretty text-lg text-[#404040] leading-relaxed">
                Explore our journey through celebrations, training sessions, team trips, 
                and everyday moments at WDPL.
              </p>
            </div>
          </div>
        </section>

        {/* Gallery */}
        <GalleryGrid />
      </main>
      <Footer />
    </>
  )
}
