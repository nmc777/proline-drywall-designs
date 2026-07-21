import Image from "next/image"
import { Ruler, PaintRoller, Wrench, Sparkles } from "lucide-react"

const services = [
  {
    icon: Ruler,
    title: "Drywall Installation",
    description:
      "Precise hanging and boarding for new home construction, multi-unit projects, and additions.",
  },
  {
    icon: PaintRoller,
    title: "Taping & Mudding",
    description:
      "Expert taping and mudding for perfectly smooth, paint-ready seams and corners every time.",
  },
  {
    icon: Wrench,
    title: "Drywall Repairs",
    description:
      "Fast, seamless patches and repairs for holes, cracks, water damage, and wear.",
  },
  {
    icon: Sparkles,
    title: "Custom Ceiling Designs",
    description:
      "High-end decorative and tray ceiling finishes that add character and value to any space.",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            What We Do
          </span>
          <h2 className="mt-3 font-heading text-3xl font-semibold uppercase tracking-tight text-foreground text-balance sm:text-4xl">
            Our Drywall Services
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
            From framing to the final finish, we handle every stage with clean
            workmanship and attention to detail.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                <service.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-heading text-lg font-semibold uppercase tracking-wide text-card-foreground">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* About + image block */}
        <div id="about" className="mt-24 grid items-center gap-12 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-2xl">
            <Image
              src="/images/ceiling-detail.png"
              alt="Custom decorative tray ceiling with recessed lighting"
              width={720}
              height={540}
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Why Proline
            </span>
            <h2 className="mt-3 font-heading text-3xl font-semibold uppercase tracking-tight text-foreground text-balance sm:text-4xl">
              Quality You Can See
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
              Known for clean workmanship, reliability, and attention to detail, we
              take pride in delivering smooth, professional results on every
              project. Whether you&apos;re building a new home, finishing a basement,
              or upgrading your space with a custom ceiling design, we&apos;re
              committed to getting it right.
            </p>
            <dl className="mt-8 grid grid-cols-3 gap-6">
              {[
                { value: "15+", label: "Years Experience" },
                { value: "500+", label: "Projects Completed" },
                { value: "100%", label: "Satisfaction Focused" },
              ].map((stat) => (
                <div key={stat.label}>
                  <dt className="font-heading text-3xl font-semibold text-accent">{stat.value}</dt>
                  <dd className="mt-1 text-sm text-muted-foreground">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
