import { Heart, Lightbulb, Star, Shield } from "lucide-react"

const values = [
  {
    icon: Heart,
    title: "Family First",
    description: "We treat our team like family, fostering a supportive and caring environment where everyone thrives.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We embrace new technologies and creative solutions to stay ahead and deliver cutting-edge results.",
  },
  {
    icon: Star,
    title: "Excellence",
    description: "We strive for the highest quality in everything we do, exceeding expectations at every step.",
  },
  {
    icon: Shield,
    title: "Integrity",
    description: "We build trust through transparency and ethical practices in all our business relationships.",
  },
]

export function ValuesSection() {
  return (
    <section className="bg-muted/30 py-20 sm:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-primary">Our Values</p>
          <h2 className="mt-2 text-balance text-3xl font-bold text-foreground sm:text-4xl">
            What Drives Us
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground leading-relaxed">
            Our core values shape everything we do, from how we work with clients 
            to how we support our team members.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-4xl gap-8 sm:grid-cols-2">
          {values.map((value) => (
            <div
              key={value.title}
              className="flex gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm"
            >
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <value.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-card-foreground">{value.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Global Partnership */}
        <div className="mx-auto mt-16 max-w-3xl rounded-2xl border border-primary/20 bg-primary/5 p-8 text-center">
          <h3 className="text-xl font-semibold text-foreground">
            Global Reach, Local Values
          </h3>
          <p className="mt-3 text-muted-foreground leading-relaxed">
            Proudly partnered with US Mid-West Family Company, we combine international 
            standards with Indian warmth and hospitality. This collaboration brings global 
            opportunities while maintaining our core values of trust, respect, and family-first culture.
          </p>
        </div>
      </div>
    </section>
  )
}
