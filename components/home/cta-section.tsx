import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl bg-[#931921] px-8 py-16 text-center sm:px-16">
          {/* Background pattern */}
          <div className="absolute inset-0 -z-10 opacity-10">
            <Image
              src="https://wdpl.in/wp-content/uploads/2024/12/pexels-artempodrez-7232396-1.jpg"
              alt=""
              fill
              className="object-cover"
            />
          </div>
          
          <h2 className="text-balance text-3xl font-heading font-bold text-white sm:text-4xl">
            Ready to Transform Your Digital Presence?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-white/90 leading-relaxed">
            {"Let's"} work together to create exceptional digital experiences that drive results 
            for your business. Get in touch with our team today.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" variant="secondary" asChild className="bg-white text-[#931921] hover:bg-white/90">
              <Link href="/contact">
                Start Your Project
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
              asChild
            >
              <Link href="/gallery">View Our Work</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
