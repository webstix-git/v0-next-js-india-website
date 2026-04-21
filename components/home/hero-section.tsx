import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, Code2, Globe, Sparkles } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background py-16 sm:py-24">
      {/* Hero with background image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://wdpl.in/wp-content/uploads/2024/12/pexels-artempodrez-7232396-1.jpg"
          alt="WDPL Team working"
          fill
          className="object-cover opacity-10"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#931921]/20 bg-[#931921]/5 px-4 py-2 text-sm text-[#931921]">
            <Sparkles className="h-4 w-4 text-[#931921]" />
            <span>Since 2000 - 25+ Years of Excellence</span>
          </div>

          <h1 className="text-balance text-4xl font-heading font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Creating Exceptional{" "}
            <span className="text-[#931921]">Digital Experiences</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-[#404040] leading-relaxed">
            Webstix Design Private Limited is a family-owned technology partner committed to 
            innovation, growth, and empowering businesses through cutting-edge design and development.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" asChild className="bg-[#931921] hover:bg-[#7a141b] text-white">
              <Link href="/contact">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="border-[#931921] text-[#931921] hover:bg-[#931921] hover:text-white">
              <Link href="/about">Learn More</Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 gap-8 border-t border-border pt-10 sm:grid-cols-4">
            <div>
              <p className="text-3xl font-heading font-bold text-[#931921]">25+</p>
              <p className="mt-1 text-sm text-[#404040]">Years Experience</p>
            </div>
            <div>
              <p className="text-3xl font-heading font-bold text-[#931921]">500+</p>
              <p className="mt-1 text-sm text-[#404040]">Projects Delivered</p>
            </div>
            <div>
              <p className="text-3xl font-heading font-bold text-[#931921]">100+</p>
              <p className="mt-1 text-sm text-[#404040]">Happy Clients</p>
            </div>
            <div>
              <p className="text-3xl font-heading font-bold text-[#931921]">Global</p>
              <p className="mt-1 text-sm text-[#404040]">Partnership</p>
            </div>
          </div>
        </div>

        {/* Feature cards */}
        <div className="mx-auto mt-20 grid max-w-5xl gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#931921]/10">
              <Globe className="h-6 w-6 text-[#931921]" />
            </div>
            <h3 className="text-lg font-heading font-semibold">Web Development</h3>
            <p className="mt-2 text-sm text-[#404040] leading-relaxed">
              Custom websites and web applications built with modern technologies.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#931921]/10">
              <Code2 className="h-6 w-6 text-[#931921]" />
            </div>
            <h3 className="text-lg font-heading font-semibold">API Integrations</h3>
            <p className="mt-2 text-sm text-[#404040] leading-relaxed">
              Seamless integrations with CRMs, ERPs, and third-party systems.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#931921]/10">
              <Sparkles className="h-6 w-6 text-[#931921]" />
            </div>
            <h3 className="text-lg font-heading font-semibold">AI & Chatbots</h3>
            <p className="mt-2 text-sm text-[#404040] leading-relaxed">
              AI-powered automation and conversational chatbots for modern businesses.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
