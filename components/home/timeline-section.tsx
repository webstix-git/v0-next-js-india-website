const timeline = [
  {
    year: "2025",
    title: "AI, React.js & Chatbots",
    description: "Embracing AI-powered automation, modern front-end frameworks, and conversational chatbots to redefine web experiences.",
  },
  {
    year: "2020",
    title: "B2B Large-Scale Websites",
    description: "Delivered complex, high-traffic B2B platforms with advanced product catalogs and dealer portals.",
  },
  {
    year: "2018",
    title: "WordPress Multisite",
    description: "Implemented large, multi-site WordPress networks for bigger clients.",
  },
  {
    year: "2016",
    title: "API Integrations",
    description: "Began integrating websites with CRMs, ERPs, and third-party systems to streamline business operations.",
  },
  {
    year: "2012",
    title: "WordPress, WooCommerce & SEO",
    description: "Transitioned to WordPress as our core platform, adding WooCommerce and SEO expertise for complete digital solutions.",
  },
  {
    year: "2005",
    title: "Joomla & VirtueMart",
    description: "Adopted CMS-driven development with Joomla and integrated eCommerce capabilities through VirtueMart.",
  },
  {
    year: "2002",
    title: "HTML/CSS & Support",
    description: "Expanded services with custom HTML/CSS websites and dedicated maintenance support for growing client needs.",
  },
  {
    year: "2000",
    title: "Founded",
    description: "Webstix was established with a vision to build reliable, high-performing websites that deliver measurable results.",
  },
]

export function TimelineSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-primary">Our Story</p>
          <h2 className="mt-2 text-balance text-3xl font-bold text-foreground sm:text-4xl">
            25+ Years of Innovation
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground leading-relaxed">
            From our humble beginnings in 2000 to becoming a leading web development 
            partner, our journey has been defined by continuous learning and innovation.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-3xl">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 top-0 h-full w-0.5 bg-border md:left-1/2 md:-translate-x-1/2" />

            {/* Timeline items */}
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <div
                  key={item.year}
                  className={`relative flex items-start gap-6 ${
                    index % 2 === 0 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 z-10 flex h-8 w-8 items-center justify-center rounded-full border-4 border-background bg-primary md:left-1/2 md:-translate-x-1/2">
                    <span className="sr-only">{item.year}</span>
                  </div>

                  {/* Content */}
                  <div
                    className={`ml-16 flex-1 rounded-2xl border border-border bg-card p-5 shadow-sm md:ml-0 ${
                      index % 2 === 0 ? "md:mr-[calc(50%+2rem)]" : "md:ml-[calc(50%+2rem)]"
                    }`}
                  >
                    <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      {item.year}
                    </span>
                    <h3 className="mt-2 font-semibold text-card-foreground">{item.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
