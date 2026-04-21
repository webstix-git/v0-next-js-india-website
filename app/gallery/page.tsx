import type { Metadata } from "next"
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
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute left-[50%] top-0 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-primary/5 blur-3xl" />
          </div>
          <div className="container mx-auto px-4 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-medium text-primary">Gallery</p>
              <h1 className="mt-2 text-balance text-4xl font-bold text-foreground sm:text-5xl">
                Moments That Matter
              </h1>
              <p className="mt-6 text-pretty text-lg text-muted-foreground leading-relaxed">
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
