import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ContactForm } from "@/components/contact/contact-form"
import { Mail, MapPin, Phone, Clock } from "lucide-react"

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with WDPL - Webstix Design Private Limited. We'd love to hear from you and discuss how we can help transform your digital presence.",
  openGraph: {
    title: "Contact Us | WDPL - Webstix Design Private Limited",
    description: "Get in touch with us to discuss your web development needs.",
  },
}

const contactInfo = [
  {
    icon: MapPin,
    title: "Address",
    details: ["Tamil Nadu, India"],
  },
  {
    icon: Phone,
    title: "Phone",
    details: ["+91 98765 43210"],
    href: "tel:+919876543210",
  },
  {
    icon: Mail,
    title: "Email",
    details: ["info@wdpl.in", "support@wdpl.in"],
    href: "mailto:info@wdpl.in",
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: ["Monday - Friday: 9:00 AM - 6:00 PM", "Saturday: 9:00 AM - 1:00 PM"],
  },
]

export default function ContactPage() {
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
              <h1 className="text-balance text-4xl font-bold text-foreground sm:text-5xl">
                Get in Touch
              </h1>
              <p className="mt-6 text-pretty text-lg text-muted-foreground leading-relaxed">
                {"We'd"} love to hear from you. Whether you have a question about our services, 
                pricing, or anything else, our team is ready to answer all your questions.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20 sm:py-28">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="mx-auto max-w-6xl">
              <div className="grid gap-12 lg:grid-cols-5">
                {/* Contact Info */}
                <div className="lg:col-span-2">
                  <h2 className="text-2xl font-bold text-foreground">Contact Information</h2>
                  <p className="mt-4 text-muted-foreground leading-relaxed">
                    Reach out to us through any of the following channels. {"We'll"} get back to you as soon as possible.
                  </p>

                  <div className="mt-8 space-y-6">
                    {contactInfo.map((item) => (
                      <div key={item.title} className="flex gap-4">
                        <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                          <item.icon className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">{item.title}</h3>
                          {item.details.map((detail, index) => (
                            <p key={index} className="text-sm text-muted-foreground">
                              {item.href && index === 0 ? (
                                <a href={item.href} className="hover:text-primary transition-colors">
                                  {detail}
                                </a>
                              ) : (
                                detail
                              )}
                            </p>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Social Links */}
                  <div className="mt-10">
                    <h3 className="font-semibold text-foreground">Follow Us</h3>
                    <div className="mt-4 flex gap-3">
                      <a
                        href="#"
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                        aria-label="LinkedIn"
                      >
                        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                        </svg>
                      </a>
                      <a
                        href="#"
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                        aria-label="Twitter"
                      >
                        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                        </svg>
                      </a>
                      <a
                        href="#"
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                        aria-label="Facebook"
                      >
                        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Contact Form */}
                <div className="lg:col-span-3">
                  <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
                    <h2 className="text-2xl font-bold text-card-foreground">Send us a Message</h2>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Fill out the form below and {"we'll"} get back to you within 24 hours.
                    </p>
                    <ContactForm />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="bg-muted/30 py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="mx-auto max-w-6xl">
              <div className="aspect-[21/9] rounded-2xl bg-muted flex items-center justify-center border border-border">
                <div className="text-center">
                  <MapPin className="h-12 w-12 text-muted-foreground/50 mx-auto" />
                  <p className="mt-4 text-muted-foreground">Interactive map coming soon</p>
                  <p className="text-sm text-muted-foreground/70">Tamil Nadu, India</p>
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
