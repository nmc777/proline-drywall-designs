import { Phone, Mail, MapPin, Layers } from "lucide-react"
import { Button } from "@/components/ui/button"

export function SiteFooter() {
  return (
    <>
      {/* Contact CTA */}
      <section id="contact" className="bg-primary py-16 md:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-6 text-center lg:flex-row lg:justify-between lg:text-left">
          <div className="max-w-xl">
            <h2 className="font-heading text-3xl font-semibold uppercase tracking-tight text-primary-foreground text-balance sm:text-4xl">
              Ready to Start Your Project?
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-primary-foreground/80 text-pretty">
              Contact Proline Drywall &amp; Designs today for a free, no-obligation
              estimate. Big or small, we&apos;d love to help bring your space to life.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <a href="tel:+15195551234" className="flex items-center gap-2">
                <Phone className="h-5 w-5" aria-hidden="true" />
                Call (519) 555-1234
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            >
              <a href="mailto:info@prolinedrywall.ca">Email Us</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-background">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-md bg-accent text-accent-foreground">
                <Layers className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-heading text-lg font-semibold uppercase tracking-wide text-foreground">
                  Proline
                </span>
                <span className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                  Drywall &amp; Designs
                </span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              A trusted drywall contractor delivering clean, professional finishes
              across Windsor, Tecumseh, and surrounding areas.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wide text-foreground">
              Services
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>Drywall Installation</li>
              <li>Taping &amp; Mudding</li>
              <li>Drywall Repairs</li>
              <li>Custom Ceiling Designs</li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wide text-foreground">
              Get in Touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li>
                <a href="tel:+15195551234" className="flex items-center gap-2 hover:text-accent">
                  <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                  (519) 555-1234
                </a>
              </li>
              <li>
                <a href="mailto:info@prolinedrywall.ca" className="flex items-center gap-2 hover:text-accent">
                  <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                  info@prolinedrywall.ca
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
                Windsor &amp; Tecumseh, ON
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border">
          <div className="mx-auto max-w-7xl px-6 py-6 text-center text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Proline Drywall &amp; Designs. All rights reserved.
          </div>
        </div>
      </footer>
    </>
  )
}
