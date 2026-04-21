"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"
import { CheckCircle2, Loader2 } from "lucide-react"

const services = [
  "Web Development",
  "E-commerce Solutions",
  "WordPress Development",
  "API Integrations",
  "AI & Chatbots",
  "SEO Services",
  "Maintenance & Support",
  "Other",
]

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    budget: "",
    message: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  if (isSubmitted) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#931921]/10">
          <CheckCircle2 className="h-8 w-8 text-[#931921]" />
        </div>
        <h3 className="mt-4 text-xl font-heading font-semibold">
          Thank You!
        </h3>
        <p className="mt-2 text-[#404040]">
          Your message has been received. {"We'll"} get back to you within 24 hours.
        </p>
        <Button
          variant="outline"
          className="mt-6 border-[#931921] text-[#931921] hover:bg-[#931921] hover:text-white"
          onClick={() => {
            setIsSubmitted(false)
            setFormData({
              firstName: "",
              lastName: "",
              email: "",
              phone: "",
              company: "",
              service: "",
              budget: "",
              message: "",
            })
          }}
        >
          Send Another Message
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="firstName" className="text-[#404040]">First Name *</Label>
          <Input
            id="firstName"
            name="firstName"
            placeholder="John"
            required
            value={formData.firstName}
            onChange={handleChange}
            className="focus-visible:ring-[#931921]"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="lastName" className="text-[#404040]">Last Name *</Label>
          <Input
            id="lastName"
            name="lastName"
            placeholder="Doe"
            required
            value={formData.lastName}
            onChange={handleChange}
            className="focus-visible:ring-[#931921]"
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="email" className="text-[#404040]">Email *</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="john@example.com"
            required
            value={formData.email}
            onChange={handleChange}
            className="focus-visible:ring-[#931921]"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone" className="text-[#404040]">Phone Number</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            placeholder="+91 98765 43210"
            value={formData.phone}
            onChange={handleChange}
            className="focus-visible:ring-[#931921]"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="company" className="text-[#404040]">Company / Organization</Label>
        <Input
          id="company"
          name="company"
          placeholder="Your company name"
          value={formData.company}
          onChange={handleChange}
          className="focus-visible:ring-[#931921]"
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="service" className="text-[#404040]">Service Interested In *</Label>
          <Select
            value={formData.service}
            onValueChange={(value) =>
              setFormData((prev) => ({ ...prev, service: value }))
            }
            required
          >
            <SelectTrigger id="service" className="focus:ring-[#931921]">
              <SelectValue placeholder="Select a service" />
            </SelectTrigger>
            <SelectContent>
              {services.map((service) => (
                <SelectItem key={service} value={service}>
                  {service}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="budget" className="text-[#404040]">Estimated Budget</Label>
          <Select
            value={formData.budget}
            onValueChange={(value) =>
              setFormData((prev) => ({ ...prev, budget: value }))
            }
          >
            <SelectTrigger id="budget" className="focus:ring-[#931921]">
              <SelectValue placeholder="Select budget range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="under-50k">Under ₹50,000</SelectItem>
              <SelectItem value="50k-1l">₹50,000 - ₹1,00,000</SelectItem>
              <SelectItem value="1l-2.5l">₹1,00,000 - ₹2,50,000</SelectItem>
              <SelectItem value="2.5l-5l">₹2,50,000 - ₹5,00,000</SelectItem>
              <SelectItem value="above-5l">Above ₹5,00,000</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message" className="text-[#404040]">Project Details *</Label>
        <Textarea
          id="message"
          name="message"
          placeholder="Tell us about your project, goals, and timeline..."
          rows={5}
          required
          value={formData.message}
          onChange={handleChange}
          className="focus-visible:ring-[#931921]"
        />
      </div>

      <Button 
        type="submit" 
        size="lg" 
        className="w-full bg-[#931921] hover:bg-[#7a141b] text-white" 
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Sending...
          </>
        ) : (
          "Send Message"
        )}
      </Button>

      <p className="text-center text-xs text-[#404040]">
        By submitting this form, you agree to our{" "}
        <a href="#" className="underline hover:text-[#931921]">
          Privacy Policy
        </a>{" "}
        and{" "}
        <a href="#" className="underline hover:text-[#931921]">
          Terms of Service
        </a>
        .
      </p>
    </form>
  )
}
