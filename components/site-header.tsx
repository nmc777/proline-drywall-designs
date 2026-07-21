"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  ChevronDown,
  Layers,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const services = [
  { label: "Taping & Mudding", href: "#services" },
  { label: "Drywall Installation", href: "#services" },
  { label: "Drywall Repairs", href: "#services" },
  { label: "Custom Ceiling Designs", href: "#services" },
]

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
]

function Logo() {
  return (
    <Link href="#home" className="flex items-center gap-3" aria-label="Proline Drywall & Designs home">
      <span className="flex h-11 w-11 items-center justify-center rounded-md bg-accent text-accent-foreground shadow-sm">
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
    </Link>
  )
}

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top contact bar */}
      <div className="hidden bg-primary text-primary-foreground md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-2 text-sm">
          <div className="flex items-center gap-2 text-primary-foreground/80">
            <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
            <span>Serving Windsor, Tecumseh &amp; surrounding areas</span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href="mailto:info@prolinedrywall.ca"
              className="flex items-center gap-2 transition-colors hover:text-accent"
            >
              <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
              info@prolinedrywall.ca
            </a>
            <a
              href="tel:+15195551234"
              className="flex items-center gap-2 font-medium transition-colors hover:text-accent"
            >
              <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
              (519) 555-1234
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3">
          <Logo />

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            <Link
              href="#home"
              className="rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              Home
            </Link>

            {/* Services dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={() => setServicesOpen((o) => !o)}
              >
                Services
                <ChevronDown
                  className={cn("h-4 w-4 transition-transform", servicesOpen && "rotate-180")}
                  aria-hidden="true"
                />
              </button>
              {servicesOpen && (
                <div className="absolute left-0 top-full w-60 pt-2">
                  <ul className="overflow-hidden rounded-lg border border-border bg-popover p-1.5 shadow-lg">
                    {services.map((service) => (
                      <li key={service.label}>
                        <Link
                          href={service.href}
                          className="block rounded-md px-3 py-2 text-sm text-popover-foreground transition-colors hover:bg-secondary hover:text-accent"
                          onClick={() => setServicesOpen(false)}
                        >
                          {service.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {navLinks.slice(1).map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button asChild className="hidden bg-accent text-accent-foreground hover:bg-accent/90 sm:inline-flex">
              <a href="#contact">Free Estimate</a>
            </Button>

            {/* Mobile toggle */}
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md text-foreground transition-colors hover:bg-secondary lg:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((o) => !o)}
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-b border-border bg-background lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-4" aria-label="Mobile navigation">
            <Link
              href="#home"
              className="rounded-md px-3 py-2.5 text-base font-medium text-foreground hover:bg-secondary"
              onClick={() => setMobileOpen(false)}
            >
              Home
            </Link>

            <div>
              <button
                type="button"
                className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-base font-medium text-foreground hover:bg-secondary"
                aria-expanded={mobileServicesOpen}
                onClick={() => setMobileServicesOpen((o) => !o)}
              >
                Services
                <ChevronDown
                  className={cn("h-5 w-5 transition-transform", mobileServicesOpen && "rotate-180")}
                  aria-hidden="true"
                />
              </button>
              {mobileServicesOpen && (
                <ul className="mt-1 space-y-1 border-l-2 border-accent/40 pl-4">
                  {services.map((service) => (
                    <li key={service.label}>
                      <Link
                        href={service.href}
                        className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-secondary hover:text-accent"
                        onClick={() => setMobileOpen(false)}
                      >
                        {service.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {navLinks.slice(1).map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="rounded-md px-3 py-2.5 text-base font-medium text-foreground hover:bg-secondary"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            <div className="mt-3 flex flex-col gap-3 border-t border-border pt-4 text-sm">
              <a href="tel:+15195551234" className="flex items-center gap-2 font-medium text-foreground">
                <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                (519) 555-1234
              </a>
              <a href="mailto:info@prolinedrywall.ca" className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                info@prolinedrywall.ca
              </a>
              <Button asChild className="mt-1 bg-accent text-accent-foreground hover:bg-accent/90">
                <a href="#contact" onClick={() => setMobileOpen(false)}>
                  Free Estimate
                </a>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
