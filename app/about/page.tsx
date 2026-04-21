import type { Metadata } from "next"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Target, Eye, Heart, Lightbulb, Star, Shield } from "lucide-react"

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Webstix Design Private Limited (WDPL) - A family-owned technology partner committed to innovation, growth, and creating exceptional digital experiences since 2000.",
  openGraph: {
    title: "About Us | WDPL - Webstix Design Private Limited",
    description: "Learn about our journey, mission, vision, and values that drive us to deliver exceptional digital solutions.",
  },
}

const values = [
  {
    icon: Heart,
    title: "Family First",
    description: "We treat our team like family, fostering a supportive and caring environment.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We embrace new technologies and creative solutions to stay ahead.",
  },
  {
    icon: Star,
    title: "Excellence",
    description: "We strive for the highest quality in everything we do.",
  },
  {
    icon: Shield,
    title: "Integrity",
    description: "We build trust through transparency and ethical practices.",
  },
]

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-muted/30 py-20 sm:py-28">
          <div className="absolute inset-0 -z-10">
            <Image
              src="https://wdpl.in/wp-content/uploads/2024/12/3d-rendering-business-meeting-working-room-office-building.jpg"
              alt="WDPL Office"
              fill
              className="object-cover opacity-10"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-muted/50 to-background" />
          </div>
          <div className="container mx-auto px-4 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-balance text-4xl font-heading font-bold sm:text-5xl">
                About WDPL
              </h1>
              <p className="mt-6 text-pretty text-lg text-[#404040] leading-relaxed">
                Webstix Design Private Limited - A family-owned technology partner committed to 
                innovation, growth, and creating exceptional digital experiences.
              </p>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-20 sm:py-28">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-2">
              <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#931921]/10">
                  <Target className="h-6 w-6 text-[#931921]" />
                </div>
                <h2 className="text-2xl font-heading font-bold">Our Mission</h2>
                <p className="mt-4 text-[#404040] leading-relaxed">
                  To empower businesses through cutting-edge design and development, while nurturing 
                  a workplace where talent thrives, creativity flourishes, and every team member 
                  feels valued and supported.
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#931921]/10">
                  <Eye className="h-6 w-6 text-[#931921]" />
                </div>
                <h2 className="text-2xl font-heading font-bold">Our Vision</h2>
                <p className="mt-4 text-[#404040] leading-relaxed">
                  To become the most sought-after employer in Tamil Nadu&apos;s tech industry, known for 
                  fostering innovation, professional growth, and a culture that balances excellence 
                  with work-life harmony.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="bg-muted/30 py-20 sm:py-28">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-heading font-bold sm:text-4xl">Our Core Values</h2>
              <p className="mt-4 text-[#404040] leading-relaxed">
                The principles that guide everything we do.
              </p>
            </div>

            <div className="mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-2">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="flex gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm"
                >
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-[#931921]/10">
                    <value.icon className="h-6 w-6 text-[#931921]" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold">{value.title}</h3>
                    <p className="mt-1 text-sm text-[#404040] leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Global Partnership */}
        <section className="py-20 sm:py-28">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-[#931921]/20 bg-[#931921]">
              <div className="grid md:grid-cols-2">
                <div className="relative aspect-video md:aspect-auto min-h-[250px]">
                  <Image
                    src="https://wdpl.in/wp-content/uploads/2024/12/pexels-artempodrez-7232396-1.jpg"
                    alt="Global Partnership"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-8 flex flex-col justify-center text-white">
                  <h2 className="text-2xl font-heading font-bold text-white sm:text-3xl">
                    Global Reach, Local Values
                  </h2>
                  <p className="mt-4 text-white/90 leading-relaxed">
                    Proudly partnered with US Mid-West Family Company, we combine international 
                    standards with Indian warmth and hospitality. This collaboration brings global 
                    opportunities while maintaining our core values of trust, respect, and family-first culture.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
