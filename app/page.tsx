import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/home/hero-section"
import { ServicesSection } from "@/components/home/services-section"
import { TimelineSection } from "@/components/home/timeline-section"
import { ValuesSection } from "@/components/home/values-section"
import { CTASection } from "@/components/home/cta-section"
import { 
  OrganizationStructuredData, 
  LocalBusinessStructuredData, 
  WebsiteStructuredData 
} from "@/components/structured-data"

export default function HomePage() {
  return (
    <>
      <OrganizationStructuredData />
      <LocalBusinessStructuredData />
      <WebsiteStructuredData />
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <TimelineSection />
        <ValuesSection />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
