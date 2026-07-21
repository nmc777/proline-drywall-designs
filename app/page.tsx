import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { ServicesSection } from "@/components/services-section"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <ServicesSection />
      </main>
      <SiteFooter />
    </>
  )
}
