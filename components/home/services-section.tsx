import { 
  Globe, 
  ShoppingCart, 
  Plug, 
  Bot, 
  Search, 
  Layers 
} from "lucide-react"

const services = [
  {
    icon: Globe,
    title: "Web Development",
    description: "Custom websites built with WordPress, React.js, and modern front-end frameworks that deliver exceptional user experiences.",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Solutions",
    description: "Powerful online stores with WooCommerce and custom e-commerce platforms that drive sales and conversions.",
  },
  {
    icon: Plug,
    title: "API Integrations",
    description: "Seamless integrations with CRMs, ERPs, and third-party systems to streamline your business operations.",
  },
  {
    icon: Bot,
    title: "AI & Chatbots",
    description: "AI-powered automation and conversational chatbots to enhance customer engagement and support.",
  },
  {
    icon: Search,
    title: "SEO Optimization",
    description: "Comprehensive SEO strategies to improve visibility, drive organic traffic, and boost your online presence.",
  },
  {
    icon: Layers,
    title: "WordPress Multisite",
    description: "Large-scale multi-site WordPress networks for enterprise clients with complex requirements.",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="bg-muted/30 py-20 sm:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-primary">What We Do</p>
          <h2 className="mt-2 text-balance text-3xl font-bold text-foreground sm:text-4xl">
            Comprehensive Digital Solutions
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground leading-relaxed">
            From custom web development to AI-powered solutions, we provide end-to-end 
            digital services that help your business thrive in the digital age.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:border-primary/50 hover:shadow-md"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/20">
                <service.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-card-foreground">{service.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
