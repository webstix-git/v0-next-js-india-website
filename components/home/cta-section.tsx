import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mx-auto max-w-4xl rounded-3xl bg-primary px-8 py-16 text-center sm:px-16">
          <h2 className="text-balance text-3xl font-bold text-primary-foreground sm:text-4xl">
            Ready to Transform Your Digital Presence?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-primary-foreground/80 leading-relaxed">
            {"Let's"} work together to create exceptional digital experiences that drive results 
            for your business. Get in touch with our team today.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/contact">
                Start Your Project
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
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
