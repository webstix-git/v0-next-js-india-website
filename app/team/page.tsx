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
    image: "https://wdpl.in/wp-content/uploads/2024/12/pexels-artempodrez-7232396-1.jpg",
    bio: "With over 25 years of experience in web development, Rajesh founded WDPL with a vision to create reliable, high-performing websites.",
    linkedin: "#",
    email: "rajesh@wdpl.in",
  },
  {
    name: "Priya Sharma",
    role: "Technical Director",
    image: "https://wdpl.in/wp-content/uploads/2024/12/3d-rendering-business-meeting-working-room-office-building.jpg",
    bio: "Priya leads our technical team with expertise in WordPress, React.js, and modern web technologies.",
    linkedin: "#",
    email: "priya@wdpl.in",
  },
  {
    name: "Arun Patel",
    role: "Lead Developer",
    image: "https://wdpl.in/wp-content/uploads/2024/12/pexels-artempodrez-7232396-1.jpg",
    bio: "Arun specializes in building complex B2B platforms and API integrations for enterprise clients.",
    linkedin: "#",
    email: "arun@wdpl.in",
  },
  {
    name: "Meera Krishnan",
    role: "UI/UX Designer",
    image: "https://wdpl.in/wp-content/uploads/2024/12/3d-rendering-business-meeting-working-room-office-building.jpg",
    bio: "Meera creates intuitive and beautiful user experiences that delight our clients and their customers.",
    linkedin: "#",
    email: "meera@wdpl.in",
  },
  {
    name: "Vikram Singh",
    role: "SEO Specialist",
    image: "https://wdpl.in/wp-content/uploads/2024/12/pexels-artempodrez-7232396-1.jpg",
    bio: "Vikram helps our clients achieve top search rankings with comprehensive SEO strategies.",
    linkedin: "#",
    email: "vikram@wdpl.in",
  },
  {
    name: "Anitha Rajan",
    role: "Project Manager",
    image: "https://wdpl.in/wp-content/uploads/2024/12/3d-rendering-business-meeting-working-room-office-building.jpg",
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
          <div className="absolute inset-0 -z-10">
            <Image
              src="https://wdpl.in/wp-content/uploads/2024/12/pexels-artempodrez-7232396-1.jpg"
              alt="WDPL Team"
              fill
              className="object-cover opacity-10"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-muted/50 to-background" />
          </div>
          <div className="container mx-auto px-4 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-balance text-4xl font-heading font-bold sm:text-5xl">
                Meet Our Team
              </h1>
              <p className="mt-6 text-pretty text-lg text-[#404040] leading-relaxed">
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
                  className={`rounded-full ${dept === "All" ? "bg-[#931921] hover:bg-[#7a141b] text-white" : "border-[#931921] text-[#931921] hover:bg-[#931921] hover:text-white"}`}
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
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  </div>
                  <div className="p-6">
                    <h2 className="text-xl font-heading font-semibold">{member.name}</h2>
                    <p className="mt-1 text-sm font-medium text-[#931921]">{member.role}</p>
                    <p className="mt-3 text-sm text-[#404040] leading-relaxed">
                      {member.bio}
                    </p>
                    <div className="mt-4 flex gap-3">
                      <a
                        href={member.linkedin}
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-[#404040] transition-colors hover:bg-[#931921] hover:text-white"
                        aria-label={`${member.name}'s LinkedIn profile`}
                      >
                        <Linkedin className="h-4 w-4" />
                      </a>
                      <a
                        href={`mailto:${member.email}`}
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-[#404040] transition-colors hover:bg-[#931921] hover:text-white"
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
        <section className="bg-[#931921] py-20 sm:py-28">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-heading font-bold text-white sm:text-4xl">
                Want to Join Our Team?
              </h2>
              <p className="mt-4 text-white/90 leading-relaxed">
                {"We're"} always looking for talented individuals who share our passion for 
                creating exceptional digital experiences. Check out our open positions.
              </p>
              <Button size="lg" className="mt-8 bg-white text-[#931921] hover:bg-white/90">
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
