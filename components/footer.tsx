import Link from "next/link"
import Image from "next/image"
import { Mail, MapPin, Phone } from "lucide-react"

const navigation = {
  main: [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Team", href: "/team" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ],
  services: [
    { name: "Web Development", href: "/about#services" },
    { name: "WordPress Solutions", href: "/about#services" },
    { name: "E-commerce", href: "/about#services" },
    { name: "API Integrations", href: "/about#services" },
    { name: "AI & Chatbots", href: "/about#services" },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-[#931921] text-white">
      <div className="container mx-auto px-4 py-12 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src="https://wdpl.in/wp-content/uploads/2024/12/cropped-wdpl-favicon-100x100.png"
                alt="WDPL Logo"
                width={48}
                height={48}
                className="h-12 w-12 bg-white rounded-lg p-1"
              />
              <div>
                <p className="text-lg font-heading font-bold text-white">WDPL</p>
                <p className="text-xs text-white/80">Webstix Design Pvt Ltd</p>
              </div>
            </div>
            <p className="text-sm text-white/80 leading-relaxed">
              A family-owned technology partner committed to innovation, growth, and creating exceptional digital experiences since 2000.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-heading font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {navigation.main.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/80 transition-colors hover:text-white"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-heading font-semibold text-white mb-4">Services</h3>
            <ul className="space-y-3">
              {navigation.services.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/80 transition-colors hover:text-white"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-heading font-semibold text-white mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-white/80 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-white/80">
                  Tamil Nadu, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-white/80 flex-shrink-0" />
                <a 
                  href="tel:+919876543210" 
                  className="text-sm text-white/80 hover:text-white transition-colors"
                >
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-white/80 flex-shrink-0" />
                <a 
                  href="mailto:info@wdpl.in" 
                  className="text-sm text-white/80 hover:text-white transition-colors"
                >
                  info@wdpl.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/20 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-white/80">
              &copy; {new Date().getFullYear()} Webstix Design Private Limited. All rights reserved.
            </p>
            <p className="text-sm text-white/80">
              Proudly partnered with US Mid-West Family Company
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
