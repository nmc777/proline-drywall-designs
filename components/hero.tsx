import Image from "next/image"
import { Phone, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"

const highlights = [
  "New Home Construction",
  "Renovations & Basements",
  "Custom Ceiling Designs",
]

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden"
      style={{
        backgroundColor: '#3d3d3d',
        backgroundImage: 'url(/images/hero-drywall.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0" style={{ backgroundColor: 'rgba(0, 0, 0, 0.65)' }} />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-16 md:py-36 lg:py-48">
        <div className="max-w-3xl">
          <span className="inline-flex items-center rounded-full border-2 border-orange-500 bg-transparent px-4 py-2 text-xs font-bold uppercase tracking-widest text-orange-500 mb-6">
            Windsor &amp; Tecumseh's Trusted Drywall Contractor
          </span>

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-white text-balance">
            Smooth, Flawless Walls &amp; Custom Ceilings
          </h1>

          <p className="mt-6 text-base sm:text-lg leading-relaxed text-white/90 text-pretty">
            Proline Drywall &amp; Designs delivers clean workmanship and expert finishes on every project—big or small. From new home construction to high-end decorative ceilings, we take pride in quality you can see.
          </p>

          <ul className="mt-8 space-y-3 sm:space-y-4">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm sm:text-base font-medium text-white">
                <CheckCircle2 className="h-5 w-5 text-orange-500 flex-shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10 sm:mt-12 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button asChild size="lg" className="bg-orange-500 text-white hover:bg-orange-600 font-semibold shadow-lg hover:shadow-xl">
              <a href="/contact">Get a Free Estimate</a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/40 bg-white/10 text-white hover:bg-white/20 font-semibold"
            >
              <a href="tel:+15195551234" className="flex items-center justify-center gap-2">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>(519) 555-1234</span>
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}