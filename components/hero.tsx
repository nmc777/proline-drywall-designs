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
    <section id="home" className="relative isolate overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/hero-drywall.png"
          alt="Freshly finished drywall interior of a modern home under construction"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-primary/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/70 to-primary/30" />
      </div>

      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28 lg:py-36">
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-sm font-medium uppercase tracking-wide text-accent">
            Windsor &amp; Tecumseh&apos;s Trusted Drywall Contractor
          </span>

          <h1 className="mt-6 font-heading text-4xl font-semibold uppercase leading-tight tracking-tight text-primary-foreground text-balance sm:text-5xl lg:text-6xl">
            Smooth, Flawless Walls &amp; Custom Ceilings
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-primary-foreground/80 text-pretty">
            Proline Drywall &amp; Designs delivers clean workmanship and expert
            finishes on every project—big or small. From new home construction to
            high-end decorative ceilings, we take pride in quality you can see.
          </p>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm font-medium text-primary-foreground">
                <CheckCircle2 className="h-5 w-5 text-accent" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <a href="#contact">Get a Free Estimate</a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            >
              <a href="tel:+15195551234" className="flex items-center gap-2">
                <Phone className="h-5 w-5" aria-hidden="true" />
                (519) 555-1234
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
