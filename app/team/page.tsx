import type { Metadata } from "next"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Linkedin, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Our Team",
  description: "Meet the talented individuals who make WDPL a great place to work. Our team of web developers, designers, and digital experts are committed to delivering exceptional results.",
  openGraph: {
    title: "Our Team | WDPL - Webstix Design Private Limited",
    description: "Meet the talented individuals who make WDPL a great place to work.",
  },
}

const teamMembers = [
  {
    name: "Rajesh Kumar",
    role: "Founder & CEO",
    image: "/team/member-1.jpg",
    bio: "With over 25 years of experience in web development, Rajesh founded WDPL with a vision to create reliable, high-performing websites.",
    linkedin: "#",
    email: "rajesh@wdpl.in",
  },
  {
    name: "Priya Sharma",
    role: "Technical Director",
    image: "/team/member-2.jpg",
    bio: "Priya leads our technical team with expertise in WordPress, React.js, and modern web technologies.",
    linkedin: "#",
    email: "priya@wdpl.in",
  },
  {
    name: "Arun Patel",
    role: "Lead Developer",
    image: "/team/member-3.jpg",
    bio: "Arun specializes in building complex B2B platforms and API integrations for enterprise clients.",
    linkedin: "#",
    email: "arun@wdpl.in",
  },
  {
    name: "Meera Krishnan",
    role: "UI/UX Designer",
    image: "/team/member-4.jpg",
    bio: "Meera creates intuitive and beautiful user experiences that delight our clients and their customers.",
    linkedin: "#",
    email: "meera@wdpl.in",
  },
  {
    name: "Vikram Singh",
    role: "SEO Specialist",
    image: "/team/member-5.jpg",
    bio: "Vikram helps our clients achieve top search rankings with comprehensive SEO strategies.",
    linkedin: "#",
    email: "vikram@wdpl.in",
  },
  {
    name: "Anitha Rajan",
    role: "Project Manager",
    image: "/team/member-6.jpg",
    bio: "Anitha ensures smooth project delivery and maintains strong client relationships.",
    linkedin: "#",
    email: "anitha@wdpl.in",
  },
]

const departments = ["All", "Leadership", "Development", "Design", "Marketing"]

export default function TeamPage() {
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
                Meet Our Team
              </h1>
              <p className="mt-6 text-pretty text-lg text-muted-foreground leading-relaxed">
                The talented individuals who make WDPL a great place to work. Our diverse team 
                brings together expertise in development, design, and digital marketing.
              </p>
            </div>
          </div>
        </section>

        {/* Team Grid */}
        <section className="py-20 sm:py-28">
          <div className="container mx-auto px-4 lg:px-8">
            {/* Department Filter */}
            <div className="mb-12 flex flex-wrap justify-center gap-2">
              {departments.map((dept) => (
                <Button
                  key={dept}
                  variant={dept === "All" ? "default" : "outline"}
                  size="sm"
                  className="rounded-full"
                >
                  {dept}
                </Button>
              ))}
            </div>

            {/* Team Members */}
            <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {teamMembers.map((member) => (
                <article
                  key={member.name}
                  className="group rounded-2xl border border-border bg-card overflow-hidden shadow-sm transition-all hover:shadow-md"
                >
                  <div className="aspect-[4/3] relative bg-muted">
                    <div className="absolute inset-0 flex items-center justify-center bg-primary/10">
                      <span className="text-6xl font-bold text-primary/20">
                        {member.name.charAt(0)}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h2 className="text-xl font-semibold text-card-foreground">{member.name}</h2>
                    <p className="mt-1 text-sm font-medium text-primary">{member.role}</p>
                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                      {member.bio}
                    </p>
                    <div className="mt-4 flex gap-3">
                      <a
                        href={member.linkedin}
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                        aria-label={`${member.name}'s LinkedIn profile`}
                      >
                        <Linkedin className="h-4 w-4" />
                      </a>
                      <a
                        href={`mailto:${member.email}`}
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                        aria-label={`Email ${member.name}`}
                      >
                        <Mail className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Join Us CTA */}
        <section className="bg-muted/30 py-20 sm:py-28">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
                Want to Join Our Team?
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                {"We're"} always looking for talented individuals who share our passion for 
                creating exceptional digital experiences. Check out our open positions.
              </p>
              <Button size="lg" className="mt-8">
                View Open Positions
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
